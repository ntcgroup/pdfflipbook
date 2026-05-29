const express = require('express');
const router = express.Router();
const upload = require('../middleware/uploadHandler');
const pdfController = require('../controllers/pdfController');
const flipbookController = require('../controllers/flipbookController');
const downloadController = require('../controllers/downloadController');

// PDF upload and processing
router.post('/upload', upload.single('pdf'), pdfController.uploadPDF);
router.get('/pdf-info/:id', pdfController.getPDFInfo);

// Flipbook generation
router.post('/generate-flipbook', flipbookController.generateFlipbook);
router.post('/generate-cover', flipbookController.generateCover);
router.post('/analyze-content', flipbookController.analyzeContent);

// Download
router.get('/download/:id', downloadController.downloadFlipbook);
router.get('/download-status/:id', downloadController.getDownloadStatus);

// Health endpoint
router.get('/health', (req, res) => {
  res.json({ status: 'API is healthy' });
});

module.exports = router;