// src/pages/ComplaintDetail.js
import React, { useState } from 'react';
import { Container, Typography, Box, TextField, Button, Paper, List, ListItem, ListItemText } from '@mui/material';
import { useParams } from 'react-router-dom';

const mockMessages = [
  { from: 'agent', text: 'Hello John, I am looking into your complaint.' },
  { from: 'user', text: 'Thanks for the update.' },
];

export default function ComplaintDetail() {
  const { id } = useParams();
  const [messages, setMessages] = useState(mockMessages);
  const [newMessage, setNewMessage] = useState('');

  const handleSend = () => {
    if (newMessage.trim()) {
      setMessages([...messages, { from: 'user', text: newMessage }]);
      setNewMessage('');
    }
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Complaint #{id} Details
      </Typography>

      <Paper variant="outlined" sx={{ height: 300, overflowY: 'auto', mb: 2, p: 2 }}>
        <List>
          {messages.map((msg, idx) => (
            <ListItem key={idx} sx={{ justifyContent: msg.from === 'user' ? 'flex-end' : 'flex-start' }}>
              <Box
                bgcolor={msg.from === 'user' ? 'primary.main' : 'grey.300'}
                color={msg.from === 'user' ? 'white' : 'black'}
                px={2}
                py={1}
                borderRadius={2}
                maxWidth="70%"
              >
                <ListItemText primary={msg.text} />
              </Box>
            </ListItem>
          ))}
        </List>
      </Paper>

      <Box display="flex" gap={2}>
        <TextField
          label="Type your message"
          variant="outlined"
          fullWidth
          value={newMessage}
          onChange={e => setNewMessage(e.target.value)}
          onKeyPress={e => e.key === 'Enter' && handleSend()}
        />
        <Button variant="contained" onClick={handleSend}>Send</Button>
      </Box>
    </Container>
  );
}
