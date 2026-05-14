import mongoose, { Schema, Document } from "mongoose";

export interface IMessage {
  senderId: string;
  senderName: string;
  text: string;
  timestamp: Date;
}

export interface IConversation extends Document {
  participants: string[];
  participantNames: string[];
  messages: IMessage[];
  productId?: string;
  productTitle?: string;
  lastMessage?: string;
  lastMessageTime?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const conversationSchema = new Schema<IConversation>(
  {
    participants: [String],
    participantNames: [String],
    messages: [
      {
        senderId: String,
        senderName: String,
        text: String,
        timestamp: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    productId: String,
    productTitle: String,
    lastMessage: String,
    lastMessageTime: Date,
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IConversation>("Conversation", conversationSchema);
