const express = require('express');
const Booking = require('../models/Booking');
const Slot = require('../models/Slot');
const { protect, tutorOnly } = require('../middleware/authMiddleware');

const router = express.Router();

// Create booking (student)
router.post('/', protect, async (req, res) => {
  try {
    const { tutorId, subject, date, timeSlot, duration, totalPrice, notes } = req.body;

    // Mark slot as booked
    await Slot.findOneAndUpdate(
      { tutor: tutorId, date, timeSlot },
      { isBooked: true }
    );

    const booking = await Booking.create({
      student: req.user._id,
      tutor: tutorId,
      subject, date, timeSlot,
      duration: duration || 60,
      totalPrice, notes,
    });

    const populated = await Booking.findById(booking._id)
      .populate('student', 'name email')
      .populate('tutor', 'name email subject hourlyRate');

    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get my bookings (student)
router.get('/my', protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ student: req.user._id })
      .populate('tutor', 'name subject hourlyRate rating')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get tutor bookings (tutor)
router.get('/tutor', protect, tutorOnly, async (req, res) => {
  try {
    const bookings = await Booking.find({ tutor: req.user._id })
      .populate('student', 'name email')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update booking status (tutor)
router.put('/:id/status', protect, tutorOnly, async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('student', 'name email').populate('tutor', 'name subject');
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Cancel booking (student)
router.put('/:id/cancel', protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    // Free up the slot
    await Slot.findOneAndUpdate(
      { tutor: booking.tutor, date: booking.date, timeSlot: booking.timeSlot },
      { isBooked: false }
    );

    booking.status = 'cancelled';
    await booking.save();
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
