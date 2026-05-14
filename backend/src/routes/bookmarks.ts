import { Router } from "express";
import * as bookmarkController from "../controllers/bookmarkController";

const router = Router();

// Get user bookmarks
router.get("/user/:userId", bookmarkController.getUserBookmarks);

// Check if bookmarked
router.get("/check", bookmarkController.isBookmarked);

// Add bookmark
router.post("/", bookmarkController.addBookmark);

// Remove bookmark
router.delete("/:bookmarkId", bookmarkController.removeBookmark);

export default router;
