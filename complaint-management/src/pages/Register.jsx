// src/pages/Register.js
import React, { useState } from 'react';
import { Container, TextField, Button, Typography, Box, Link } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {
    // TODO: Register API call
    navigate('/');
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 8 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Register
      </Typography>
      <Box display="flex" flexDirection="column" gap={2}>
        <TextField label="Full Name" value={name} onChange={e => setName(e.target.value)} fullWidth />
        <TextField label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} fullWidth />
        <TextField label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} fullWidth />
        <Button variant="contained" onClick={handleRegister}>Sign Up</Button>
        <Typography align="center">
          Already have an account? <Link href="/">Login</Link>
        </Typography>
      </Box>
    </Container>
  );
}
