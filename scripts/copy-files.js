const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, '..', 'dist');
const manifestSrc = path.join(__dirname, '..', 'manifest.json');
const manifestDest = path.join(distDir, 'manifest.json');

// Ensure dist directory exists
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

// Copy manifest.json
if (fs.existsSync(manifestSrc)) {
  fs.copyFileSync(manifestSrc, manifestDest);
  console.log('✓ Copied manifest.json');
}

// Copy background.js
const backgroundSrc = path.join(__dirname, '..', 'background.js');
const backgroundDest = path.join(distDir, 'background.js');
if (fs.existsSync(backgroundSrc)) {
  fs.copyFileSync(backgroundSrc, backgroundDest);
  console.log('✓ Copied background.js');
}

// Copy assets directory if it exists
const assetsSrc = path.join(__dirname, '..', 'assets');
const assetsDest = path.join(distDir, 'assets');

if (fs.existsSync(assetsSrc)) {
  copyRecursiveSync(assetsSrc, assetsDest);
  console.log('✓ Copied assets directory');
} else {
  // Create empty assets directory
  if (!fs.existsSync(assetsDest)) {
    fs.mkdirSync(assetsDest, { recursive: true });
    console.log('✓ Created assets directory');
  }
}

function copyRecursiveSync(src, dest) {
  const exists = fs.existsSync(src);
  const stats = exists && fs.statSync(src);
  const isDirectory = exists && stats.isDirectory();
  
  if (isDirectory) {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }
    fs.readdirSync(src).forEach(childItemName => {
      copyRecursiveSync(
        path.join(src, childItemName),
        path.join(dest, childItemName)
      );
    });
  } else {
    fs.copyFileSync(src, dest);
  }
}

console.log('✓ Build complete!');

