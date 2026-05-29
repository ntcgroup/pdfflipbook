import React, { useState } from 'react';
import PDFUpload from './components/PDFUpload';
import Flipbook from './components/Flipbook';
import DownloadButton from './components/DownloadButton';
import './styles/App.css';

export default function App() {
  const [uploadedPDF, setUploadedPDF] = useState(null);
  const [flipbook, setFlipbook] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [aiDescription, setAiDescription] = useState(null);
  const [aiTitle, setAiTitle] = useState(null);

  const handleUploadSuccess = async (data) => {
    setUploadedPDF(data);
    setError(null);

    // Analyze content with AI
    try {
      setLoading(true);
      const response = await fetch('/api/analyze-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pdfPath: data.filePath,
          metadata: data.pdfInfo.metadata,
        }),
      });

      if (response.ok) {
        const aiData = await response.json();
        setAiTitle(aiData.title);
        setAiDescription(aiData.description);
      }
    } catch (err) {
      console.warn('AI analysis failed:', err);
    } finally {
      setLoading(false);
    }

    // Generate flipbook
    try {
      setLoading(true);
      const response = await fetch('/api/generate-flipbook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileId: data.fileId,
          pdfPath: data.filePath,
        }),
      });

      const flipbookData = await response.json();
      if (flipbookData.success) {
        setFlipbook(flipbookData);
      } else {
        setError(flipbookData.error || 'Flipbook generation failed');
      }
    } catch (err) {
      setError('Failed to generate flipbook: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setUploadedPDF(null);
    setFlipbook(null);
    setAiDescription(null);
    setAiTitle(null);
    setError(null);
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1>📚 Smartly Flipbook</h1>
          <p>Transform Your PDFs into Interactive Flipbooks with AI Power</p>
        </div>
      </header>

      <main className="container">
        {error && (
          <div className="error-banner">
            <span>{error}</span>
            <button onClick={() => setError(null)}>✕</button>
          </div>
        )}

        {!uploadedPDF ? (
          <PDFUpload onUploadSuccess={handleUploadSuccess} />
        ) : (
          <>
            {loading && (
              <div className="loading-overlay">
                <div className="spinner"></div>
                <p>⏳ Processing your flipbook...</p>
              </div>
            )}

            {flipbook && (
              <div className="flipbook-section">
                {aiTitle && aiDescription && (
                  <div className="metadata-display">
                    <h2>{aiTitle}</h2>
                    <p>{aiDescription}</p>
                  </div>
                )}

                <Flipbook html={flipbook.html} />
                <DownloadButton flipbookId={flipbook.flipbookId} />
                <button className="reset-btn" onClick={handleReset}>
                  ⤴️ Upload Another PDF
                </button>
              </div>
            )}
          </>
        )}
      </main>

      <footer className="footer">
        <p>© 2024 Smartly Flipbook by NTC Group. All rights reserved.</p>
      </footer>
    </div>
  );
}