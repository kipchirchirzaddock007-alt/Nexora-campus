import { Router } from "express";
import * as conversationController from "../controllers/conversationController";

const router = Router();

// Get user conversations
router.get("/user/:userId", conversationController.getUserConversations);

// Get single conversation
router.get("/:conversationId", conversationController.getConversation);

// Create conversation
router.post("/", conversationController.createConversation);

// Send message
router.post("/:conversationId/messages", conversationController.sendMessage);

export default router;
