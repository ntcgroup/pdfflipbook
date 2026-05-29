const fs = require('fs').promises;
const path = require('path');
const archiver = require('archiver');

exports.downloadFlipbook = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ error: 'Missing flipbook ID' });
    }

    // Path to the flipbook file
    const flipbookPath = path.join(__dirname, `../../uploads/flipbooks/${id}`);

    // Check if flipbook exists
    try {
      await fs.access(flipbookPath);
    } catch {
      return res.status(404).json({ error: 'Flipbook not found' });
    }

    // Set response headers
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="flipbook-${id}.zip"`
    );

    // Create archive
    const archive = archiver('zip', { zlib: { level: 9 } });
    archive.pipe(res);

    // Add flipbook files to archive
    archive.directory(flipbookPath, false);

    archive.on('error', (err) => {
      res.status(500).json({ error: 'Archive creation failed' });
    });

    await archive.finalize();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getDownloadStatus = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ error: 'Missing flipbook ID' });
    }

    const flipbookPath = path.join(__dirname, `../../uploads/flipbooks/${id}`);

    try {
      await fs.access(flipbookPath);
      res.json({
        success: true,
        id,
        status: 'ready',
        readyForDownload: true,
      });
    } catch {
      res.json({
        success: false,
        id,
        status: 'not_found',
        readyForDownload: false,
      });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};