const { createCanvas } = require('canvas');
const fs = require('fs').promises;
const path = require('path');

class CoverDesigner {
  async generateCover(options) {
    const {
      title,
      description,
      logoPath,
      outputPath,
      width = 600,
      height = 800,
    } = options;

    try {
      // Ensure output directory exists
      const outputDir = path.dirname(outputPath);
      await fs.mkdir(outputDir, { recursive: true });

      const canvas = createCanvas(width, height);
      const ctx = canvas.getContext('2d');

      // Background gradient
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, '#1e3c72');
      gradient.addColorStop(1, '#2a5298');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Add overlay pattern
      ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
      for (let i = 0; i < width; i += 50) {
        ctx.fillRect(i, 0, 1, height);
      }

      // Logo placement
      if (logoPath) {
        try {
          const logoImage = await this.loadImage(logoPath);
          const logoSize = 150;
          ctx.drawImage(
            logoImage,
            (width - logoSize) / 2,
            50,
            logoSize,
            logoSize
          );
        } catch (err) {
          console.warn('Failed to load logo:', err.message);
        }
      }

      // Title
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 48px Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      
      // Wrap title text
      const titleLines = this.wrapText(title, width - 40, ctx);
      let titleY = 300;
      titleLines.forEach((line) => {
        ctx.fillText(line, width / 2, titleY);
        titleY += 60;
      });

      // Description
      ctx.fillStyle = '#E0E0E0';
      ctx.font = '18px Arial';
      const descLines = this.wrapText(description, width - 40, ctx);
      let descY = 450;
      descLines.forEach((line) => {
        ctx.fillText(line, width / 2, descY);
        descY += 30;
      });

      // Footer
      ctx.fillStyle = '#999999';
      ctx.font = 'italic 14px Arial';
      ctx.fillText('Powered by Smartly Flipbook', width / 2, height - 30);

      // Save cover
      const buffer = canvas.toBuffer('image/png');
      await fs.writeFile(outputPath, buffer);

      return outputPath;
    } catch (error) {
      throw new Error(`Cover generation failed: ${error.message}`);
    }
  }

  async loadImage(imagePath) {
    try {
      const { Image } = require('canvas');
      const imageBuffer = await fs.readFile(imagePath);
      const image = new Image();
      image.src = imageBuffer;
      return image;
    } catch (error) {
      throw error;
    }
  }

  wrapText(text, maxWidth, ctx) {
    const words = text.split(' ');
    const lines = [];
    let line = '';

    for (let word of words) {
      const testLine = line + (line ? ' ' : '') + word;
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = testLine;
      }
    }
    if (line) lines.push(line);
    return lines;
  }
}

module.exports = new CoverDesigner();