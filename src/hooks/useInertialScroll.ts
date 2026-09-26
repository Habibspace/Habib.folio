import { useEffect, useCallback } from 'react';

export interface InertialScrollOptions {
  enabled?: boolean;
  /**
   * Friction damping factor per 60fps frame (between 0.88 and 0.95).
   * 0.912 provides a gentle, slower momentum glide that continues naturally
   * without rushing or overshooting.
   */
  friction?: number;
  /** Multiplier for mouse wheel notches */
  wheelMultiplier?: number;
  /** Cap on maximum momentum speed (px per frame) */
  maxVelocity?: number;
  /** Impulse factor per delta unit */
  impulseFactor?: number;
}

export interface ScrollToTargetOptions {
  offset?: number;
  duration?: number;
  immediate?: boolean;
}

// Global physics engine state to ensure a single coordinated RAF loop
class InertialScrollEngine {
  private currentY = 0;
  private velocity = 0;
  private rafId: number | null = null;
  private lastTime = 0;
  private lastWheelTime = 0;
  private isRunning = false;
  private isProgrammatic = false;
  private subscribers = 0;

  // Configuration tuned for a slower, calmer, controlled glide
  private friction = 0.912;
  private wheelMultiplier = 0.85;
  private maxVelocity = 26;
  private impulseFactor = 0.09;

  public init(options: InertialScrollOptions = {}) {
    if (options.friction !== undefined) this.friction = options.friction;
    if (options.wheelMultiplier !== undefined) this.wheelMultiplier = options.wheelMultiplier;
    if (options.maxVelocity !== undefined) this.maxVelocity = options.maxVelocity;
    if (options.impulseFactor !== undefined) this.impulseFactor = options.impulseFactor;

    this.subscribers++;
    if (this.subscribers === 1 && typeof window !== 'undefined') {
      this.currentY = window.scrollY;
      this.attachListeners();
    }
  }

  public destroy() {
    this.subscribers = Math.max(0, this.subscribers - 1);
    if (this.subscribers === 0 && typeof window !== 'undefined') {
      this.detachListeners();
      this.stop();
    }
  }

  private attachListeners() {
    // Disable native CSS smooth scroll so RAF sub-pixel updates don't fight browser animation
    document.documentElement.style.scrollBehavior = 'auto';
    document.body.style.scrollBehavior = 'auto';

    window.addEventListener('wheel', this.handleWheel, { passive: false, capture: true });
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('pointerdown', this.handlePointerDown, { passive: true });
    window.addEventListener('scroll', this.handleScroll, { passive: true });
  }

  private detachListeners() {
    window.removeEventListener('wheel', this.handleWheel, { capture: true });
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('pointerdown', this.handlePointerDown);
    window.removeEventListener('scroll', this.handleScroll);
  }

