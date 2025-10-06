import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

const CourseCard = ({ course, onEnroll }) => {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6">{course.title}</Typography>
        <Typography variant="body2">{course.description}</Typography>
        <Typography variant="caption">Instructor: {course.teacher?.name}</Typography>
        {onEnroll && (
          <Button variant="contained" size="small" onClick={() => onEnroll(course._id)} sx={{ mt: 2 }}>
            Enroll
          </Button>
        )}
      </CardContent>
    </Card>
  );
};

export default CourseCard;
