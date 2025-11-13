import React, { useState, useRef } from 'react';
import axios from 'axios';
import './FileUpload.css';

interface UploadProgress {
  loaded: number;
  total: number;
  percentage: number;
}

const FileUpload: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState<UploadProgress | null>(null);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setUploadStatus('idle');
      setMessage('');
      setUploadProgress(null);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setMessage('请先选择一个文件');
      return;
    }

    setUploadStatus('uploading');
    setMessage('');

    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      const response = await axios.post(`${API_URL}/api/upload`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          if (progressEvent.total) {
            const progress: UploadProgress = {
              loaded: progressEvent.loaded,
              total: progressEvent.total,
              percentage: Math.round((progressEvent.loaded * 100) / progressEvent.total),
            };
            setUploadProgress(progress);
          }
        },
      });

      setUploadStatus('success');
      setMessage(`文件上传成功！文件名: ${response.data.filename}`);
      setSelectedFile(null);
      setUploadProgress(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error: any) {
      setUploadStatus('error');
      setMessage(error.response?.data?.detail || '文件上传失败，请重试');
      setUploadProgress(null);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setUploadStatus('idle');
    setMessage('');
    setUploadProgress(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <div className="file-upload">
      <div className="file-input-wrapper">
        <input
          ref={fileInputRef}
          type="file"
          id="file-input"
          onChange={handleFileSelect}
          className="file-input"
        />
        <label htmlFor="file-input" className="file-label">
          <span className="file-label-text">
            {selectedFile ? selectedFile.name : '选择文件'}
          </span>
          <span className="file-label-button">浏览</span>
        </label>
      </div>

      {selectedFile && (
        <div className="file-info">
          <p><strong>文件名:</strong> {selectedFile.name}</p>
          <p><strong>文件大小:</strong> {formatFileSize(selectedFile.size)}</p>
          <p><strong>文件类型:</strong> {selectedFile.type || '未知'}</p>
        </div>
      )}

      {uploadProgress && (
        <div className="progress-container">
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${uploadProgress.percentage}%` }}
            />
          </div>
          <p className="progress-text">
            {uploadProgress.percentage}% ({formatFileSize(uploadProgress.loaded)} / {formatFileSize(uploadProgress.total)})
          </p>
        </div>
      )}

      {message && (
        <div className={`message ${uploadStatus === 'success' ? 'success' : uploadStatus === 'error' ? 'error' : ''}`}>
          {message}
        </div>
      )}

      <div className="button-group">
        <button
          onClick={handleUpload}
          disabled={!selectedFile || uploadStatus === 'uploading'}
          className="upload-button"
        >
          {uploadStatus === 'uploading' ? '上传中...' : '上传文件'}
        </button>
        {(selectedFile || uploadStatus === 'success' || uploadStatus === 'error') && (
          <button onClick={handleReset} className="reset-button">
            重置
          </button>
        )}
      </div>
    </div>
  );
};

export default FileUpload;

