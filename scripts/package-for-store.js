const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const distDir = path.join(__dirname, '..', 'dist');
const packageDir = path.join(__dirname, '..', 'package');
const zipFile = path.join(__dirname, '..', 'pdf-combine-extension.zip');

console.log('📦 Erstelle Package für Chrome Web Store...\n');

// Stelle sicher, dass dist-Ordner existiert
if (!fs.existsSync(distDir)) {
  console.error('❌ dist-Ordner nicht gefunden! Bitte zuerst "npm run build:extension" ausführen.');
  process.exit(1);
}

// Erstelle package-Ordner
if (fs.existsSync(packageDir)) {
  fs.rmSync(packageDir, { recursive: true, force: true });
}
fs.mkdirSync(packageDir, { recursive: true });

// Kopiere alle Dateien aus dist
function copyRecursiveSync(src, dest) {
  const exists = fs.existsSync(src);
  const stats = exists && fs.statSync(src);
  const isDirectory = exists && stats.isDirectory();
  
  if (isDirectory) {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }
    fs.readdirSync(src).forEach(childItemName => {
      // Überspringe node_modules und andere unnötige Dateien
      if (childItemName === 'node_modules' || childItemName === '.git') {
        return;
      }
      copyRecursiveSync(
        path.join(src, childItemName),
        path.join(dest, childItemName)
      );
    });
  } else {
    fs.copyFileSync(src, dest);
  }
}

copyRecursiveSync(distDir, packageDir);

// Entferne unnötige Dateien
const filesToRemove = [
  '3rdpartylicenses.txt',
  'README.md'
];

filesToRemove.forEach(file => {
  const filePath = path.join(packageDir, file);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
    console.log(`✓ Entfernt: ${file}`);
  }
});

// Erstelle ZIP-Datei
console.log('\n📦 Erstelle ZIP-Datei...');
try {
  // Verwende PowerShell auf Windows
  if (process.platform === 'win32') {
    execSync(`powershell -Command "Compress-Archive -Path '${packageDir}\\*' -DestinationPath '${zipFile}' -Force"`, { stdio: 'inherit' });
  } else {
    execSync(`cd ${packageDir} && zip -r ${zipFile} .`, { stdio: 'inherit' });
  }
  console.log(`\n✅ Package erstellt: ${zipFile}`);
  console.log('\n📋 Nächste Schritte:');
  console.log('1. Gehe zu https://chrome.google.com/webstore/devconsole');
  console.log('2. Erstelle ein neues Item');
  console.log('3. Lade die ZIP-Datei hoch');
  console.log('4. Fülle die Store-Listing-Informationen aus');
} catch (error) {
  console.error('❌ Fehler beim Erstellen der ZIP-Datei:', error.message);
  console.log('\n💡 Du kannst die Dateien im "package"-Ordner manuell zu einer ZIP-Datei komprimieren.');
}

