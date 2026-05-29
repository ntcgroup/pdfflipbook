import React, { useState } from 'react';
import '../styles/DownloadButton.css';

export default function DownloadButton({ flipbookId }) {
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleDownload = async () => {
    if (!flipbookId) {
      setError('Invalid flipbook ID');
      return;
    }

    setDownloading(true);
    setError(null);
    setSuccess(false);

    try {
      const response = await fetch(`/api/download/${flipbookId}`);

      if (!response.ok) {
        throw new Error(`Download failed with status ${response.status}`);
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `flipbook-${flipbookId}.zip`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error('Download failed:', err);
      setError('Download failed: ' + err.message);
      setTimeout(() => setError(null), 5000);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="download-button-container">
      <button
        className={`download-btn ${downloading ? 'loading' : ''} ${
          success ? 'success' : ''
        }`}
        onClick={handleDownload}
        disabled={downloading || success}
        title="Download your flipbook as a ZIP file"
      >
        {downloading ? (
          <>
            <span className="spinner"></span>
            Preparing Download...
          </>
        ) : success ? (
          <>
            <span className="icon">✓</span>
            Downloaded!
          </>
        ) : (
          <>
            <span className="icon">⬇️</span>
            Download Flipbook
          </>
        )}
      </button>

      {error && <p className="error">{error}</p>}

      <p className="download-note">
        📦 Your interactive flipbook will be downloaded as a ZIP file containing
        all assets.
      </p>
    </div>
  );
}