const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String },
  profilePhoto: { type: String }, // URL or Base64
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  isPublic: { type: Boolean, default: true },
  availability: [{ type: String, enum: ['weekdays', 'weekends', 'evenings'] }],
  skillsOffered: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Skill' }],
  skillsWanted: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Skill' }],
  description: { type: String },
  rating: { type: Number, default: 0 },
  feedbackReceived: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Feedback' }],
  isBanned: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);