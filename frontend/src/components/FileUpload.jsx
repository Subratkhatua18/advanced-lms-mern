import React, { useState } from 'react';
import Button from '@mui/material/Button';

const FileUpload = ({ onUpload }) => {
  const [file, setFile] = useState(null);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) return alert('Choose a file');
    onUpload(file);
  };
  return (
    <form onSubmit={handleSubmit}>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <Button type="submit" variant="contained" sx={{ ml: 2 }}>Upload</Button>
    </form>
  );
};

export default FileUpload;
