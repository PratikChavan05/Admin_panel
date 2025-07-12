import mongoose from "mongoose";


const platformMessageSchema = new mongoose.Schema({
  message: { type: String, required: true },
  type: { type: String, enum: ['info', 'alert', 'update'], default: 'info' },
  visible: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("PlatformMessage", platformMessageSchema);