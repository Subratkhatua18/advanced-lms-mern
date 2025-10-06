import React, { useEffect, useState } from 'react';
import API from '../api/axios';
import { useSelector } from 'react-redux';
import FileUpload from '../components/FileUpload';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

const TeacherDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({ title: '', description: '' });
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    const load = async () => {
      const res = await API.get('/teacher/mycourses');
      setCourses(res.data);
    };
    load();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    const res = await API.post('/teacher/courses', form);
    setCourses([...courses, res.data]);
    setForm({ title: '', description: '' });
  };

  const handleUpload = async (file, courseId) => {
    const fd = new FormData();
    fd.append('file', file);
    const res = await API.post(`/teacher/courses/${courseId}/material`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
    setCourses(courses.map(c => (c._id === res.data._id ? res.data : c)));
  };

  return (
    <div>
      <h2 className="text-2xl mb-4">Teacher Dashboard</h2>
      <div className="mb-4">
        <h3>Create Course</h3>
        <form onSubmit={handleCreate} className="space-y-2">
          <TextField required label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} fullWidth />
          <TextField label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} fullWidth multiline rows={3} />
          <Button variant="contained" sx={{ mt: 1 }} type="submit">Create</Button>
        </form>
      </div>

      <h3 className="mb-2">My Courses</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {courses.map(c => (
          <div key={c._id} className="border p-3 rounded">
            <h4 className="font-bold">{c.title}</h4>
            <p>{c.description}</p>
            <p>Materials: {c.materials.length}</p>
            <FileUpload onUpload={(file) => handleUpload(file, c._id)} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeacherDashboard;
