const adminActivitySchema = new mongoose.Schema({
  adminId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  action: { type: String, enum: ['ban-user', 'reject-skill', 'send-message'] },
  targetId: { type: mongoose.Schema.Types.ObjectId }, // ID of user or skill
  details: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('AdminActivity', adminActivitySchema);
