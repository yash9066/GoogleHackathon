import { useState, useRef } from 'react';
import './InputForm.css';

export default function InputForm({ onSubmit, isLoading }) {
  const [text, setText] = useState('');
  const [imagePreview, setImagePreview] = useState(null);
  const [imageData, setImageData] = useState(null);
  const [imageMime, setImageMime] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleImageUpload = (file) => {
    if (!file || !file.type.startsWith('image/')) return;

    setImageMime(file.type);
    const reader = new FileReader();
    reader.onload = (e) => {
      setImagePreview(e.target.result);
      // Strip the data:mime;base64, prefix
      const base64 = e.target.result.split(',')[1];
      setImageData(base64);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) handleImageUpload(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleImageUpload(file);
  };

  const removeImage = () => {
    setImagePreview(null);
    setImageData(null);
    setImageMime(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = () => {
    if (!text.trim() && !imageData) return;
    onSubmit({
      text: text.trim() || null,
      image_base64: imageData,
      image_mime_type: imageMime,
    });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleSubmit();
    }
  };

  const hasInput = text.trim() || imageData;

  return (
    <div className="input-form">
      {/* Text Input */}
      <div className="input-group">
        <label className="input-label" htmlFor="situation-input">
          <span className="label-icon">📝</span>
          Describe your situation
        </label>
        <textarea
          id="situation-input"
          className="situation-textarea"
          placeholder="e.g. There's been a car accident on Highway 101, two people appear injured, one is unconscious..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={4}
          disabled={isLoading}
        />
        <span className="input-hint">Ctrl + Enter to submit</span>
      </div>

      {/* Image Upload */}
      <div className="input-group">
        <label className="input-label">
          <span className="label-icon">📷</span>
          Attach an image <span className="label-optional">(optional)</span>
        </label>

        {!imagePreview ? (
          <div
            className={`dropzone ${isDragging ? 'dropzone-active' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            id="image-dropzone"
          >
            <span className="dropzone-icon">⬆️</span>
            <span className="dropzone-text">
              Drop an image here or <span className="dropzone-link">browse</span>
            </span>
            <span className="dropzone-hint">Medical reports, accident photos, documents</span>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="file-input-hidden"
              id="file-upload-input"
            />
          </div>
        ) : (
          <div className="image-preview-container">
            <img src={imagePreview} alt="Uploaded preview" className="image-preview" />
            <button
              type="button"
              className="image-remove-btn"
              onClick={removeImage}
              aria-label="Remove image"
              id="remove-image-btn"
            >
              ✕
            </button>
          </div>
        )}
      </div>

      {/* Submit */}
      <button
        type="button"
        className={`btn btn-primary btn-lg submit-btn ${isLoading ? 'loading' : ''}`}
        onClick={handleSubmit}
        disabled={!hasInput || isLoading}
        id="analyze-btn"
      >
        {isLoading ? (
          <>
            <span className="spinner"></span>
            Analyzing...
          </>
        ) : (
          <>
            <span>🔍</span>
            Analyze & Get Actions
          </>
        )}
      </button>
    </div>
  );
}
