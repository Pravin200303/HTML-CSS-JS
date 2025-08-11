// src/pages/Dashboard.js
import React from 'react';
import { Container, Typography, Button, List, ListItem, ListItemText, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const mockComplaints = [
  { id: '1', title: 'Defective Product', status: 'In Progress' },
  { id: '2', title: 'Late Delivery', status: 'Resolved' },
];

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <Container sx={{ mt: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">My Complaints</Typography>
        <Button variant="contained" onClick={() => navigate('/submit-complaint')}>Submit New Complaint</Button>
      </Box>

      <List>
        {mockComplaints.map(c => (
          <ListItem 
            key={c.id} 
            button 
            onClick={() => navigate(`/complaint/${c.id}`)}
            sx={{ border: '1px solid #ddd', mb: 1, borderRadius: 1 }}
          >
            <ListItemText
              primary={c.title}
              secondary={`Status: ${c.status}`}
            />
          </ListItem>
        ))}
      </List>
    </Container>
  );
}
