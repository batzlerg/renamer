const { copyFileSync, readdirSync } = require('node:fs');
const { join } = require('node:path');

// Parcel builds the HTML, web manifest, and service worker. Keep the other public URLs stable.
const bundled = new Set(['index.html', 'site.webmanifest', 'service-worker.js']);
for (const name of readdirSync('public')) {
  if (!bundled.has(name)) copyFileSync(join('public', name), join('build', name));
}
