import React, { useEffect, useState } from 'react';
import API from '../api/axios';

const Progress = () => {
  const [data, setData] = useState(null);
  useEffect(() => {
    const load = async () => {
      const res = await API.get('/student/progress');
      setData(res.data);
    };
    load();
  }, []);

  if (!data) return <div>Loading...</div>;
  return (
    <div>
      <h2 className="text-2xl mb-4">My Progress</h2>
      <p>Enrolled courses: {data.enrolledCourses.length}</p>
      <p>Assignments submitted: {data.assignments.length}</p>
      <div>
        <h3 className="mt-4">Quiz Results</h3>
        {data.quizResults.length ? data.quizResults.map((q, i) => <div key={i}>Quiz {q.quizId}: {q.score}</div>) : <div>No quiz results</div>}
      </div>
    </div>
  );
};

export default Progress;
