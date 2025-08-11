// src/pages/AdminDashboard.js
import React from 'react';
import { Container, Typography, List, ListItem, ListItemText, Button, Box } from '@mui/material';

const mockComplaints = [
  { id: '1', title: 'Defective Product', status: 'In Progress', assignedAgent: 'Sarah' },
  { id: '2', title: 'Late Delivery', status: 'Pending Assignment', assignedAgent: null },
];

export default function AdminDashboard() {
  const handleAssign = (id) => {
    alert(`Assign complaint ${id} to agent`);
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" mb={3}>Admin Dashboard</Typography>
      <List>
        {mockComplaints.map(c => (
          <ListItem key={c.id} sx={{ border: '1px solid #ddd', mb: 1, borderRadius: 1 }}>
            <ListItemText
              primary={c.title}
              secondary={`Status: ${c.status} | Assigned Agent: ${c.assignedAgent || 'None'}`}
            />
            {!c.assignedAgent && (
              <Button variant="contained" onClick={() => handleAssign(c.id)}>Assign</Button>
            )}
          </ListItem>
        ))}
      </List>
    </Container>
  );
}
