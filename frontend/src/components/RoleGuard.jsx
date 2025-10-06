import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import Alert from '@mui/material/Alert';

const RoleGuard = ({ allowedRoles = [], children }) => {
  const { user } = useSelector((state) => state.auth);
  if (!user) return <Navigate to="/login" />;
  if (!allowedRoles.includes(user.role)) return <Alert severity="error">Not authorized</Alert>;
  return children;
};

export default RoleGuard;
