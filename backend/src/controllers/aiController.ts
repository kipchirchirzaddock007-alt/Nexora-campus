import { Request, Response } from "express";
import AIChatHistory from "../models/AIChatHistory";

// Get all conversations for a user
export const getUserConversations = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;

    const conversations = await AIChatHistory.find({ userId })
      .sort({ updatedAt: -1 })
      .select("_id title createdAt updatedAt");

    res.status(200).json({ success: true, conversations });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get single conversation
export const getConversation = async (req: Request, res: Response) => {
  try {
    const { conversationId } = req.params;

    const conversation = await AIChatHistory.findById(conversationId);
    if (!conversation) {
      return res.status(404).json({ success: false, error: "Conversation not found" });
    }

    res.status(200).json({ success: true, conversation });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Create new conversation
export const createConversation = async (req: Request, res: Response) => {
  try {
    const { userId, title } = req.body;

    if (!userId) {
      return res
        .status(400)
        .json({ success: false, error: "User ID required" });
    }

    const conversation = new AIChatHistory({
      userId,
      title: title || "New Conversation",
      messages: [],
    });

    await conversation.save();
    res.status(201).json({ success: true, conversation });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Add message to conversation
export const addMessage = async (req: Request, res: Response) => {
  try {
    const { conversationId } = req.params;
    const { role, content, type } = req.body;

    if (!role || !content) {
      return res
        .status(400)
        .json({ success: false, error: "Missing required fields" });
    }

    const conversation = await AIChatHistory.findById(conversationId);
    if (!conversation) {
      return res.status(404).json({ success: false, error: "Conversation not found" });
    }

    const message = {
      id: Date.now().toString(),
      role: role as "user" | "assistant",
      content,
      timestamp: new Date(),
      type: type || "text",
    };

    conversation.messages.push(message);
    await conversation.save();

    res.status(200).json({ success: true, message });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get AI response (mock implementation)
export const getAIResponse = async (req: Request, res: Response) => {
  try {
    const { conversationId } = req.params;
    const { userMessage, type } = req.body;

    const conversation = await AIChatHistory.findById(conversationId);
    if (!conversation) {
      return res.status(404).json({ success: false, error: "Conversation not found" });
    }

    // Mock AI responses based on message type
    let aiResponse = "";

    if (type === "summarize") {
      aiResponse = `Here's a summary of your notes:\n\n📌 Key Points:\n• Core concept 1: Explains fundamental principle of the topic\n• Core concept 2: Demonstrates practical application\n• Core concept 3: Shows real-world implications\n\n💡 Main Takeaway: This material covers essential foundations that build upon each other.\n\nWould you like me to explain any specific concept further?`;
    } else if (type === "explain") {
      aiResponse = `Let me break this down for you:\n\n1️⃣ **Foundation**: First, understand the basic principle\n2️⃣ **Application**: Then see how it's used in practice\n3️⃣ **Extension**: Finally, explore advanced uses\n\n🎯 Think of it like building blocks - each layer builds on the previous one.\n\nWhat would you like me to clarify?`;
    } else if (type === "quiz") {
      aiResponse = `📝 Quick Quiz:\n\n**Question 1**: What is the primary purpose of this concept?\na) Purpose A\nb) Purpose B\nc) Purpose C\n\n**Question 2**: How does this relate to the previous topic?\n\nTry answering and I'll provide detailed feedback!`;
    } else if (type === "flashcard") {
      aiResponse = `🎴 Flashcard Created:\n\n**Front**: What are the three main components?\n\n**Back**: \n1. Component A - Definition and importance\n2. Component B - How it interacts with Component A\n3. Component C - Real-world example\n\nLet me know if you want more cards or need clarification!`;
    } else {
      aiResponse = `I'm here to help with your studies! I can:\n✅ Summarize your notes and materials\n✅ Explain complex concepts\n✅ Generate practice quizzes\n✅ Create flashcards\n✅ Help with assignments\n\nWhat would you like help with?`;
    }

    const assistantMessage = {
      id: Date.now().toString(),
      role: "assistant" as const,
      content: aiResponse,
      timestamp: new Date(),
      type: "text" as const,
    };

    conversation.messages.push(assistantMessage);
    await conversation.save();

    res.status(200).json({ success: true, message: assistantMessage });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Delete conversation
export const deleteConversation = async (req: Request, res: Response) => {
  try {
    const { conversationId } = req.params;

    const conversation = await AIChatHistory.findByIdAndDelete(conversationId);
    if (!conversation) {
      return res.status(404).json({ success: false, error: "Conversation not found" });
    }

    res.status(200).json({ success: true, message: "Conversation deleted" });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};
