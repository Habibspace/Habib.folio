import { useEffect, useCallback } from 'react';

export interface InertialScrollOptions {
  enabled?: boolean;
  /**
   * Friction damping factor per 60fps frame (between 0.88 and 0.95).
   * 0.925 provides a silky, luxurious momentum glide that continues naturally
   * across all pages without rushing or abruptly stopping.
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
  container?: HTMLElement | Window;
}

type ScrollTarget = HTMLElement | Window;

// Global physics engine state coordinating silky inertial momentum scrolling across all pages
class InertialScrollEngine {
  private currentY = 0;
  private velocity = 0;
  private rafId: number | null = null;
  private lastTime = 0;
  private lastWheelTime = 0;
  private isRunning = false;
  private isProgrammatic = false;
  private subscribers = 0;
  private activeTarget: ScrollTarget = typeof window !== 'undefined' ? window : ({} as Window);

  // Configuration tuned for a calm, luxurious, silky momentum glide
  private friction = 0.925;
  private wheelMultiplier = 0.90;
  private maxVelocity = 34;
  private impulseFactor = 0.11;

  public init(options: InertialScrollOptions = {}) {
    if (options.friction !== undefined) this.friction = options.friction;
    if (options.wheelMultiplier !== undefined) this.wheelMultiplier = options.wheelMultiplier;
    if (options.maxVelocity !== undefined) this.maxVelocity = options.maxVelocity;
    if (options.impulseFactor !== undefined) this.impulseFactor = options.impulseFactor;

    this.subscribers++;
    if (this.subscribers === 1 && typeof window !== 'undefined') {
      this.activeTarget = window;
      this.currentY = this.getScrollTop(window);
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
    if (typeof window === 'undefined') return;

    // Prevent native CSS smooth scrolling from fighting RAF sub-pixel momentum
    document.documentElement.style.scrollBehavior = 'auto';
    document.body.style.scrollBehavior = 'auto';

    window.addEventListener('wheel', this.handleWheel, { passive: false, capture: true });
    window.addEventListener('keydown', this.handleKeyDown, { capture: true });
    window.addEventListener('pointerdown', this.handlePointerDown, { passive: true, capture: true });
    window.addEventListener('scroll', this.handleScroll, { passive: true, capture: true });
  }

  private detachListeners() {
    if (typeof window === 'undefined') return;

    window.removeEventListener('wheel', this.handleWheel, { capture: true });
    window.removeEventListener('keydown', this.handleKeyDown, { capture: true });
    window.removeEventListener('pointerdown', this.handlePointerDown, { capture: true });
    window.removeEventListener('scroll', this.handleScroll, { capture: true });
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

  /**
   * Resolves the active scroll container across the entire website:
   * - Services Page: #my-services-page-container (driving the 5 sticky stacking cards)
   * - Works Page: #my-work-page-container
   * - About Us Page: #about-me-page-container
   * - Contact Us Page: #contact-us-page-container
   * - Any modal or case study dialog
   * - Default: window (home page)
   */
  private getActiveScrollTarget(eventTarget: HTMLElement | null): ScrollTarget {
    if (!eventTarget || typeof window === 'undefined') return window;

    // 1. Check if event is within any open full-screen subpage container
    const subpageContainer = eventTarget.closest<HTMLElement>(
      '#my-services-page-container, #my-work-page-container, #about-me-page-container, #contact-us-page-container, #resume-page-container, [data-inertial-scroll]'
    );
    if (subpageContainer) {
      return subpageContainer;
    }

    // 2. Check if event is within a modal or case study dialog
    const modalContainer = eventTarget.closest<HTMLElement>(
      '[role="dialog"], [id*="modal"], [id*="case-study"]'
    );
    if (modalContainer) {
      // Find the scrollable inner container if the modal itself isn't scrollable
      if (modalContainer.scrollHeight > modalContainer.clientHeight) {
        return modalContainer;
      }
      const scrollableChild = modalContainer.querySelector<HTMLElement>(
        '[class*="overflow-y-auto"], [class*="overflow-auto"]'
      );
      if (scrollableChild && scrollableChild.scrollHeight > scrollableChild.clientHeight) {
        return scrollableChild;
      }
    }

    // 3. Fallback to window for the main portfolio home page
    return window;
  }

  private getScrollTop(target: ScrollTarget): number {
    if (typeof window === 'undefined') return 0;
    if (target === window) {
      return window.scrollY || document.documentElement.scrollTop || 0;
    }
    return (target as HTMLElement).scrollTop || 0;
  }

  private setScrollTop(target: ScrollTarget, top: number) {
    if (typeof window === 'undefined') return;
    if (target === window) {
      window.scrollTo({ top, behavior: 'instant' });
      document.documentElement.scrollTop = top;
    } else {
      (target as HTMLElement).scrollTop = top;
    }
  }

