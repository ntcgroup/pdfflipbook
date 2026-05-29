const sharp = require('sharp');
const fs = require('fs').promises;
const path = require('path');

class WatermarkService {
  async applyWatermark(imagePath, logoPath, outputPath) {
    try {
      const watermarkBuffer = await fs.readFile(logoPath);

      // Resize watermark to appropriate size
      const resizedWatermark = await sharp(watermarkBuffer)
        .resize(80, 80, {
          fit: 'contain',
          background: { r: 0, g: 0, b: 0, alpha: 0 },
        })
        .toBuffer();

      await sharp(imagePath)
        .composite([
          {
            input: resizedWatermark,
            gravity: 'southeast',
            offset: { x: 20, y: 20 },
          },
        ])
        .toFile(outputPath);

      return outputPath;
    } catch (error) {
      throw new Error(`Watermark application failed: ${error.message}`);
    }
  }

  async applyWatermarkToMultipleImages(imageDir, logoPath, outputDir) {
    try {
      // Ensure output directory exists
      await fs.mkdir(outputDir, { recursive: true });

      const files = await fs.readdir(imageDir);
      const results = [];

      for (const file of files) {
        if (file.endsWith('.png') || file.endsWith('.jpg') || file.endsWith('.jpeg')) {
          const inputPath = path.join(imageDir, file);
          const outputFile = path.join(outputDir, file);
          await this.applyWatermark(inputPath, logoPath, outputFile);
          results.push(outputFile);
        }
      }

      return results;
    } catch (error) {
      throw new Error(`Batch watermark failed: ${error.message}`);
    }
  }

  async createTextWatermark(imagePath, text, outputPath) {
    try {
      const textSvg = `
        <svg width="200" height="100" xmlns="http://www.w3.org/2000/svg">
          <text x="100" y="50" font-size="20" fill="white" text-anchor="middle" opacity="0.3">
            ${text}
          </text>
        </svg>
      `;

      const watermarkBuffer = Buffer.from(textSvg);

      await sharp(imagePath)
        .composite([
          {
            input: watermarkBuffer,
            gravity: 'southeast',
            offset: { x: 20, y: 20 },
          },
        ])
        .toFile(outputPath);

      return outputPath;
    } catch (error) {
      throw new Error(`Text watermark application failed: ${error.message}`);
    }
  }
}

module.exports = new WatermarkService();