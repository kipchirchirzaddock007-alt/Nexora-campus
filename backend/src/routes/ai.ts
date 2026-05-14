import { Router } from "express";
import * as aiController from "../controllers/aiController";

const router = Router();

// Get all conversations for a user
router.get("/conversations/:userId", aiController.getUserConversations);

// Get single conversation
router.get("/conversation/:conversationId", aiController.getConversation);

// Create new conversation
router.post("/conversations", aiController.createConversation);

// Add message to conversation
router.post("/conversation/:conversationId/message", aiController.addMessage);

// Get AI response
router.post("/conversation/:conversationId/response", aiController.getAIResponse);

// Delete conversation
router.delete("/conversation/:conversationId", aiController.deleteConversation);

export default router;
