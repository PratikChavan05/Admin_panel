import express from "express";
import {
  defaultAdmin,
  adminLogin,
  meadmin,
  banUser,
  unbanUser,
  getAllUsers,
  getUserDetails,
  getBannedUsers,
  getAllSwaps,
  getSwapDetails,
  updateSwapStatus,
  rejectSkill,
  sendPlatformMessage,
  getAllSwapsByStatus,
  getAdminReports,
  getAllPlatformMessages,
  logoutAdmin
} from "../controllers/adminControllers.js";
import { isAuth } from "../middlewares/isAuth.js";

const router = express.Router();


router.post("/admin-login", adminLogin);
router.get("/meadmin", isAuth, meadmin);
router.put("/ban-user/:userId", isAuth, banUser);
router.put("/unban-user/:userId", isAuth, unbanUser);
router.get("/users", isAuth, getAllUsers);
router.get("/users/:userId", isAuth, getUserDetails);
router.get("/banned-users", isAuth, getBannedUsers);
router.get("/swaps", isAuth, getAllSwaps); 
router.get("/swaps/:swapId", isAuth, getSwapDetails); 
router.put("/swaps/:swapId/status", isAuth, updateSwapStatus); 
router.get("/swaps-by-status", isAuth, getAllSwapsByStatus); 
router.delete("/reject-skill/:skillId", isAuth, rejectSkill);
router.post("/send-message", isAuth, sendPlatformMessage);
router.get("/get-messages", isAuth, getAllPlatformMessages);
router.get("/reports", isAuth, getAdminReports);
router.post("/logoutAdmin", isAuth, logoutAdmin);


export default router;
