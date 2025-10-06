import React, { useEffect, useState } from 'react';
import API from '../api/axios';
import CourseCard from '../components/CourseCard';
import Grid from '@mui/material/Grid';

const StudentDashboard = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const load = async () => {
      const res = await API.get('/courses');
      setCourses(res.data);
    };
    load();
  }, []);

  const enroll = async (courseId) => {
    await API.post(`/student/enroll/${courseId}`);
    alert('Enrolled!');
  };

  return (
    <div>
      <h2 className="text-2xl mb-4">Student Dashboard</h2>
      <Grid container spacing={2}>
        {courses.map(c => (
          <Grid item xs={12} md={6} key={c._id}>
            <CourseCard course={c} onEnroll={enroll} />
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default StudentDashboard;
