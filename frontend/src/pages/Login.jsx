import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { login } from '../features/auth/authSlice';
import { useNavigate } from 'react-router-dom';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await dispatch(login(form)).unwrap();
      if (res?.user?.role === 'admin') navigate('/admin');
      else if (res?.user?.role === 'teacher') navigate('/teacher');
      else navigate('/student');
    } catch (err) {
      alert('Login failed');
    }
  };

  return (
    <Container maxWidth="sm">
      <h2 className="text-xl font-bold mb-4">Login</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <TextField fullWidth required label="Email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} />
        <TextField fullWidth required label="Password" type="password" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} />
        <Button variant="contained" sx={{ mt: 2 }} type="submit">Login</Button>
      </form>
    </Container>
  );
};

export default Login;
