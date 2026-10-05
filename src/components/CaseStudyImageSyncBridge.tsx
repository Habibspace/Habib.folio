import React, { useEffect } from 'react';

const COMMON_KEYS = [
  'velora_hero_cover_img',
  'velora_logo_variations_img',
  'velora_grid_image_0',
  'velora_grid_image_1',
  'velora_brand_application_img_1_lookbook',
  'velora_brand_application_img_2',
  'velora_two_grid_image_0',
  'velora_two_grid_image_1',
  'velora_brand_application_img_5',
  'soulmate_hero_cover_img',
  'soulmate_logo_variations_img',
  'soulmate_grid_image_0',
  'soulmate_grid_image_1',
  'soulmate_grid_image_2',
  'soulmate_grid_image_3',
  'soulmate_brand_application_img_1',
  'soulmate_brand_application_img_2',
  'soulmate_brand_application_img_3',
  'soulmate_two_grid_image_0',
  'soulmate_two_grid_image_1',
  'anti_cover_showcase_img',
  'anti_hero_screenshot_img',
  'furnicom_cover_showcase_img',
  'furnicom_multi_devices_img',
];

export const CaseStudyImageSyncBridge: React.FC = () => {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const syncImages = async () => {
      try {
        const payload: Record<string, string> = {};

        // 1. Gather from localStorage
        for (const key of COMMON_KEYS) {
          try {
            const val = localStorage.getItem(key);
            if (val && val.startsWith('data:image/')) {
              payload[key] = val;
            }
          } catch {}
        }

        // 2. Gather from IndexedDB (SoulmateCaseStudyDB)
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
                let pending = COMMON_KEYS.length;
                for (const key of COMMON_KEYS) {
                  const getReq = store.get(key);
                  getReq.onsuccess = () => {
                    if (getReq.result && typeof getReq.result === 'string' && getReq.result.startsWith('data:image/')) {
                      payload[key] = getReq.result;
                    }
                    pending--;
                    if (pending <= 0) resolve();
                  };
                  getReq.onerror = () => {
                    pending--;
                    if (pending <= 0) resolve();
                  };
                }
              };
              req.onerror = () => resolve();
            } catch {
              resolve();
            }
          });
        }

        // 3. If any images found, post to dev server sync endpoint
        if (Object.keys(payload).length > 0) {
          fetch('/api/sync-case-study-images', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ images: payload }),
          }).catch(() => {});
        }
      } catch {}
    };

    syncImages();
  }, []);

  return null;
};
