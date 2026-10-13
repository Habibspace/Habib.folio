// Robust image storage for Case Study assets using IndexedDB with localStorage and in-memory cache
const DB_NAME = 'SoulmateCaseStudyDB';
const STORE_NAME = 'case_study_images';
const DB_VERSION = 1;

let dbPromise: Promise<IDBDatabase | null> | null = null;
const MEMORY_CACHE = new Map<string, string>();

function getDB(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !window.indexedDB) {
    return Promise.resolve(null);
  }
  if (!dbPromise) {
    dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME);
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }
  return dbPromise;
}

// Automatically warm memory cache on module load in browser
if (typeof window !== 'undefined') {
  const commonKeys = [
    'velora_hero_cover_img',
    'velora_logo_variations_img',
    'soulmate_hero_cover_img',
    'anti_cover_showcase_img',
    'furnicom_cover_showcase_img',
    'furnicom_multi_devices_img',
    'logo_showcase_custom_karcadan',
    'logo_showcase_custom_naho',
    'logo_showcase_custom_acida',
    'logo_showcase_custom_ciento6',
    'logo_showcase_custom_nexa',
    'logo_showcase_custom_solaris',
    'logo_showcase_custom_zenith',
    'logo_showcase_custom_aurora',
    'logo_showcase_custom_vortex',
    'logo_showcase_custom_pulse',
    'logo_showcase_custom_all_logos_glance',
    'logo_showcase_custom_all-logos-glance',
    'logo_showcase_custom_velora',
    'logo_showcase_custom_unity',
    'logo_showcase_custom_joggy',
    'logo_showcase_custom_soulmate',
    'logo_showcase_custom_monara',
    'logo_showcase_custom_mauka',
    'logo_showcase_custom_musiwave',
    'logo_showcase_custom_miaw',
    'logo_showcase_custom_slowmotion',
    'logo_showcase_custom_go-green',
  ];

  // 1. Sync cache from localStorage immediately
  try {
    for (const key of commonKeys) {
      const val = localStorage.getItem(key);
      if (val) MEMORY_CACHE.set(key, val);
    }
  } catch {}

  // 2. Pre-fetch from IndexedDB immediately in background so modal opens with zero delay
  getDB().then((db) => {
    if (!db) return;
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      for (const key of commonKeys) {
        const req = store.get(key);
        req.onsuccess = () => {
          if (req.result && typeof req.result === 'string') {
            MEMORY_CACHE.set(key, req.result);
            try {
              localStorage.setItem(key, req.result);
            } catch {}
          }
        };
      }
    } catch {}
  });
}

/**
 * Returns image synchronously from memory cache or localStorage if already loaded.
 * Prevents flash-of-old-image when components mount.
 */
export function getSynchronousImageFromStorage(key: string): string | null {
  if (MEMORY_CACHE.has(key)) {
    return MEMORY_CACHE.get(key) || null;
  }
  try {
    const localVal = localStorage.getItem(key);
    if (localVal) {
      MEMORY_CACHE.set(key, localVal);
      return localVal;
    }
  } catch {}
  return null;
}

export async function saveImageToStorage(key: string, dataUrl: string): Promise<boolean> {
  // Update memory cache immediately
  MEMORY_CACHE.set(key, dataUrl);

  // Always try localStorage first for instant synchronous cache if size permits
  try {
    localStorage.setItem(key, dataUrl);
  } catch {
    // localStorage quota exceeded (very common with high-res photos)
  }

  // Persist reliably into IndexedDB (supports hundreds of MBs without quota issues)
  try {
    const db = await getDB();
    if (!db) {
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('case-study-image-updated', { detail: { key, dataUrl } }));
      }
      return true;
    }
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        const req = store.put(dataUrl, key);
        req.onsuccess = () => {
          if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('case-study-image-updated', { detail: { key, dataUrl } }));
          }
          resolve(true);
        };
        req.onerror = () => resolve(false);
      } catch {
        resolve(false);
      }
    });
  } catch {
    return true;
  }
}

export async function getImageFromStorage(key: string): Promise<string | null> {
  // Check memory cache first
  if (MEMORY_CACHE.has(key)) {
    return MEMORY_CACHE.get(key) || null;
  }

  // Check localStorage second
  try {
    const localVal = localStorage.getItem(key);
    if (localVal) {
      MEMORY_CACHE.set(key, localVal);
      return localVal;
    }
  } catch {}

  // Check IndexedDB
  try {
    const db = await getDB();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.get(key);
        req.onsuccess = () => {
          const res = (req.result as string) || null;
          if (res) MEMORY_CACHE.set(key, res);
          resolve(res);
        };
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  } catch {
    return null;
  }
}

export async function removeImageFromStorage(key: string): Promise<void> {
  MEMORY_CACHE.delete(key);

  try {
    localStorage.removeItem(key);
  } catch {}

  try {
    const db = await getDB();
    if (db) {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.delete(key);
    }
  } catch {}

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('case-study-image-updated', { detail: { key, dataUrl: null } }));
  }
}
