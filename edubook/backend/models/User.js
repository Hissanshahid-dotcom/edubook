const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['student', 'tutor', 'admin'], default: 'student' },
    // Tutor-specific fields
    subject: { type: String, default: '' },
    bio: { type: String, default: '' },
    hourlyRate: { type: Number, default: 0 },
    rating: { type: Number, default: 5 },
    totalReviews: { type: Number, default: 0 },
    avatar: { type: String, default: '' },
    experience: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
