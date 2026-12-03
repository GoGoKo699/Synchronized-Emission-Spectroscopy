const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

async function main() {
  const directory = process.argv[2];
  const reportPath = path.join(directory, 'hosted-report.json');
  const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
  const previewPaths = new Set(['README.md', 'learning/WORKED_EXAMPLE.md', 'science/factorization.md', 'science/receiver.md']);
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  try {
    for (const [i, entry] of report.required_pages.entries()) {
      const source = typeof entry === 'string' ? entry : entry.path;
      if (!previewPaths.has(source)) continue;
      for (const width of [1440, 760]) {
        const basename = String(i + 1).padStart(4, '0') + '-' + width + '.png';
        const image = path.join(directory, basename);
        if (!fs.existsSync(image)) throw new Error('Missing screenshot ' + basename);
        await page.goto(pathToFileURL(image).href);
        const encoded = await page.locator('img').evaluate(img => {
          const canvas = document.createElement('canvas');
          const scale = Math.min(1, 850 / img.naturalWidth);
          const height = Math.min(img.naturalHeight, 1450);
          canvas.width = Math.floor(img.naturalWidth * scale);
          canvas.height = Math.floor(height * scale);
          canvas.getContext('2d').drawImage(img, 0, 0, img.naturalWidth, height, 0, 0, canvas.width, canvas.height);
          return canvas.toDataURL('image/jpeg', 0.60).split(',')[1];
        });
        console.log('HOSTED_PREVIEW ' + basename + ' ' + source);
        for (const chunk of encoded.match(/.{1,240}/g)) console.log('HOSTED_IMAGE ' + basename + ' ' + chunk);
      }
    }
  } finally {
    await browser.close();
  }
}
main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
