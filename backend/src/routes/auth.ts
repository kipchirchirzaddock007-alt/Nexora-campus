import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User";

const router = Router();
const jwtSecret = process.env.JWT_SECRET || "nexora-dev-secret-key-change-in-production";

if (!jwtSecret) {
  throw new Error("JWT_SECRET must be set in environment variables.");
}


router.post("/signup", async (req, res) => {
  const { fullName, email, password } = req.body as {
    fullName: string;
    email: string;
    password: string;
  };

  if (!email || !password || !fullName) {
    return res.status(400).json({ error: "Name, email, and password are required." });
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(409).json({ error: "A user with this email already exists." });
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = new User({ email, fullName, passwordHash });
  await user.save();

  const token = jwt.sign({ userId: user.id, email: user.email }, jwtSecret, { expiresIn: "7d" });
  return res.status(201).json({ token, user: { email: user.email, fullName: user.fullName } });
});

router.post("/signin", async (req, res) => {
  const { email, password } = req.body as { email: string; password: string };

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required." });
  }

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ error: "Invalid email or password." });
  }

  const isValidPassword = await bcrypt.compare(password, user.passwordHash);
  if (!isValidPassword) {
    return res.status(401).json({ error: "Invalid email or password." });
  }

  const token = jwt.sign({ userId: user.id, email: user.email }, jwtSecret, { expiresIn: "7d" });
  return res.status(200).json({ token, user: { email: user.email, fullName: user.fullName } });
});

router.post("/forgot-password", async (req, res) => {
  const { email } = req.body as { email: string };

  if (!email) {
    return res.status(400).json({ error: "Email is required." });
  }

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(200).json({ message: "If this email exists, a reset link has been sent." });
  }

  const resetToken = jwt.sign({ userId: user.id, email: user.email }, jwtSecret, { expiresIn: "1h" });
  user.resetToken = resetToken;
  user.resetTokenExpiresAt = new Date(Date.now() + 3600 * 1000);
  await user.save();

  return res.status(200).json({ message: "If this email exists, a reset link has been sent." });
});

export default router;
