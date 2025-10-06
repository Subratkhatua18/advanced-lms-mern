import React from 'react';
import FileUpload from '../components/FileUpload';
import API from '../api/axios';

const AssignmentUpload = () => {
  const handleUpload = async (file) => {
    const fd = new FormData();
    fd.append('file', file);
    fd.append('courseId', '');
    await API.post('/student/assignment/upload', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
    alert('Assignment uploaded');
  };

  return (
    <div>
      <h2 className="text-2xl mb-4">Upload Assignment</h2>
      <FileUpload onUpload={handleUpload} />
    </div>
  );
};

export default AssignmentUpload;
