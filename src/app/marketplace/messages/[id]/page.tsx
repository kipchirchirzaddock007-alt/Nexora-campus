"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Send, ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { toast } from "@/lib/toast-utils";
import { apiBaseUrl, defaultUserId } from "@/lib/auth-service";

interface Message {
  senderId: string;
  senderName: string;
  text: string;
  timestamp: Date;
}

interface Conversation {
  _id: string;
  participants: string[];
  participantNames: string[];
  messages: Message[];
  productTitle?: string;
  productId?: string;
}

export default function ChatPage() {
  const params = useParams();
  const conversationId = params.id as string;

  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [loading, setLoading] = useState(true);
  const [messageText, setMessageText] = useState("");
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchConversation();
  }, [conversationId]);

  useEffect(() => {
    scrollToBottom();
  }, [conversation]);

  const fetchConversation = async () => {
    try {
      const response = await fetch(`${apiBaseUrl}/api/conversations/${conversationId}`);
      if (!response.ok) throw new Error("Conversation not found");
      const data = await response.json();
      setConversation(data.conversation);
    } catch (error) {
      console.error("Error fetching conversation:", error);
      toast({
        title: "Error",
        description: "Failed to load conversation",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!messageText.trim() || !conversation) return;

    setSending(true);

    try {
      const response = await fetch(`${apiBaseUrl}/api/conversations/${conversationId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderId: defaultUserId,
          senderName: "Test User",
          text: messageText,
        }),
      });

      if (!response.ok) throw new Error("Failed to send message");

      setMessageText("");
      await fetchConversation();
    } catch (error) {
      console.error("Error sending message:", error);
      toast({
        title: "Error",
        description: "Failed to send message",
        type: "error",
      });
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-24 pb-12 flex items-center justify-center">
        <div className="flex items-center gap-3">
          <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
          <p className="text-slate-400">Loading conversation...</p>
        </div>
      </main>
    );
  }

  if (!conversation) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-24 pb-12">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <p className="text-slate-400 text-lg">Conversation not found</p>
        </div>
      </main>
    );
  }

  const otherParticipant = conversation.participantNames.find((name) => name !== "Test User") || "User";

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-24 pb-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 h-screen flex flex-col">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur border border-slate-700/50 rounded-xl p-4 mb-6 flex items-center gap-4"
        >
          <Link href="/marketplace" className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors">
            <ArrowLeft size={20} className="text-slate-400" />
          </Link>
          <div>
            <h2 className="text-white font-bold">{otherParticipant}</h2>
            {conversation.productTitle && <p className="text-sm text-slate-400">{conversation.productTitle}</p>}
          </div>
        </motion.div>

        {/* Messages */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex-1 overflow-y-auto mb-4 space-y-4 bg-gradient-to-br from-slate-800/30 to-slate-900/30 rounded-xl p-6"
        >
          {conversation.messages.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <p className="text-slate-400 text-center">
                No messages yet. Start a conversation!
              </p>
            </div>
          ) : (
            conversation.messages.map((message, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className={`flex ${message.senderId === defaultUserId ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    message.senderId === defaultUserId
                      ? "bg-indigo-600 text-white rounded-br-none"
                      : "bg-slate-700/50 text-slate-300 rounded-bl-none"
                  }`}
                >
                  {message.senderId !== defaultUserId && (
                    <p className="text-xs text-slate-400 mb-1">{message.senderName}</p>
                  )}
                  <p>{message.text}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {new Date(message.timestamp).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </motion.div>
            ))
          )}
          <div ref={messagesEndRef} />
        </motion.div>

        {/* Input */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSendMessage}
          className="flex gap-3"
        >
          <input
            type="text"
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 bg-slate-800/50 border border-slate-700/50 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 transition-colors"
            disabled={sending}
          />
          <button
            type="submit"
            disabled={sending || !messageText.trim()}
            className="px-4 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-lg font-semibold flex items-center gap-2 transition-colors"
          >
            {sending ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
          </button>
        </motion.form>
      </div>
    </main>
  );
}
