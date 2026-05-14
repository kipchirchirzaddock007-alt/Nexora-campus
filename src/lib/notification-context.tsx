"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import { apiBaseUrl, defaultUserId } from "@/lib/auth-service";

interface Notification {
  id: string;
  type: "contact" | "message";
  title: string;
  message: string;
  timestamp: Date;
  read?: boolean;
  data?: any;
}

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  markAsRead: (id: string) => void;
  clearAll: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    // Initialize Socket.IO connection
    const socketConnection = io(apiBaseUrl, {
      transports: ["websocket", "polling"],
    });

    socketConnection.on("connect", () => {
      console.log("Connected to notification server");
      // Join user room
      socketConnection.emit("join-user-room", defaultUserId);
    });

    // Listen for new contact notifications
    socketConnection.on("new-contact", (data: any) => {
      const notification: Notification = {
        id: `contact-${Date.now()}`,
        type: "contact",
        title: "New Contact Request",
        message: `Someone is interested in your "${data.productTitle}" listing`,
        timestamp: new Date(data.timestamp),
        data,
      };

      setNotifications(prev => [notification, ...prev]);
    });

    // Listen for new messages
    socketConnection.on("new-message", (data: any) => {
      const notification: Notification = {
        id: `message-${Date.now()}`,
        type: "message",
        title: "New Message",
        message: `You have a new message in your conversation`,
        timestamp: new Date(data.timestamp),
        data,
      };

      setNotifications(prev => [notification, ...prev]);
    });

    setSocket(socketConnection);

    return () => {
      socketConnection.disconnect();
    };
  }, []);

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        markAsRead,
        clearAll,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error("useNotifications must be used within a NotificationProvider");
  }
  return context;
}