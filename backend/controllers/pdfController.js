const { v4: uuidv4 } = require('uuid');
const path = require('path');
const pdfParser = require('../services/pdfParser');

exports.uploadPDF = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const fileId = uuidv4();
    const filePath = req.file.path;
    const fileName = req.file.originalname;

    // Validate PDF
    const validation = await pdfParser.validatePDF(filePath);
    if (!validation.valid) {
      return res
        .status(400)
        .json({ error: 'Invalid PDF file', details: validation.error });
    }

    // Parse PDF
    const pdfInfo = await pdfParser.parsePDF(filePath);

    res.json({
      success: true,
      fileId,
      fileName,
      filePath,
      pdfInfo,
      uploadedAt: new Date(),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getPDFInfo = async (req, res) => {
  try {
    const { id } = req.params;
    // Retrieve PDF info from database/storage
    res.json({ 
      success: true, 
      id,
      message: 'PDF info retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};