  private getMaxScroll(target: ScrollTarget): number {
    if (typeof window === 'undefined') return 0;
    if (target === window) {
      return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    }
    const el = target as HTMLElement;
    return Math.max(0, el.scrollHeight - el.clientHeight);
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
      this.currentY = this.getScrollTop(this.activeTarget);
    }
  };

  private handleScroll = (e: Event) => {
    // Keep internal tracker in sync if user dragged the native scrollbar
    if (!this.isRunning && !this.isProgrammatic) {
      const scrollTarget = (e.target === document || e.target === window) 
        ? window 
        : (e.target as HTMLElement);
      if (scrollTarget === this.activeTarget) {
        this.currentY = this.getScrollTop(scrollTarget);
      }
    }
  };

  private handleWheel = (e: WheelEvent) => {
    // Allow standard browser zoom with Ctrl/Cmd
    if (e.ctrlKey || e.metaKey) return;

    // Do not interfere if user is scrolling inside an input or form field
    const rawTarget = e.target as HTMLElement | null;
    const tag = rawTarget?.tagName?.toLowerCase();
    if (tag === 'textarea' || tag === 'select') {
      return;
    }

    // Do not hijack scroll inside case study modals, project dialogs, or showcase artboards
    // allowing native 60fps/120fps hardware-accelerated scrolling so all sections scroll freely
    if (
      rawTarget?.closest(
        '[data-no-inertial-scroll], [role="dialog"], [id*="modal"], [id*="case-study"], #brand-identity-showcase-modal'
      )
    ) {
      return;
    }

    const target = this.getActiveScrollTarget(rawTarget);
    const maxScroll = this.getMaxScroll(target);

    // If target has no scrollable content, allow normal propagation
    if (maxScroll <= 1) {
      return;
    }

    // Switch active target seamlessly if user moved mouse to another scrollable container
    if (this.activeTarget !== target) {
      this.activeTarget = target;
      this.currentY = this.getScrollTop(target);
      this.velocity = 0;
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

    // Distinguish between discrete mouse wheel clicks (stepped increments)
    // and trackpad gestures (continuous fractional streams)
    const isDiscreteWheel =
      Math.abs(e.deltaY) >= 35 &&
      (Number.isInteger(e.deltaY) || Math.abs(e.deltaY) % 1 === 0 || Math.abs(e.deltaY) >= 100);

    if (isDiscreteWheel) {
      // Discrete wheel notch: calm, measured impulse for a slower, graceful glide
      const impulse = deltaY * this.impulseFactor;
      this.velocity += impulse;
    } else {
      // Trackpad gesture: calm, responsive tracking with gentle momentum feathering
      const dt = Math.max(timeSinceLastWheel, 8);
      const instantVelocity = (deltaY / dt) * 16.667;
      this.velocity = this.velocity * 0.35 + instantVelocity * 0.22;
      this.currentY += deltaY * 0.9;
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
      document.activeElement?.getAttribute('contenteditable') ||
      document.activeElement?.closest(
        '[data-no-inertial-scroll], [role="dialog"], [id*="modal"], [id*="case-study"], #brand-identity-showcase-modal'
      )
    ) {
      return;
    }

    const target = this.getActiveScrollTarget(document.activeElement as HTMLElement | null);
    const maxScroll = this.getMaxScroll(target);
    if (maxScroll <= 1) return;

    if (this.activeTarget !== target) {
      this.activeTarget = target;
      this.currentY = this.getScrollTop(target);
      this.velocity = 0;
    }

    let keyImpulse = 0;
    if (e.key === 'ArrowDown') keyImpulse = 12;
    else if (e.key === 'ArrowUp') keyImpulse = -12;
    else if (e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)) keyImpulse = 26;
    else if (e.key === 'PageUp' || (e.key === ' ' && e.shiftKey)) keyImpulse = -26;
    else if (e.key === 'Home') {
      e.preventDefault();
      this.scrollTo(0, { duration: 650, container: target });
      return;
    } else if (e.key === 'End') {
      e.preventDefault();
      this.scrollTo(maxScroll, { duration: 650, container: target });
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

    const target = this.activeTarget;
    const maxScroll = this.getMaxScroll(target);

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

    // Apply directly to active scroll container
    this.setScrollTop(target, this.currentY);

    // Threshold check: when user has released and velocity has settled below 0.08px/frame
    const timeSinceLastWheel = now - this.lastWheelTime;
    if (timeSinceLastWheel > 50 && Math.abs(this.velocity) < 0.08) {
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

    const container = options.container || this.activeTarget || window;
    const maxScroll = this.getMaxScroll(container);

    let targetY = 0;
    if (typeof target === 'number') {
      targetY = target;
    } else if (typeof target === 'string') {
      const el = document.getElementById(target.replace(/^#/, ''));
      if (el) {
        if (container === window) {
          targetY = el.getBoundingClientRect().top + window.scrollY;
        } else {
          const containerEl = container as HTMLElement;
          targetY = el.offsetTop - containerEl.offsetTop;
        }
      }
    } else if (target instanceof HTMLElement) {
      if (container === window) {
        targetY = target.getBoundingClientRect().top + window.scrollY;
      } else {
        const containerEl = container as HTMLElement;
        targetY = target.offsetTop - containerEl.offsetTop;
      }
    }

    targetY += options.offset ?? 0;
    const clampedY = Math.max(0, Math.min(targetY, maxScroll));

    if (options.immediate) {
      this.stop();
      this.setScrollTop(container, clampedY);
      this.currentY = clampedY;
      return;
    }

    this.stop();
    this.isProgrammatic = true;

    const startY = this.getScrollTop(container);
    const distance = clampedY - startY;

    if (Math.abs(distance) < 2) {
      this.setScrollTop(container, clampedY);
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

      this.setScrollTop(container, newY);
      this.currentY = newY;

      if (progress < 1) {
        this.rafId = requestAnimationFrame(step);
      } else {
        this.setScrollTop(container, clampedY);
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
 * When the user scrolls and releases the mouse wheel or trackpad, the cards and pages do not stop
 * abruptly at the exact scroll position; they continue gliding with existing momentum
 * and gradually decelerate with physical friction to a stop.
 */
export function useInertialScroll(options: InertialScrollOptions = {}) {
  const {
    enabled = true,
    friction = 0.925,
    wheelMultiplier = 0.90,
    maxVelocity = 34,
    impulseFactor = 0.11,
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
