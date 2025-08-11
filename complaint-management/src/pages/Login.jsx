// src/pages/Login.js
import React, { useState } from 'react';
import { Container, TextField, Button, Typography, Box, Link } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // TODO: Call backend API to login
    if (email === 'user@example.com' && password === 'password123') {
      // Save email to localStorage
      localStorage.setItem('userEmail', email);
    
      // Navigate to dashboard
      navigate('/dashboard');
    }
    
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 8 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Login
      </Typography>
      <Box display="flex" flexDirection="column" gap={2}>
        <TextField label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} fullWidth />
        <TextField label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} fullWidth />
        <Button variant="contained" onClick={handleLogin}>Login</Button>
        <Typography align="center">
          Don't have an account? <Link href="/register">Sign Up</Link>
        </Typography>
      </Box>
    </Container>
  );
}
