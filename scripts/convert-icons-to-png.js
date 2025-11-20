const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

const assetsDir = path.join(__dirname, '..', 'assets');
const sizes = [16, 48, 128];

async function convertSvgToPng() {
  console.log('Converting SVG icons to PNG...');
  
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  for (const size of sizes) {
    const svgPath = path.join(assetsDir, `icon-${size}.svg`);
    const pngPath = path.join(assetsDir, `icon-${size}.png`);
    
    if (!fs.existsSync(svgPath)) {
      console.log(`⚠ SVG file not found: ${svgPath}`);
      continue;
    }

    const svgContent = fs.readFileSync(svgPath, 'utf8');
    
    // Set viewport size
    await page.setViewport({ width: size, height: size });
    
    // Load SVG
    await page.setContent(`
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body {
              margin: 0;
              padding: 0;
              display: flex;
              align-items: center;
              justify-content: center;
              width: ${size}px;
              height: ${size}px;
            }
          </style>
        </head>
        <body>
          ${svgContent}
        </body>
      </html>
    `);
    
    // Take screenshot
    await page.screenshot({
      path: pngPath,
      width: size,
      height: size,
      clip: { x: 0, y: 0, width: size, height: size }
    });
    
    console.log(`✓ Created icon-${size}.png`);
  }

  await browser.close();
  console.log('✓ All icons converted to PNG');
}

convertSvgToPng().catch(console.error);

