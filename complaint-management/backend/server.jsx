// server.js
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import complaintRoutes from './routes/complaint.jsx';

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/complaint-management', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => console.error('❌ MongoDB connection error:', err));

app.use('/api/complaints', complaintRoutes);

app.listen(5000, () => {
  console.log('🚀 Backend running on http://localhost:5000');
});
