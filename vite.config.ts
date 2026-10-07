import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'sync-case-study-images-plugin',
        configureServer(server) {
          server.middlewares.use('/api/sync-case-study-images', (req, res, next) => {
            if (req.method === 'POST') {
              let body = '';
              req.on('data', chunk => { body += chunk; });
              req.on('end', () => {
                try {
                  const parsed = JSON.parse(body || '{}');
                  const images = parsed.images || {};
                  const srcAssetsDir = path.resolve(__dirname, 'src/assets/images');
                  const rootAssetsDir = path.resolve(__dirname, 'assets/images');
                  if (!fs.existsSync(srcAssetsDir)) fs.mkdirSync(srcAssetsDir, { recursive: true });
                  if (!fs.existsSync(rootAssetsDir)) fs.mkdirSync(rootAssetsDir, { recursive: true });
                  
                  const syncedKeys = [];
                  for (const [key, dataUrl] of Object.entries(images)) {
                    if (typeof dataUrl === 'string' && dataUrl.startsWith('data:image/')) {
                      const match = dataUrl.match(/^data:image\/([a-zA-Z0-9+]+);base64,(.+)$/);
                      if (match) {
                        const ext = match[1] === 'jpeg' ? 'jpg' : match[1];
                        const buffer = Buffer.from(match[2], 'base64');
                        const filename = `synced_${key}.${ext}`;
                        fs.writeFileSync(path.join(srcAssetsDir, filename), buffer);
                        fs.writeFileSync(path.join(rootAssetsDir, filename), buffer);
                        syncedKeys.push({ key, filename });
                      }
                    }
                  }
                  const manifestDir = path.resolve(__dirname, 'src/data');
                  if (!fs.existsSync(manifestDir)) fs.mkdirSync(manifestDir, { recursive: true });
                  fs.writeFileSync(
                    path.join(manifestDir, 'syncedCaseStudyImages.json'),
                    JSON.stringify(syncedKeys, null, 2)
                  );
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify({ success: true, count: syncedKeys.length }));
                } catch (err) {
                  res.statusCode = 500;
                  res.end(JSON.stringify({ error: err.message }));
                }
              });
            } else {
              next();
            }
          });
        }
      }
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
