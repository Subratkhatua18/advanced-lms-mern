import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../features/auth/authSlice';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          <Link to="/courses" style={{ color: 'inherit', textDecoration: 'none' }}>Advanced LMS</Link>
        </Typography>
        <Box>
          {user && user.role === 'admin' && <Button color="inherit" component={Link} to="/admin">Admin</Button>}
          {user && user.role === 'teacher' && <Button color="inherit" component={Link} to="/teacher">Teacher</Button>}
          {user && user.role === 'student' && <Button color="inherit" component={Link} to="/student">Student</Button>}
          {!user ? (
            <>
              <Button color="inherit" component={Link} to="/login">Login</Button>
              <Button color="inherit" component={Link} to="/register">Register</Button>
            </>
          ) : (
            <>
              <Typography component="span" sx={{ mx: 2 }}>{user.name}</Typography>
              <Button color="inherit" onClick={() => dispatch(logout())}>Logout</Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
