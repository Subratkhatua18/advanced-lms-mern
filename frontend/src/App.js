import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import StudentDashboard from './pages/StudentDashboard';
import CoursePage from './pages/CoursePage';
import AssignmentUpload from './pages/AssignmentUpload';
import QuizAttempt from './pages/QuizAttempt';
import Progress from './pages/Progress';
import ProtectedRoute from './components/ProtectedRoute';
import RoleGuard from './components/RoleGuard';
import { useDispatch } from 'react-redux';
import { fetchMe } from './features/auth/authSlice';

function App() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchMe());
  }, [dispatch]);

  return (
    <BrowserRouter>
      <Navbar />
      <div className="container mx-auto p-4">
        <Routes>
          <Route path="/" element={<Navigate to="/courses" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/admin/*"
            element={
              <ProtectedRoute>
                <RoleGuard allowedRoles={['admin']}>
                  <AdminDashboard />
                </RoleGuard>
              </ProtectedRoute>
            }
          />

          <Route
            path="/teacher/*"
            element={
              <ProtectedRoute>
                <RoleGuard allowedRoles={['teacher']}>
                  <TeacherDashboard />
                </RoleGuard>
              </ProtectedRoute>
            }
          />

          <Route
            path="/student/*"
            element={
              <ProtectedRoute>
                <RoleGuard allowedRoles={['student']}>
                  <StudentDashboard />
                </RoleGuard>
              </ProtectedRoute>
            }
          />

          <Route path="/courses" element={<CoursePage />} />
          <Route path="/assignment/upload" element={<AssignmentUpload />} />
          <Route path="/quiz/:id" element={<QuizAttempt />} />
          <Route path="/progress" element={<Progress />} />

          <Route path="*" element={<div>Page not found</div>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
