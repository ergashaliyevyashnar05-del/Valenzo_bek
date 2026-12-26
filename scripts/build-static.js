/**
 * Builds static frontend assets from client/ into dist/ for Vercel deployment.
 */
const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const clientDir = path.join(rootDir, 'client');
const distDir = path.join(rootDir, 'dist');

if (!fs.existsSync(clientDir)) {
  console.error(`Missing client directory at ${clientDir}`);
  process.exit(1);
}

fs.rmSync(distDir, { recursive: true, force: true });
fs.cpSync(clientDir, distDir, { recursive: true });

const notFoundSrc = path.join(clientDir, 'pages', '404.html');
const notFoundDest = path.join(distDir, '404.html');
if (fs.existsSync(notFoundSrc) && !fs.existsSync(notFoundDest)) {
  fs.copyFileSync(notFoundSrc, notFoundDest);
}

console.log(`Static build ready in ${distDir}`);
