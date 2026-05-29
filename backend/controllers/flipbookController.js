const flipbookGenerator = require('../services/flipbookGenerator');
const aiAnalyzer = require('../services/aiAnalyzer');
const coverDesigner = require('../services/coverDesigner');
const pdfParser = require('../services/pdfParser');
const watermarkService = require('../services/watermarkService');

exports.generateFlipbook = async (req, res) => {
  try {
    const { fileId, pdfPath } = req.body;

    if (!fileId || !pdfPath) {
      return res.status(400).json({ error: 'Missing fileId or pdfPath' });
    }

    // Parse PDF
    const pdfInfo = await pdfParser.parsePDF(pdfPath);

    // TODO: Convert PDF pages to images using pdf2pic
    const pages = []; // Array of page image paths

    // Generate HTML flipbook
    const html = await flipbookGenerator.generateHTML(pages, pdfInfo.metadata);

    res.json({
      success: true,
      flipbookId: fileId,
      totalPages: pdfInfo.totalPages,
      html,
      generatedAt: new Date(),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.generateCover = async (req, res) => {
  try {
    const { title, description, logoPath } = req.body;

    if (!title || !description) {
      return res.status(400).json({ error: 'Missing title or description' });
    }

    const timestamp = Date.now();
    const outputPath = `./uploads/covers/${timestamp}_cover.png`;

    const coverPath = await coverDesigner.generateCover({
      title,
      description,
      logoPath,
      outputPath,
    });

    res.json({
      success: true,
      coverPath,
      generatedAt: new Date(),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.analyzeContent = async (req, res) => {
  try {
    const { pdfPath, metadata } = req.body;

    if (!pdfPath) {
      return res.status(400).json({ error: 'Missing pdfPath' });
    }

    const pdfInfo = await pdfParser.parsePDF(pdfPath);
    const description = await aiAnalyzer.generateDescription(
      pdfInfo.text,
      metadata
    );
    const title = await aiAnalyzer.generateTitle(pdfInfo.text);

    res.json({
      success: true,
      title,
      description,
      analyzedAt: new Date(),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};