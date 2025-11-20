const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, '..', 'dist');
const indexPath = path.join(distDir, 'index.html');

if (fs.existsSync(indexPath)) {
  let html = fs.readFileSync(indexPath, 'utf8');
  
  // Entferne das lazy loading (media="print" onload)
  html = html.replace(
    /<link rel="stylesheet" href="([^"]*\.css)"[^>]*>/g,
    '<link rel="stylesheet" href="$1">'
  );
  
  // Stelle sicher, dass base href auf ./ gesetzt ist (wichtig für Chrome Extensions)
  html = html.replace(/<base href="[^"]*">/, '<base href="./">');
  
  // Stelle sicher, dass alle Script- und CSS-Pfade relativ sind
  html = html.replace(/href="\/([^"]+)"/g, 'href="./$1"');
  html = html.replace(/src="\/([^"]+)"/g, 'src="./$1"');
  
  fs.writeFileSync(indexPath, html, 'utf8');
  console.log('✓ Fixed index.html for Chrome Extension');
}

