import bcrypt from "bcrypt";
import { User } from "../models/User.js"; 
import  Skill  from "../models/Skill.js";
import  SwapRequest  from "../models/SwapRequest.js";
import  Feedback  from "../models/Feedback.js";
import  PlatformMessage  from "../models/PlatformMessage.js";
import { AdminActivity } from "../models/AdminActivity.js";
import TryCatch  from "../utils/TryCatch.js"; 
import  generateToken  from "../middlewares/generateToken.js"; 


export const defaultAdmin = async () => {
  const existingAdmin = await User.findOne({ email: "admin@gmail.com" });
  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash("admin", 10);
    await User.create({
      name: "Admin",
      email: "admin@gmail.com",
      passwordHash: hashedPassword,
      isPublic: false,
    });
    console.log("Default admin user created");
  }
};


export const adminLogin = TryCatch(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user || user.email !== "admin@gmail.com") {
    return res.status(404).json({ message: "Admin not found" });
  }

  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) {
    return res.status(401).json({ message: "Incorrect username or password." });
  }

  generateToken(user, res);
  return res.json({
    user,
    message: "Admin login successful",
  });
});


export const meadmin = TryCatch(async (req, res) => {
  const admin = await User.findById(req.user._id);
  if (!admin || admin.email !== "admin@gmail.com") {
    return res.status(404).json({ message: "Admin not found" });
  }

  res.status(200).json(admin);
});


export const banUser = TryCatch(async (req, res) => {
  const { userId } = req.params;

  const user = await User.findByIdAndUpdate(userId, { isBanned: true });
  if (!user) return res.status(404).json({ message: "User not found" });

  await AdminActivity.create({
    adminId: req.user._id,
    action: "ban-user",
    targetId: userId,
    details: `Banned user ${user.email}`,
  });

  res.json({ message: "User has been banned." });
});

export const unbanUser = TryCatch(async (req, res) => {
    const { userId } = req.params;
    
    const user = await User.findByIdAndUpdate(userId, { isBanned: false });
    if (!user) return res.status(404).json({ message: "User not found" });

    await AdminActivity.create({
      adminId: req.user._id,
      action: "unban-user",
        targetId: userId,
        details: `Unbanned user ${user.email}`,
    });
    res.json({ message: "User has been unbanned." });
});

export const getAllUsers = TryCatch(async (req, res) => {
  const users = await User.find()
  res.json({ users });
});

export const getUserDetails = TryCatch(async (req, res) => {
  const { userId } = req.params;
    const user = await User.findById(userId)
        .populate("offeredSkills", "name")
        .populate("requestedSkills", "name")
        .populate("feedbackReceived");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ user });
});

export const getBannedUsers = TryCatch(async (req, res) => {
    const bannedUsers = await User.find({ isBanned: true });
    res.json({ bannedUsers });
  
});


export const getAllSwaps = TryCatch(async (req, res) => {
  const swaps = await SwapRequest.find()
    .populate("fromUser", "name email")
    .populate("toUser", "name email")
    .populate("offeredSkills", "name")
    .populate("requestedSkills", "name");

  res.json({ swaps });
});

export const getSwapDetails = TryCatch(async (req, res) => {
  const { swapId } = req.params;
  const swap = await SwapRequest.findById(swapId)
    .populate("fromUser", "name email")
    .populate("toUser", "name email")
    .populate("offeredSkills", "name")
    .populate("requestedSkills", "name");
    if (!swap) return res.status(404).json({ message: "Swap not found" });
    res.json({ swap });
});

export const updateSwapStatus = TryCatch(async (req, res) => {
  const { swapId } = req.params;
    const { status } = req.body;
    const validStatuses = ["pending", "accepted", "rejected", "completed"];
    if (!validStatuses.includes(status)) {
        return res.status(400).json({ message: "Invalid status" });
        }
    const swap = await SwapRequest.findByIdAndUpdate(swapId, { status }, { new: true });
    if (!swap) return res.status(404).json({ message: "Swap not found" });
    res.json({ swap });
});

export const rejectSkill = TryCatch(async (req, res) => {
  const { skillId } = req.params;
  const skill = await Skill.findById(skillId);
  if (!skill) return res.status(404).json({ message: "Skill not found" });

  await skill.deleteOne();

  await AdminActivity.create({
    adminId: req.user._id,
    action: "reject-skill",
    targetId: skillId,
    details: `Rejected skill ${skill.name}`,
  });

  res.json({ message: "Skill rejected and removed." });
});


export const sendPlatformMessage = TryCatch(async (req, res) => {
  const { message, type} = req.body;

  const msg = await PlatformMessage.create({
    message,
    type,
    visible: true,
  });

  await AdminActivity.create({
    adminId: req.user._id,
    action: "send-message",
    details: `Sent platform message: ${message}`,
  });

  res.status(201).json({ message: "Platform message sent", data: msg });
});

export const getAllPlatformMessages = TryCatch(async (req, res) => {
  const messages = await PlatformMessage.find({ visible: true });
  res.json({ messages });
});

export const getAllSwapsByStatus = TryCatch(async (req, res) => {
  const { status } = req.query;

  const query = status ? { status } : {};
  const swaps = await SwapRequest.find(query)
    .populate("fromUser", "name email")
    .populate("toUser", "name email")
    .populate("skillOffered skillRequested");

  res.json({ swaps });
});


export const getAdminReports = TryCatch(async (req, res) => {
  const userCount = await User.countDocuments();
  const swapCount = await SwapRequest.countDocuments();
  const feedbackCount = await Feedback.countDocuments();
  const bannedUsers = await User.find({ isBanned: true }).select("name email");

  res.json({
    userCount,
    swapCount,
    feedbackCount,
    bannedUsers,
  });
});


export const logoutAdmin = TryCatch(async (req, res) => {
  res.clearCookie("token");
  res.status(200).json({ message: "Admin logged out successfully" });
});