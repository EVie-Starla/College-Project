import React, { useState } from 'react';
import './ImageUpload.css'; // 👈 Make sure this is imported

function ImageUpload() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setPrediction(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!selectedFile) return;

    const formData = new FormData();
    formData.append('image', selectedFile);

    setLoading(true);
    try {
      const response = await fetch('http://localhost:8000/api/classify/', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      setPrediction(data.prediction);
    } catch (error) {
      console.error('Upload failed:', error);
      setPrediction('Error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-container">
      <div className="upload-box">
        <h1>🛰️ Satellite Image Classifier</h1>
        <form onSubmit={handleSubmit}>
          <label className="upload-label">
            <p>Click to upload or drag image here</p>
            <input type="file" accept="image/*" onChange={handleFileChange} />
          </label>

          {previewUrl && (
            <div className="preview-container">
              <img src={previewUrl} alt="Preview" />
            </div>
          )}

          <button type="submit" disabled={loading}>
            {loading ? 'Classifying...' : 'Classify Image'}
          </button>
        </form>

        {prediction && (
          <div className="prediction-box">
            <strong>Prediction:</strong> {prediction}
          </div>
        )}
      </div>
    </div>
  );
}

export default ImageUpload;
