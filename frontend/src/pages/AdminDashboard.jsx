import React, { useEffect, useState } from 'react';
import API from '../api/axios';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const u = await API.get('/admin/users');
        setUsers(u.data);
        const a = await API.get('/admin/analytics');
        setAnalytics(a.data);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    await API.delete(`/admin/user/${id}`);
    setUsers(users.filter(u => u._id !== id));
  };

  return (
    <div>
      <h2 className="text-2xl mb-4">Admin Dashboard</h2>
      {analytics && (
        <div className="mb-4">
          <p>Total Users: {analytics.totalUsers}</p>
          <p>Total Courses: {analytics.totalCourses}</p>
          <p>Students: {analytics.students}</p>
          <p>Teachers: {analytics.teachers}</p>
        </div>
      )}
      <h3 className="text-xl">Users</h3>
      <Grid container spacing={2}>
        {users.map(u => (
          <Grid item xs={12} md={6} key={u._id}>
            <Paper sx={{ p:2 }}>
              <p>{u.name} ({u.role})</p>
              <p>{u.email}</p>
              <Button variant="contained" color="error" onClick={() => handleDelete(u._id)}>Delete</Button>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default AdminDashboard;
