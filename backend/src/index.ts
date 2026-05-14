import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import { createServer } from "http";
import { Server } from "socket.io";
import path from "path";
import authRouter from "./routes/auth";
import courseRouter from "./routes/courses";
import assignmentRouter from "./routes/assignments";
import aiRouter from "./routes/ai";
import userRouter from "./routes/users";
import productRouter from "./routes/products";
import conversationRouter from "./routes/conversations";
import bookmarkRouter from "./routes/bookmarks";
import uploadRouter from "./routes/uploads";

dotenv.config();

const app = express();
const server = createServer(app);
const allowedOrigins = process.env.CORS_ORIGINS
  ? process.env.CORS_ORIGINS.split(",").map((origin) => origin.trim()).filter(Boolean)
  : [process.env.FRONTEND_URL || "http://localhost:3000"];

const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  },
});

const port = process.env.PORT || "4000";
const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/nexora-campus";
const maskedMongoUri = mongoUri.replace(/(mongodb(?:\+srv)?:\/\/)(.*@)/, "$1***@");

console.log("MongoDB URI:", maskedMongoUri);
console.log("Allowed CORS origins:", allowedOrigins);

const corsOptions = {
  origin: allowedOrigins,
  credentials: true,
};

app.use(cors(corsOptions));
app.options("*", cors(corsOptions));
app.use(express.json());

// Serve static files from uploads directory using absolute path
app.use("/uploads", express.static(path.resolve(process.cwd(), "uploads")));

// Test endpoint
app.get("/test", (req, res) => {
  res.status(200).json({ message: "Backend is working!" });
});

// Health check endpoint for production monitoring
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || "development"
  });
});

// Mount routes
app.use("/api/auth", authRouter);
app.use("/api/courses", courseRouter);
app.use("/api/assignments", assignmentRouter);
app.use("/api/ai", aiRouter);
app.use("/api/users", userRouter);
app.use("/api/products", productRouter);
app.use("/api/conversations", conversationRouter);
app.use("/api/bookmarks", bookmarkRouter);
app.use("/api/uploads", uploadRouter);

// Socket.IO connection handling
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Join user-specific room for notifications
  socket.on("join-user-room", (userId: string) => {
    socket.join(`user-${userId}`);
    console.log(`User ${userId} joined room user-${userId}`);
  });

  // Handle new message notifications
  socket.on("send-message", (data: { conversationId: string; senderId: string; receiverId: string; message: string }) => {
    // Notify the receiver
    socket.to(`user-${data.receiverId}`).emit("new-message", {
      conversationId: data.conversationId,
      senderId: data.senderId,
      message: data.message,
      timestamp: new Date(),
    });
  });

  // Handle contact notifications
  socket.on("contact-seller", (data: { sellerId: string; buyerId: string; productId: string; productTitle: string }) => {
    // Notify the seller
    socket.to(`user-${data.sellerId}`).emit("new-contact", {
      buyerId: data.buyerId,
      productId: data.productId,
      productTitle: data.productTitle,
      timestamp: new Date(),
    });
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

// Health check route
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});

mongoose
  .connect(mongoUri)
  .then(() => {
    console.log("✓ MongoDB connected successfully");
    server.listen(port, () => {
      console.log(`✓ Backend listening on http://localhost:${port}`);
      console.log(`✓ Socket.IO server ready`);
      console.log(`  API Routes: /api/auth, /api/courses, /api/assignments, /api/ai, /api/users`);
      console.log(`  Marketplace Routes: /api/products, /api/conversations, /api/bookmarks, /api/uploads`);
    });
  })
  .catch((error) => {
    console.error("✗ MongoDB connection failed:", error.message);
    console.log("Starting server anyway for demo purposes...");
    server.listen(port, () => {
      console.log(`✓ Backend listening on http://localhost:${port} (without MongoDB)`);
    });
  });