  private stop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.isRunning = false;
    this.velocity = 0;
    this.isProgrammatic = false;
  }

  private handlePointerDown = () => {
    // Halting coasting instantly on user click/touch gives 100% click precision
    if (this.isRunning && !this.isProgrammatic) {
      this.velocity = 0;
      this.isRunning = false;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      this.currentY = window.scrollY;
    }
  };

  private handleScroll = () => {
    // Keep internal tracker in sync if user dragged the native scrollbar
    if (!this.isRunning && !this.isProgrammatic) {
      this.currentY = window.scrollY;
    }
  };

  private handleWheel = (e: WheelEvent) => {
    // Allow standard browser zoom with Ctrl/Cmd
    if (e.ctrlKey || e.metaKey) return;

    // Do not interfere if body scroll is locked or if interacting with native nested scrollables/modals
    if (typeof document !== 'undefined' && document.body.style.overflow === 'hidden') {
      return;
    }

    const target = e.target as HTMLElement | null;
    if (
      target?.closest(
        'textarea, select, [data-no-inertial-scroll], [role="dialog"], [id*="modal"], [id*="case-study"], [class*="overflow-y-auto"], [class*="overflow-auto"]'
      )
    ) {
      return;
    }

    e.preventDefault();

    const now = performance.now();
    let deltaY = e.deltaY;

    // Normalize deltaMode
    if (e.deltaMode === 1) deltaY *= 36; // lines
    else if (e.deltaMode === 2) deltaY *= window.innerHeight; // pages

    deltaY *= this.wheelMultiplier;

    const timeSinceLastWheel = now - this.lastWheelTime;
    this.lastWheelTime = now;

    // Instant direction reversal: zero latency or resistance when flipping scroll direction
    if ((deltaY > 0 && this.velocity < -0.2) || (deltaY < 0 && this.velocity > 0.2)) {
      this.velocity = 0;
    }

    // Distinguish between discrete mouse wheel clicks (typical ~100px increments)
    // and trackpad gestures (continuous fractional streams)
    const isDiscreteWheel = Math.abs(deltaY) >= 40 || Number.isInteger(deltaY);

    if (isDiscreteWheel) {
      // Discrete wheel notch: calm, measured impulse for a slower, graceful glide
      const impulse = deltaY * this.impulseFactor;
      this.velocity += impulse;
    } else {
      // Trackpad gesture: calm, responsive tracking without rushing
      const dt = Math.max(now - this.lastWheelTime, 8);
      const instantVelocity = (deltaY / dt) * 16.667;
      this.velocity = this.velocity * 0.3 + instantVelocity * 0.25;
      this.currentY += deltaY * 0.85;
    }

    // Cap velocity to prevent runaway speeds while preserving airy, fluid glide
    this.velocity = Math.max(-this.maxVelocity, Math.min(this.maxVelocity, this.velocity));

    // If coasting animation is not running, boot the loop
    if (!this.isRunning && !this.isProgrammatic) {
      this.isRunning = true;
      this.lastTime = now;
      this.rafId = requestAnimationFrame(this.updatePhysics);
    }
  };

  private handleKeyDown = (e: KeyboardEvent) => {
    const activeTag = document.activeElement?.tagName.toLowerCase();
    if (
      activeTag === 'input' ||
      activeTag === 'textarea' ||
      document.activeElement?.getAttribute('contenteditable')
    ) {
      return;
    }

    let keyImpulse = 0;
    if (e.key === 'ArrowDown') keyImpulse = 11;
    else if (e.key === 'ArrowUp') keyImpulse = -11;
    else if (e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)) keyImpulse = 24;
    else if (e.key === 'PageUp' || (e.key === ' ' && e.shiftKey)) keyImpulse = -24;
    else if (e.key === 'Home') {
      e.preventDefault();
      this.scrollTo(0, { duration: 650 });
      return;
    } else if (e.key === 'End') {
      e.preventDefault();
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      this.scrollTo(maxScroll, { duration: 650 });
      return;
    }

    if (keyImpulse !== 0) {
      e.preventDefault();
      const now = performance.now();
      this.lastWheelTime = now;

      if ((keyImpulse > 0 && this.velocity < -0.2) || (keyImpulse < 0 && this.velocity > 0.2)) {
        this.velocity = 0;
      }

      this.velocity += keyImpulse;
      this.velocity = Math.max(-this.maxVelocity, Math.min(this.maxVelocity, this.velocity));

      if (!this.isRunning && !this.isProgrammatic) {
        this.isRunning = true;
        this.lastTime = now;
        this.rafId = requestAnimationFrame(this.updatePhysics);
      }
    }
  };

  private updatePhysics = (now: number) => {
    if (this.isProgrammatic) return;

    const last = this.lastTime || now;
    this.lastTime = now;

    // Delta time normalized to 60fps
    const dt = Math.min(now - last, 40);
    const dtRatio = dt / 16.667;

    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    // Exponential friction damping
    const frameFriction = Math.pow(this.friction, dtRatio);
    this.velocity *= frameFriction;

    // Advance position by velocity
    this.currentY += this.velocity * dtRatio;

    // Boundary constraints with soft clamp
    if (this.currentY <= 0) {
      this.currentY = 0;
      this.velocity = 0;
    } else if (this.currentY >= maxScroll) {
      this.currentY = maxScroll;
      this.velocity = 0;
    }

    // Apply directly to window scroll
    window.scrollTo({ top: this.currentY, behavior: 'instant' });

    // Threshold check: when user has released and velocity has settled below 0.1px/frame
    const timeSinceLastWheel = now - this.lastWheelTime;
    if (timeSinceLastWheel > 50 && Math.abs(this.velocity) < 0.1) {
      this.velocity = 0;
      this.isRunning = false;
      this.rafId = null;
      return;
    }

    this.rafId = requestAnimationFrame(this.updatePhysics);
  };

  /**
   * Smooth programmatic scrolling to target position or element with quintic deceleration
   */
  public scrollTo(
    target: number | string | HTMLElement,
    options: ScrollToTargetOptions = {}
  ) {
    if (typeof window === 'undefined') return;

    let targetY = 0;
    if (typeof target === 'number') {
      targetY = target;
    } else if (typeof target === 'string') {
      const el = document.getElementById(target.replace(/^#/, ''));
      if (el) {
        targetY = el.getBoundingClientRect().top + window.scrollY;
      }
    } else if (target instanceof HTMLElement) {
      targetY = target.getBoundingClientRect().top + window.scrollY;
    }

    targetY += options.offset ?? 0;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const clampedY = Math.max(0, Math.min(targetY, maxScroll));

    if (options.immediate) {
      this.stop();
      window.scrollTo({ top: clampedY, behavior: 'instant' });
      this.currentY = clampedY;
      return;
    }

    this.stop();
    this.isProgrammatic = true;

    const startY = window.scrollY;
    const distance = clampedY - startY;

    if (Math.abs(distance) < 2) {
      window.scrollTo({ top: clampedY, behavior: 'instant' });
      this.currentY = clampedY;
      this.isProgrammatic = false;
      return;
    }

    const duration = options.duration ?? 650;
    const startTime = performance.now();

    // Quintic ease-out for ultra-refined transition
    const easeOutQuint = (t: number) => 1 - Math.pow(1 - t, 5);

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutQuint(progress);
      const newY = startY + distance * eased;

      window.scrollTo({ top: newY, behavior: 'instant' });
      this.currentY = newY;

      if (progress < 1) {
        this.rafId = requestAnimationFrame(step);
      } else {
        window.scrollTo({ top: clampedY, behavior: 'instant' });
        this.currentY = clampedY;
        this.rafId = null;
        this.isProgrammatic = false;
      }
    };

    this.rafId = requestAnimationFrame(step);
  }
}

const globalEngine = new InertialScrollEngine();

/**
 * React hook connecting component to the Inertial Momentum Scrolling engine.
 * 
 * Provides smooth, natural inertial gliding:
 * When the user scrolls and releases the mouse wheel or trackpad, the cards do not stop
 * abruptly at the exact scroll position; they continue gliding with existing momentum
 * and gradually decelerate with physical friction to a stop.
 */
export function useInertialScroll(options: InertialScrollOptions = {}) {
  const {
    enabled = true,
    friction = 0.912,
    wheelMultiplier = 0.85,
    maxVelocity = 26,
    impulseFactor = 0.09,
  } = options;

  useEffect(() => {
    if (!enabled) return;
    globalEngine.init({ friction, wheelMultiplier, maxVelocity, impulseFactor });
    return () => {
      globalEngine.destroy();
    };
  }, [enabled, friction, wheelMultiplier, maxVelocity, impulseFactor]);

  const scrollTo = useCallback((
    target: number | string | HTMLElement,
    scrollOptions?: ScrollToTargetOptions
  ) => {
    globalEngine.scrollTo(target, scrollOptions);
  }, []);

  return { scrollTo };
}
