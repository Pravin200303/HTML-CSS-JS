
import mongoose from 'mongoose';

const complaintSchema = new mongoose.Schema({
  userId: String,
  title: String,
  description: String,
  status: { type: String, default: 'Open' },
  createdAt: { type: Date, default: Date.now },
});

const Complaint = mongoose.model('Complaint', complaintSchema);
export default Complaint;
