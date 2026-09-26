// Service image storage utility using IndexedDB with localStorage fallback
const DB_NAME = 'PortfolioServicesDB';
const STORE_NAME = 'service_images';
const DB_VERSION = 1;
const LOCAL_STORAGE_KEY = 'portfolio_service_images';
const FIT_STORAGE_KEY = 'portfolio_service_image_fits';

function openDB(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !window.indexedDB) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

function getFromLocalStorage(): Record<string, string> {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export async function getStoredServiceImages(): Promise<Record<string, string>> {
  try {
    const db = await openDB();
    if (db) {
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(STORE_NAME, 'readonly');
          const store = tx.objectStore(STORE_NAME);
          const keysReq = store.getAllKeys();
          keysReq.onsuccess = () => {
            const keys = keysReq.result as string[];
            if (!keys || keys.length === 0) {
              resolve(getFromLocalStorage());
              return;
            }
            const results: Record<string, string> = {};
            let remaining = keys.length;
            keys.forEach((k) => {
              const getReq = store.get(k);
              getReq.onsuccess = () => {
                if (getReq.result) {
                  results[k] = getReq.result;
                }
                remaining--;
                if (remaining === 0) {
                  resolve({ ...getFromLocalStorage(), ...results });
                }
              };
              getReq.onerror = () => {
                remaining--;
                if (remaining === 0) resolve({ ...getFromLocalStorage(), ...results });
              };
            });
          };
          keysReq.onerror = () => resolve(getFromLocalStorage());
        } catch {
          resolve(getFromLocalStorage());
        }
      });
    }
  } catch {}
  return getFromLocalStorage();
}

export async function saveStoredServiceImage(serviceId: string, dataUrl: string): Promise<void> {
  try {
    const db = await openDB();
    if (db) {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(dataUrl, serviceId);
    }
  } catch {}

  try {
    const cur = getFromLocalStorage();
    cur[serviceId] = dataUrl;
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(cur));
  } catch {
    // LocalStorage quota might be exceeded on large images; IndexedDB stores it safely
  }

  // Notify other components (e.g. ServicesSection) on the same page
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('service-images-updated', { detail: { serviceId, dataUrl } }));
  }
}

export async function removeStoredServiceImage(serviceId: string): Promise<void> {
  try {
    const db = await openDB();
    if (db) {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(serviceId);
    }
  } catch {}

  try {
    const cur = getFromLocalStorage();
    delete cur[serviceId];
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(cur));
  } catch {}

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('service-images-updated', { detail: { serviceId, dataUrl: null } }));
  }
}

export function getStoredImageFits(): Record<string, 'cover' | 'contain'> {
  try {
    const raw = localStorage.getItem(FIT_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveStoredImageFit(serviceId: string, fit: 'cover' | 'contain'): void {
  try {
    const cur = getStoredImageFits();
    cur[serviceId] = fit;
    localStorage.setItem(FIT_STORAGE_KEY, JSON.stringify(cur));
  } catch {}
}
