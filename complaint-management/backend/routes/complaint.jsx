import express from 'express';
import Complaint from '../models/Complaint.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const complaint = new Complaint(req.body);
    await complaint.save();
    res.status(201).json(complaint);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
