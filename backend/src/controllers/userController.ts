import { Request, Response } from "express";
import mongoose from "mongoose";
import User from "../models/User";
import bcryptjs from "bcryptjs";

const sampleUser = {
  _id: "sample-user",
  email: "test@campus.edu",
  fullName: "Test User",
  role: "student",
  studentId: "STU2024001",
  department: "Computer Science",
  bio: "Passionate about AI and web development. Always learning and building projects.",
  phone: "555-0123",
  enrolledCourses: ["CS201", "CS301"],
};

// Get user profile
export const getUserProfile = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;

    const user = mongoose.isValidObjectId(userId)
      ? await User.findById(userId).select("-passwordHash -resetToken")
      : null;
    if (!user) {
      if (userId === "sample-user") {
        return res.status(200).json({ success: true, user: sampleUser });
      }
      return res.status(404).json({ success: false, error: "User not found" });
    }

    res.status(200).json({ success: true, user });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Update user profile
export const updateUserProfile = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    const { fullName, bio, phone, avatar, department, studentId } = req.body;

    const user = mongoose.isValidObjectId(userId)
      ? await User.findByIdAndUpdate(
          userId,
          {
            fullName: fullName || undefined,
            bio: bio || undefined,
            phone: phone || undefined,
            avatar: avatar || undefined,
            department: department || undefined,
            studentId: studentId || undefined,
          },
          { new: true }
        ).select("-passwordHash -resetToken")
      : null;

    if (!user) {
      if (userId === "sample-user") {
        const updatedSampleUser = {
          ...sampleUser,
          fullName: fullName || sampleUser.fullName,
          bio: bio || sampleUser.bio,
          phone: phone || sampleUser.phone,
          department: department || sampleUser.department,
          studentId: studentId || sampleUser.studentId,
        };
        return res.status(200).json({ success: true, user: updatedSampleUser });
      }
      return res.status(404).json({ success: false, error: "User not found" });
    }

    res.status(200).json({ success: true, user });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Change password
export const changePassword = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res
        .status(400)
        .json({ success: false, error: "Missing required fields" });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, error: "User not found" });
    }

    const isPasswordValid = await bcryptjs.compare(currentPassword, user.passwordHash);
    if (!isPasswordValid) {
      return res
        .status(401)
        .json({ success: false, error: "Current password is incorrect" });
    }

    const hashedPassword = await bcryptjs.hash(newPassword, 12);
    user.passwordHash = hashedPassword;
    await user.save();

    res.status(200).json({ success: true, message: "Password changed successfully" });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get user statistics
export const getUserStats = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, error: "User not found" });
    }

    const stats = {
      enrolledCoursesCount: user.enrolledCourses.length,
      completedAssignments: 0, // This would be calculated from Assignment collection
      averageGrade: 0, // This would be calculated from grades
      studyHours: 18, // Mock data
      lastActive: new Date(),
    };

    res.status(200).json({ success: true, stats });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get student dashboard data
export const getStudentDashboard = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId).select("-passwordHash -resetToken");
    if (!user) {
      return res.status(404).json({ success: false, error: "User not found" });
    }

    const dashboardData = {
      user: {
        name: user.fullName,
        email: user.email,
        role: user.role,
      },
      stats: {
        enrolledCourses: user.enrolledCourses.length,
        pendingAssignments: 7,
        aiInsights: 94,
        studyHours: 18,
      },
      upcomingDeadlines: [
        {
          id: "1",
          title: "Database Systems Report",
          dueDate: new Date(),
          courseId: "1",
        },
        {
          id: "2",
          title: "Group Project Brief",
          dueDate: new Date(Date.now() + 86400000),
          courseId: "2",
        },
        {
          id: "3",
          title: "AI Ethics Quiz",
          dueDate: new Date(Date.now() + 5 * 86400000),
          courseId: "3",
        },
      ],
    };

    res.status(200).json({ success: true, dashboardData });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};
