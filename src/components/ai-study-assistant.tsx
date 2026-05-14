"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Upload, MoreVertical, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface Conversation {
  id: string;
  title: string;
  updatedAt: Date;
}

export function AIStudyAssistant() {
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: "1",
      title: "Database Systems Help",
      updatedAt: new Date(Date.now() - 3600000),
    },
    {
      id: "2",
      title: "AI Ethics Discussion",
      updatedAt: new Date(Date.now() - 7200000),
    },
  ]);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Hello! I'm Nexa, your AI study assistant. I can help you summarize notes, explain concepts, generate quizzes, create flashcards, and assist with assignments. What would you like to work on today?",
      timestamp: new Date(),
    },
  ]);

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedConversation, setSelectedConversation] = useState("1");
  const [showSidebar, setShowSidebar] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedPrompts = [
    { icon: "📋", label: "Summarize notes", type: "summarize" },
    { icon: "💡", label: "Explain concept", type: "explain" },
    { icon: "❓", label: "Generate quiz", type: "quiz" },
    { icon: "🎴", label: "Create flashcards", type: "flashcard" },
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (promptType?: string) => {
    const messageContent = promptType ? `${suggestedPrompts.find(p => p.type === promptType)?.label}` : input;
    
    if (!messageContent.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: messageContent,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      let aiResponse = "";

      if (promptType === "summarize" || messageContent.includes("summarize")) {
        aiResponse = `Here's a summary of your notes:\n\n📌 Key Points:\n• Core concept 1: Explains fundamental principles\n• Core concept 2: Demonstrates practical application\n• Core concept 3: Shows real-world implications\n\n💡 Main Takeaway: This material covers essential foundations that build upon each other.\n\nWould you like me to explain any concept further?`;
      } else if (promptType === "explain" || messageContent.includes("explain")) {
        aiResponse = `Let me break this down for you:\n\n1️⃣ **Foundation**: First, understand the basic principle\n2️⃣ **Application**: Then see how it's used in practice\n3️⃣ **Extension**: Finally, explore advanced uses\n\n🎯 Think of it like building blocks - each layer builds on the previous one.\n\nWhat would you like me to clarify?`;
      } else if (promptType === "quiz" || messageContent.includes("quiz")) {
        aiResponse = `📝 Quick Quiz:\n\n**Question 1**: What is the primary purpose of this concept?\na) Purpose A\nb) Purpose B\nc) Purpose C\n\n**Question 2**: How does this relate to the previous topic?\n\nTry answering and I'll provide detailed feedback!`;
      } else if (promptType === "flashcard" || messageContent.includes("flashcard")) {
        aiResponse = `🎴 Flashcard Created:\n\n**Front**: What are the three main components?\n\n**Back**: \n1. Component A - Definition and importance\n2. Component B - How it interacts with Component A  \n3. Component C - Real-world example\n\nLet me know if you want more cards or need clarification!`;
      } else {
        aiResponse = `I'm here to help! I can assist with various academic tasks. Try one of the suggested prompts above or describe what you need help with.`;
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: aiResponse,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="h-screen flex bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Sidebar */}
      <AnimatePresence>
        {showSidebar && (
          <motion.div
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            className="w-64 bg-slate-900/80 backdrop-blur border-r border-slate-700/50 flex flex-col"
          >
            <div className="p-4 border-b border-slate-700/50">
              <button className="w-full flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600/20 border border-indigo-500/30 hover:bg-indigo-600/30 transition-colors">
                <Plus size={18} />
                <span>New Chat</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {conversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => setSelectedConversation(conv.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors truncate text-sm ${
                    selectedConversation === conv.id
                      ? "bg-indigo-600/30 border border-indigo-500/30 text-indigo-100"
                      : "hover:bg-slate-800/50 text-slate-300"
                  }`}
                >
                  {conv.title}
                </button>
              ))}
            </div>

            <div className="p-4 border-t border-slate-700/50 text-xs text-slate-400">
              Nexa © 2026
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b border-slate-700/50 px-6 py-4 flex items-center justify-between bg-slate-900/40 backdrop-blur">
          <div>
            <h1 className="text-xl font-bold text-white">Nexa Study Assistant</h1>
            <p className="text-sm text-slate-400">Your AI-powered learning companion</p>
          </div>
          <button
            onClick={() => setShowSidebar(!showSidebar)}
            className="p-2 hover:bg-slate-800/50 rounded-lg transition-colors"
          >
            <MoreVertical size={20} className="text-slate-400" />
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
          <AnimatePresence>
            {messages.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="h-full flex flex-col items-center justify-center text-center"
              >
                <div className="text-6xl mb-4">✨</div>
                <h2 className="text-2xl font-bold text-white mb-2">Welcome to Nexa</h2>
                <p className="text-slate-400 mb-8">
                  Your intelligent study partner. Start by selecting a task below.
                </p>
              </motion.div>
            ) : (
              messages.map((msg, idx) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                      msg.role === "user"
                        ? "bg-indigo-600/80 text-white rounded-br-none"
                        : "bg-slate-800/50 backdrop-blur border border-slate-700/50 text-slate-100 rounded-bl-none"
                    }`}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                      {msg.content}
                    </p>
                  </div>
                </motion.div>
              ))
            )}

            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 px-4 py-3 rounded-2xl rounded-bl-none">
                  <div className="flex gap-2">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        animate={{ scale: [1, 1.3, 1] }}
                        transition={{
                          duration: 0.6,
                          delay: i * 0.1,
                          repeat: Infinity,
                        }}
                        className="w-2 h-2 rounded-full bg-indigo-400"
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Prompts */}
        {messages.length === 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-6 pb-4"
          >
            <p className="text-sm text-slate-400 mb-3">Quick Actions:</p>
            <div className="grid grid-cols-2 gap-2">
              {suggestedPrompts.map((prompt) => (
                <button
                  key={prompt.type}
                  onClick={() => handleSendMessage(prompt.type)}
                  className="px-3 py-2 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800 hover:border-indigo-500/50 transition-all text-sm text-slate-300 flex items-center gap-2 group"
                >
                  <span className="text-base">{prompt.icon}</span>
                  <span className="group-hover:text-indigo-300">{prompt.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Input Area */}
        <div className="border-t border-slate-700/50 bg-slate-900/40 backdrop-blur px-6 py-4">
          <div className="flex gap-3">
            <button className="p-2 rounded-lg hover:bg-slate-800/50 transition-colors text-slate-400 hover:text-slate-300">
              <Upload size={20} />
            </button>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              placeholder="Ask me anything about your studies..."
              className="flex-1 bg-slate-800/50 border border-slate-700/50 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 transition-colors"
            />

            <button
              onClick={() => handleSendMessage()}
              disabled={isLoading || !input.trim()}
              className="p-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 transition-colors text-white"
            >
              <Send size={20} />
            </button>
          </div>

          <p className="text-xs text-slate-500 mt-2 text-center">
            Nexa can make mistakes. Always verify important information.
          </p>
        </div>
      </div>
    </div>
  );
}
