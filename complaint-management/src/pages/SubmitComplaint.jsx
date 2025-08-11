// src/pages/SubmitComplaint.js
import React, { useState } from 'react';
import { Container, Typography, TextField, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function SubmitComplaint() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState('');
  const [purchaseDate, setPurchaseDate] = useState('');
  const [attachment, setAttachment] = useState(null);

  const handleFileChange = e => setAttachment(e.target.files[0]);

  const handleSubmit = () => {
    // TODO: API call to submit complaint with all data
    alert('Complaint submitted successfully!');
    navigate('/dashboard');
  };

  return (
    <Container sx={{ mt: 4, maxWidth: 'sm' }}>
      <Typography variant="h4" gutterBottom>
        Submit New Complaint
      </Typography>
      <Box display="flex" flexDirection="column" gap={2}>
        <TextField label="Complaint Title" value={title} onChange={e => setTitle(e.target.value)} fullWidth />
        <TextField
          label="Description"
          multiline
          minRows={4}
          value={description}
          onChange={e => setDescription(e.target.value)}
          fullWidth
        />
        <TextField label="Address" value={address} onChange={e => setAddress(e.target.value)} fullWidth />
        <TextField
          label="Purchase Date"
          type="date"
          value={purchaseDate}
          onChange={e => setPurchaseDate(e.target.value)}
          InputLabelProps={{ shrink: true }}
          fullWidth
        />
        <Button variant="contained" component="label">
          Upload Attachment
          <input type="file" hidden onChange={handleFileChange} />
        </Button>
        <Button variant="contained" onClick={handleSubmit}>
          Submit Complaint
        </Button>
      </Box>
    </Container>
  );
}
