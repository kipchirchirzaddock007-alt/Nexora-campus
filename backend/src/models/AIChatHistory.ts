import mongoose, { Schema, Document } from "mongoose";

export interface IAIChatHistory extends Document {
  userId: string;
  title: string;
  messages: Array<{
    id: string;
    role: "user" | "assistant";
    content: string;
    timestamp: Date;
    type?: "text" | "file" | "suggestion";
  }>;
  context?: {
    courseId?: string;
    assignmentId?: string;
    materialType?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const aiChatHistorySchema = new Schema<IAIChatHistory>(
  {
    userId: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
      default: "New Conversation",
    },
    messages: [
      {
        id: String,
        role: {
          type: String,
          enum: ["user", "assistant"],
          required: true,
        },
        content: {
          type: String,
          required: true,
        },
        timestamp: {
          type: Date,
          default: Date.now,
        },
        type: {
          type: String,
          enum: ["text", "file", "suggestion"],
          default: "text",
        },
      },
    ],
    context: {
      courseId: String,
      assignmentId: String,
      materialType: String,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IAIChatHistory>(
  "AIChatHistory",
  aiChatHistorySchema
);
