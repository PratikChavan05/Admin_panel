import mongoose from "mongoose";


const adminActivitySchema = new mongoose.Schema({
  adminId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  action: { type: String, enum: ['ban-user', 'reject-swap', 'send-message'] },
  targetId: { type: mongoose.Schema.Types.ObjectId }, // ID of user or skill
  details: { type: String },
  createdAt: { type: Date, default: Date.now }
});

export const AdminActivity = mongoose.model("AdminActivity", adminActivitySchema);  