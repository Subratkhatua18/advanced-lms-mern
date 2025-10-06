import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { register } from '../features/auth/authSlice';
import { useNavigate } from 'react-router-dom';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import MenuItem from '@mui/material/MenuItem';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student' });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await dispatch(register(form)).unwrap();
      if (res?.user?.role === 'admin') navigate('/admin');
      else if (res?.user?.role === 'teacher') navigate('/teacher');
      else navigate('/student');
    } catch (err) {
      alert('Register failed');
    }
  };

  return (
    <Container maxWidth="sm">
      <h2 className="text-xl font-bold mb-4">Register</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <TextField fullWidth required label="Name" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} />
        <TextField fullWidth required label="Email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} />
        <TextField fullWidth required label="Password" type="password" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} />
        <TextField select fullWidth label="Role" value={form.role} onChange={(e) => setForm({...form, role: e.target.value})}>
          <MenuItem value="student">Student</MenuItem>
          <MenuItem value="teacher">Teacher</MenuItem>
        </TextField>
        <Button variant="contained" sx={{ mt: 2 }} type="submit">Register</Button>
      </form>
    </Container>
  );
};

export default Register;
