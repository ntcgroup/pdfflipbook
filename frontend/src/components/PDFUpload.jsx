import React, { useState, useRef } from 'react';
import '../styles/PDFUpload.css';

export default function PDFUpload({ onUploadSuccess }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleFileSelect = async (files) => {
    const file = files[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      setError('❌ Please upload a valid PDF file');
      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      setError('❌ File size exceeds 50MB limit');
      return;
    }

    await uploadFile(file);
  };

  const uploadFile = async (file) => {
    setUploading(true);
    setError(null);
    setUploadProgress(0);

    const formData = new FormData();
    formData.append('pdf', file);

    try {
      const xhr = new XMLHttpRequest();

      xhr.upload.addEventListener('progress', (e) => {
        if (e.lengthComputable) {
          const percentComplete = (e.loaded / e.total) * 100;
          setUploadProgress(percentComplete);
        }
      });

      xhr.addEventListener('load', () => {
        if (xhr.status === 200) {
          const data = JSON.parse(xhr.responseText);
          if (data.success) {
            onUploadSuccess(data);
          } else {
            setError('❌ ' + (data.error || 'Upload failed'));
          }
        } else {
          setError('❌ Upload failed with status ' + xhr.status);
        }
        setUploading(false);
        setUploadProgress(0);
      });

      xhr.addEventListener('error', () => {
        setError('❌ Network error during upload');
        setUploading(false);
        setUploadProgress(0);
      });

      xhr.open('POST', '/api/upload');
      xhr.send(formData);
    } catch (err) {
      setError('❌ ' + err.message);
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files);
    }
  };

  return (
    <div className="upload-container">
      <h2>📄 Upload Your PDF</h2>
      <p className="upload-subtitle">Max file size: 50MB</p>

      <div
        className={`upload-box ${dragActive ? 'drag-active' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          accept=".pdf"
          onChange={(e) => handleFileSelect(e.target.files)}
          disabled={uploading}
          id="pdf-input"
          ref={fileInputRef}
        />
        <label htmlFor="pdf-input" className={uploading ? 'uploading' : ''}>
          {uploading ? (
            <>
              <div className="upload-progress">
                <div
                  className="progress-bar"
                  style={{ width: `${uploadProgress}%` }}
                ></div>
              </div>
              <span>{Math.round(uploadProgress)}% Uploading...</span>
            </>
          ) : dragActive ? (
            <>
              <span className="icon">📥</span>
              <span>Drop your PDF here</span>
            </>
          ) : (
            <>
              <span className="icon">📤</span>
              <span>Click to upload or drag and drop</span>
              <span className="hint">PDF format only</span>
            </>
          )}
        </label>
      </div>

      {error && (
        <div className="error-message">
          <p>{error}</p>
        </div>
      )}

      <div className="upload-features">
        <div className="feature">
          <span>🤖</span>
          <p>AI-Powered Analysis</p>
        </div>
        <div className="feature">
          <span>🎨</span>
          <p>Auto Book Cover Design</p>
        </div>
        <div className="feature">
          <span>📖</span>
          <p>Interactive Flipbook</p>
        </div>
        <div className="feature">
          <span>💾</span>
          <p>Download Ready</p>
        </div>
      </div>
    </div>
  );
}