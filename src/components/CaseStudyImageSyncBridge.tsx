import React, { useEffect } from 'react';

export const CaseStudyImageSyncBridge: React.FC = () => {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const syncImages = async () => {
      try {
        const payload: Record<string, string> = {};

        // 1. Scan ALL items in localStorage
        try {
          for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key) {
              const val = localStorage.getItem(key);
              if (val && typeof val === 'string' && val.startsWith('data:image/')) {
                payload[key] = val;
              }
            }
          }
        } catch {}

        // 2. Scan ALL entries in IndexedDB (SoulmateCaseStudyDB)
        if (window.indexedDB) {
          await new Promise<void>((resolve) => {
            try {
              const req = indexedDB.open('SoulmateCaseStudyDB', 1);
              req.onsuccess = () => {
                const db = req.result;
                if (!db.objectStoreNames.contains('case_study_images')) {
                  return resolve();
                }
                const tx = db.transaction('case_study_images', 'readonly');
                const store = tx.objectStore('case_study_images');
                const cursorReq = store.openCursor();
                cursorReq.onsuccess = (e) => {
                  const cursor = (e.target as IDBRequest<IDBCursorWithValue>).result;
                  if (cursor) {
                    const key = String(cursor.key);
                    const val = cursor.value;
                    if (val && typeof val === 'string' && val.startsWith('data:image/')) {
                      payload[key] = val;
                    }
                    cursor.continue();
                  } else {
                    resolve();
                  }
                };
                cursorReq.onerror = () => resolve();
              };
              req.onerror = () => resolve();
            } catch {
              resolve();
            }
          });
        }

        // 3. Post to dev server endpoint to save files to disk
        if (Object.keys(payload).length > 0) {
          fetch('/api/sync-case-study-images', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ images: payload }),
          }).catch(() => {});
        }
      } catch {}
    };

    // Run on mount
    syncImages();

    // Run on tab focus / visibility change
    const handleFocus = () => syncImages();
    window.addEventListener('focus', handleFocus);
    window.addEventListener('visibilitychange', handleFocus);
    window.addEventListener('case-study-image-updated', handleFocus);

    return () => {
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('visibilitychange', handleFocus);
      window.removeEventListener('case-study-image-updated', handleFocus);
    };
  }, []);

  return null;
};
