const pdf = require('pdf-parse');
const fs = require('fs').promises;
const path = require('path');

class PDFParser {
  async parsePDF(filePath) {
    try {
      const fileBuffer = await fs.readFile(filePath);
      const data = await pdf(fileBuffer);

      return {
        success: true,
        totalPages: data.numpages,
        metadata: data.metadata._metadata || {},
        text: data.text,
        version: data.version,
        info: data.info,
      };
    } catch (error) {
      throw new Error(`PDF parsing failed: ${error.message}`);
    }
  }

  async extractPageText(filePath, pageNumber) {
    try {
      const fileBuffer = await fs.readFile(filePath);
      const data = await pdf(fileBuffer);
      return data;
    } catch (error) {
      throw new Error(`Failed to extract page text: ${error.message}`);
    }
  }

  async validatePDF(filePath) {
    try {
      const fileBuffer = await fs.readFile(filePath);
      await pdf(fileBuffer);
      return { valid: true };
    } catch (error) {
      return { valid: false, error: error.message };
    }
  }

  async getPDFMetadata(filePath) {
    try {
      const fileBuffer = await fs.readFile(filePath);
      const data = await pdf(fileBuffer);
      return {
        title: data.metadata._metadata?.Title || 'Untitled',
        author: data.metadata._metadata?.Author || 'Unknown',
        subject: data.metadata._metadata?.Subject || '',
        creator: data.metadata._metadata?.Creator || '',
        pages: data.numpages,
      };
    } catch (error) {
      throw new Error(`Failed to get PDF metadata: ${error.message}`);
    }
  }
}

module.exports = new PDFParser();