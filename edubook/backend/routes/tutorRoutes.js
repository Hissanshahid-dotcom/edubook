const express = require('express');
const User = require('../models/User');
const Slot = require('../models/Slot');
const { protect, tutorOnly } = require('../middleware/authMiddleware');

const router = express.Router();

// Get all tutors
router.get('/', async (req, res) => {
  try {
    const tutors = await User.find({ role: 'tutor' }).select('-password');
    res.json(tutors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single tutor
router.get('/:id', async (req, res) => {
  try {
    const tutor = await User.findById(req.params.id).select('-password');
    if (!tutor) return res.status(404).json({ message: 'Tutor not found' });
    res.json(tutor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get tutor available slots
router.get('/:id/slots', async (req, res) => {
  try {
    const slots = await Slot.find({
      tutor: req.params.id,
      isBooked: false,
      date: { $gte: new Date().toISOString().split('T')[0] },
    });
    res.json(slots);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add available slots (tutor only)
router.post('/slots', protect, tutorOnly, async (req, res) => {
  try {
    const { date, timeSlots } = req.body;
    const created = [];
    for (let timeSlot of timeSlots) {
      const exists = await Slot.findOne({ tutor: req.user._id, date, timeSlot });
      if (!exists) {
        const slot = await Slot.create({ tutor: req.user._id, date, timeSlot });
        created.push(slot);
      }
    }
    res.status(201).json(created);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
