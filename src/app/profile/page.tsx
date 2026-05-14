"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Edit2,
  Save,
  Mail,
  Phone,
  MapPin,
  Award,
  BookOpen,
  TrendingUp,
  Calendar,
  Loader2,
} from "lucide-react";
import { toast } from "@/lib/toast-utils";
import { apiBaseUrl, defaultUserId } from "@/lib/auth-service";

interface User {
  _id: string;
  name: string;
  email: string;
  studentId?: string;
  department?: string;
  bio?: string;
  phone?: string;
  role: string;
}

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState<User | null>(null);
  const [formData, setFormData] = useState<Partial<User>>({});

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await fetch(`${apiBaseUrl}/api/users/${defaultUserId}`);
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to load profile");
      }
      setProfile({
        _id: data.user._id,
        name: data.user.fullName,
        email: data.user.email,
        studentId: data.user.studentId,
        department: data.user.department,
        bio: data.user.bio,
        role: data.user.role,
      });
      setFormData({
        name: data.user.fullName,
        email: data.user.email,
        studentId: data.user.studentId,
        department: data.user.department,
        bio: data.user.bio,
        role: data.user.role,
      });
    } catch (error: any) {
      console.error('Error fetching profile:', error);
      toast({
        title: "Error",
        description: error?.message || "Failed to load profile. Please try again.",
        type: "error"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!formData.name || !formData.email) {
      toast({
        title: "Validation Error",
        description: "Name and email are required",
        type: "error"
      });
      return;
    }

    setSaving(true);
    try {
      const response = await fetch(`${apiBaseUrl}/api/users/${defaultUserId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.name,
          bio: formData.bio,
          phone: formData.phone,
          department: formData.department,
          studentId: formData.studentId,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to update profile");
      }
      setProfile({
        _id: data.user._id,
        name: data.user.fullName,
        email: data.user.email,
        studentId: data.user.studentId,
        department: data.user.department,
        bio: data.user.bio,
        role: data.user.role,
      });
      setFormData({
        name: data.user.fullName,
        email: data.user.email,
        studentId: data.user.studentId,
        department: data.user.department,
        bio: data.user.bio,
        role: data.user.role,
      });
      setIsEditing(false);
      toast({
        title: "Success",
        description: "Profile updated successfully!",
        type: "success"
      });
    } catch (error: any) {
      console.error('Error saving profile:', error);
      toast({
        title: "Error",
        description: "Failed to save profile. Please try again.",
        type: "error"
      });
    } finally {
      setSaving(false);
    }
  };

  const stats = [
    { label: "Enrolled Courses", value: "5", icon: BookOpen },
    { label: "GPA", value: "3.8", icon: TrendingUp },
    { label: "Achievements", value: "12", icon: Award },
    { label: "Study Hours", value: "148", icon: Calendar },
  ];

  const enrolledCourses = [
    { code: "CS201", title: "Database Systems", progress: 75 },
    { code: "CS301", title: "AI & Machine Learning", progress: 82 },
    { code: "CS205", title: "Web Development", progress: 65 },
    { code: "MATH301", title: "Advanced Calculus", progress: 78 },
    { code: "CS401", title: "Software Engineering", progress: 88 },
  ];

  const achievements = [
    { icon: "🏆", title: "Dean's List", date: "Sem 1, 2024" },
    { icon: "⭐", title: "Perfect Attendance", date: "CS301" },
    { icon: "🚀", title: "Innovation Award", date: "Hackathon 2024" },
    { icon: "📚", title: "Study Master", date: "50+ hours" },
  ];

  if (loading) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-24 pb-12 flex items-center justify-center">
        <div className="flex items-center gap-3">
          <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
          <p className="text-slate-400">Loading profile...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-24 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header Card */}
        {profile && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur border border-slate-700/50 rounded-2xl p-8"
          >
            <div className="flex flex-col sm:flex-row gap-8 items-start">
              {/* Avatar */}
              <div className="flex-shrink-0">
                <div className="w-32 h-32 rounded-full border-4 border-indigo-500/30 bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-4xl font-bold text-white">
                  {profile.name.charAt(0)}
                </div>
              </div>

              {/* Profile Info */}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    {isEditing ? (
                      <input
                        type="text"
                        value={formData.name || ''}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="text-3xl font-bold bg-slate-700/50 border border-slate-600 rounded px-3 py-1 text-white mb-2"
                      />
                    ) : (
                      <h1 className="text-3xl font-bold text-white mb-2">
                        {profile.name}
                      </h1>
                    )}
                    <p className="text-slate-400">
                      {profile.department || 'Computer Science'} • {profile.studentId || 'STU2024001'}
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      if (isEditing) {
                        handleSave();
                      } else {
                        setIsEditing(true);
                      }
                    }}
                    disabled={saving}
                    className="px-4 py-2 rounded-lg bg-indigo-600/20 border border-indigo-500/50 hover:bg-indigo-600/30 text-indigo-300 flex items-center gap-2 transition-colors disabled:opacity-50"
                  >
                    {saving ? (
                      <>
                        <Loader2 size={18} className="animate-spin" /> Saving...
                      </>
                    ) : isEditing ? (
                      <>
                        <Save size={18} /> Save
                      </>
                    ) : (
                      <>
                        <Edit2 size={18} /> Edit Profile
                      </>
                    )}
                  </button>
                </div>

                {/* Contact Info */}
                <div className="space-y-2 text-slate-300">
                  <div className="flex items-center gap-2">
                    <Mail size={16} />
                    {isEditing ? (
                      <input
                        type="email"
                        value={formData.email || ''}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="bg-slate-700/50 border border-slate-600 rounded px-2 py-1 text-white flex-1"
                      />
                    ) : (
                      <span>{profile.email}</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="mt-6 pt-6 border-t border-slate-700/50">
              <p className="text-slate-400 text-sm mb-2">About</p>
              {isEditing ? (
                <textarea
                  value={formData.bio || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, bio: e.target.value })
                  }
                  className="w-full bg-slate-700/50 border border-slate-600 rounded px-3 py-2 text-white text-sm"
                  rows={3}
                />
              ) : (
                <p className="text-slate-300">{profile.bio || 'No bio yet.'}</p>
              )}
            </div>
          </motion.div>
        )}

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + idx * 0.05 }}
                className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur border border-slate-700/50 rounded-xl p-4"
              >
                <Icon className="text-indigo-400 mb-3" size={24} />
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-slate-400">{stat.label}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Enrolled Courses Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-white mb-6">Enrolled Courses</h2>
          <div className="space-y-4">
            {enrolledCourses.map((course, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + idx * 0.05 }}
                className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur border border-slate-700/50 rounded-xl p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-sm font-semibold text-indigo-400">
                      {course.code}
                    </p>
                    <p className="text-white font-medium">{course.title}</p>
                  </div>
                  <span className="text-lg font-bold text-indigo-300">
                    {course.progress}%
                  </span>
                </div>
                <div className="w-full bg-slate-700/50 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Achievements Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold text-white mb-6">Achievements</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {achievements.map((achievement, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.35 + idx * 0.05 }}
                className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur border border-slate-700/50 rounded-xl p-4 text-center hover:border-indigo-500/30 transition-colors"
              >
                <p className="text-4xl mb-2">{achievement.icon}</p>
                <p className="text-sm font-medium text-white mb-1">
                  {achievement.title}
                </p>
                <p className="text-xs text-slate-400">{achievement.date}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </main>
  );
}
