import mongoose, { type Document } from "mongoose";

export interface IUser extends Document {
  email: string;
  passwordHash: string;
  fullName: string;
  role: "student" | "lecturer" | "admin";
  studentId?: string;
  department?: string;
  avatar?: string;
  bio?: string;
  phone?: string;
  enrolledCourses: string[];
  resetToken?: string;
  resetTokenExpiresAt?: Date;
  createdAt: Date;
}

const userSchema = new mongoose.Schema<IUser>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    fullName: { type: String, required: true, trim: true },
    role: {
      type: String,
      enum: ["student", "lecturer", "admin"],
      default: "student",
    },
    studentId: { type: String },
    department: { type: String },
    avatar: { type: String },
    bio: { type: String },
    phone: { type: String },
    enrolledCourses: [String],
    resetToken: { type: String },
    resetTokenExpiresAt: { type: Date },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

const User = mongoose.models.User || mongoose.model<IUser>("User", userSchema);
export default User;

