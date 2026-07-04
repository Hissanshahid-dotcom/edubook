const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: 'Please fill all fields' });

    const userExists = await User.findOne({ email });
    if (userExists)
      return res.status(400).json({ message: 'User already exists' });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name, email,
      password: hashedPassword,
      role: role || 'student',
    });

    res.status(201).json({
      _id: user._id, name: user.name,
      email: user.email, role: user.role,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    res.json({
      _id: user._id, name: user.name,
      email: user.email, role: user.role,
      subject: user.subject, bio: user.bio,
      hourlyRate: user.hourlyRate, rating: user.rating,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Seed demo tutors (call once to populate DB)
router.post('/seed', async (req, res) => {
  try {
    const tutors = [
      { name: 'Ahmed Khan', email: 'ahmed@edubook.com', password: 'password123', role: 'tutor', subject: 'Mathematics', bio: '5 years experience teaching A-Level Math. Specializes in calculus and algebra.', hourlyRate: 1500, rating: 4.8, experience: '5 years' },
      { name: 'Sara Malik', email: 'sara@edubook.com', password: 'password123', role: 'tutor', subject: 'Physics', bio: 'PhD in Physics. Makes complex topics simple and fun for students.', hourlyRate: 2000, rating: 4.9, experience: '7 years' },
      { name: 'Usman Ali', email: 'usman@edubook.com', password: 'password123', role: 'tutor', subject: 'English', bio: 'IELTS and Cambridge certified. Specializes in essay writing and grammar.', hourlyRate: 1200, rating: 4.7, experience: '3 years' },
      { name: 'Fatima Rizvi', email: 'fatima@edubook.com', password: 'password123', role: 'tutor', subject: 'Chemistry', bio: 'MBBS student. Expert in O and A level Chemistry with 95%+ student pass rate.', hourlyRate: 1800, rating: 4.9, experience: '4 years' },
      { name: 'Bilal Sheikh', email: 'bilal@edubook.com', password: 'password123', role: 'tutor', subject: 'Computer Science', bio: 'Full-stack developer teaching programming, web dev, and data structures.', hourlyRate: 2500, rating: 5.0, experience: '6 years' },
    ];

    for (let t of tutors) {
      const exists = await User.findOne({ email: t.email });
      if (!exists) {
        const salt = await bcrypt.genSalt(10);
        t.password = await bcrypt.hash(t.password, salt);
        await User.create(t);
      }
    }

    res.json({ message: 'Demo tutors seeded successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
