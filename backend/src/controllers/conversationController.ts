import { Request, Response } from "express";
import Conversation from "../models/Conversation";

// Get conversations for a user
export const getUserConversations = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;

    const conversations = await Conversation.find({ participants: userId }).sort({ lastMessageTime: -1 });

    res.status(200).json({ success: true, conversations });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get single conversation
export const getConversation = async (req: Request, res: Response) => {
  try {
    const { conversationId } = req.params;

    const conversation = await Conversation.findById(conversationId);

    if (!conversation) {
      return res.status(404).json({ success: false, error: "Conversation not found" });
    }

    res.status(200).json({ success: true, conversation });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Create or get conversation between two users
export const createConversation = async (req: Request, res: Response) => {
  try {
    const { userId1, userId1Name, userId2, userId2Name, productId, productTitle } = req.body;

    if (!userId1 || !userId2) {
      return res.status(400).json({ success: false, error: "Both user IDs required" });
    }

    // Check if conversation exists
    let conversation = await Conversation.findOne({
      participants: { $all: [userId1, userId2] },
    });

    if (conversation) {
      return res.status(200).json({ success: true, conversation });
    }

    // Create new conversation
    const newConversation = new Conversation({
      participants: [userId1, userId2],
      participantNames: [userId1Name, userId2Name],
      messages: [],
      productId,
      productTitle,
    });

    await newConversation.save();

    res.status(201).json({ success: true, conversation: newConversation });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Send message
export const sendMessage = async (req: Request, res: Response) => {
  try {
    const { conversationId } = req.params;
    const { senderId, senderName, text } = req.body;

    if (!senderId || !text) {
      return res.status(400).json({ success: false, error: "Missing required fields" });
    }

    const conversation = await Conversation.findById(conversationId);

    if (!conversation) {
      return res.status(404).json({ success: false, error: "Conversation not found" });
    }

    conversation.messages.push({
      senderId,
      senderName,
      text,
      timestamp: new Date(),
    });

    conversation.lastMessage = text;
    conversation.lastMessageTime = new Date();

    await conversation.save();

    res.status(200).json({ success: true, message: conversation.messages[conversation.messages.length - 1] });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};
