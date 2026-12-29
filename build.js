'use strict';

const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

// Load .env locally if present
try {
  process.loadEnvFile?.(path.join(__dirname, '.env'));
} catch (err) {
  if (err && err.code !== 'ENOENT') throw err;
}

const outDir = path.join(__dirname, 'public', 'js');
fs.mkdirSync(outDir, { recursive: true });

const firebaseConfig = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'firebase-applet-config.json'), 'utf8')
);

const mapsApiKey = process.env.VITE_GOOGLE_MAPS_API_KEY || process.env.GOOGLE_MAPS_CLIENT_KEY || '';
const mapsMapId = process.env.VITE_GOOGLE_MAPS_MAP_ID || 'DEMO_MAP_ID';

async function build() {
  // 1. Admin panel client bundle (Firebase Auth Web SDK + full CMS SPA)
  await esbuild.build({
    entryPoints: [path.join(__dirname, 'src', 'admin-client.js')],
    bundle: true,
    minify: true,
    format: 'esm',
    target: ['es2020'],
    outfile: path.join(outDir, 'admin.bundle.js'),
    define: {
      __FIREBASE_CONFIG__: JSON.stringify(firebaseConfig),
    },
  });

  // 2. Interactive Google Maps bundle for Contact page (@googlemaps/js-api-loader v2)
  await esbuild.build({
    entryPoints: [path.join(__dirname, 'src', 'map-client.js')],
    bundle: true,
    minify: true,
    format: 'esm',
    target: ['es2020'],
    outfile: path.join(outDir, 'map.bundle.js'),
    define: {
      __GOOGLE_MAPS_API_KEY__: JSON.stringify(mapsApiKey),
      __GOOGLE_MAPS_MAP_ID__: JSON.stringify(mapsMapId),
    },
  });

  console.log('Client bundles built successfully:', fs.readdirSync(outDir).join(', '));
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
