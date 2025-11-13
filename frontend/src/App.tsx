import React from 'react';
import './App.css';
import FileUpload from './components/FileUpload';

const App: React.FC = () => {
  return (
    <div className="App">
      <div className="container">
        <h1>大文件上传</h1>
        <FileUpload />
      </div>
    </div>
  );
};

export default App;

