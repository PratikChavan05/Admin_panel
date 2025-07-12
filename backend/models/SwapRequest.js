import mongoose from "mongoose";

const swapRequestSchema = new mongoose.Schema({
  fromUser: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  toUser: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  offeredSkills: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Skill",
      required: true,
    },
  ],
  requestedSkills: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Skill",
      required: true,
    },
  ],
  status: {
    type: String,
    enum: ["pending", "accepted", "rejected", "cancelled"],
    default: "pending",
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

const SwapRequest = mongoose.model("SwapRequest", swapRequestSchema);
export default SwapRequest;