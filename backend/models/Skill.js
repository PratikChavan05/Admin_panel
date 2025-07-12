import mongoose from "mongoose";

const skillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isApproved: { type: Boolean, default: true }, // Controlled by Admin
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Skill", skillSchema);