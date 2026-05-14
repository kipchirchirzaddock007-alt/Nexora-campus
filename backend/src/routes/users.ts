import { Router } from "express";
import * as userController from "../controllers/userController";

const router = Router();

// Get user profile
router.get("/:userId", userController.getUserProfile);

// Update user profile
router.put("/:userId", userController.updateUserProfile);

// Change password
router.post("/:userId/change-password", userController.changePassword);

// Get user statistics
router.get("/:userId/stats", userController.getUserStats);

// Get student dashboard
router.get("/:userId/dashboard", userController.getStudentDashboard);

export default router;
