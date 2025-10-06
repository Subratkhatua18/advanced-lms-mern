import React, { useEffect, useState } from 'react';
import API from '../api/axios';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';

const CoursePage = () => {
  const [courses, setCourses] = useState([]);
  useEffect(() => {
    const load = async () => {
      const res = await API.get('/courses');
      setCourses(res.data);
    };
    load();
  }, []);
  return (
    <div>
      <h2 className="text-2xl mb-4">All Courses</h2>
      <Grid container spacing={2}>
        {courses.map(c => (
          <Grid item xs={12} md={6} key={c._id}>
            <Paper sx={{p:2}}>
              <h3 className="font-bold">{c.title}</h3>
              <p>{c.description}</p>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default CoursePage;
