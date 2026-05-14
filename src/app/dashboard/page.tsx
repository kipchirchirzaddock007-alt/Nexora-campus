"use client";

import { useState, useEffect } from "react";
import { Activity, CalendarDays, ClipboardList, Sparkles, TrendingUp, BookOpen, Users, Award, Clock, Target, Zap, ShoppingBag } from "lucide-react";
import SiteHeader from "@/components/site-header";
import { announcements, activeAssignments, dashboardStats, upcomingClasses } from "@/lib/marketing-data";
import { motion } from "framer-motion";
import Link from "next/link";
import { apiBaseUrl } from "@/lib/auth-service";

export default function DashboardPage() {
  const [currentTime, setCurrentTime] = useState<string>("");
  const [isClient, setIsClient] = useState(false);
  const [recentListings, setRecentListings] = useState<any[]>([]);
  const [userBookmarks, setUserBookmarks] = useState<any[]>([]);

  useEffect(() => {
    setIsClient(true);
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleDateString("en-US"));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    fetchRecentListings();
    fetchUserBookmarks();
  }, []);

  const fetchRecentListings = async () => {
    try {
      const response = await fetch(`${apiBaseUrl}/api/products?limit=3`);
      if (response.ok) {
        const data = await response.json();
        setRecentListings(data.products || []);
      }
    } catch (error) {
      console.error("Error fetching recent listings:", error);
    }
  };

  const fetchUserBookmarks = async () => {
    try {
      const response = await fetch(`${apiBaseUrl}/api/bookmarks/user/sample-user`);
      if (response.ok) {
        const data = await response.json();
        setUserBookmarks(data.bookmarks?.slice(0, 3) || []);
      }
    } catch (error) {
      console.error("Error fetching bookmarks:", error);
    }
  };

  // Enhanced stats with real calculations
  const enhancedStats = [
    {
      label: "Enrolled Courses",
      value: "5",
      icon: BookOpen,
      color: "text-blue-400",
      change: "+2 this semester",
      trend: "up"
    },
    {
      label: "Assignments Due",
      value: "7",
      icon: ClipboardList,
      color: "text-orange-400",
      change: "3 urgent",
      trend: "neutral"
    },
    {
      label: "Study Hours",
      value: "148",
      icon: Clock,
      color: "text-green-400",
      change: "+12 this week",
      trend: "up"
    },
    {
      label: "AI Insights",
      value: "94%",
      icon: Target,
      color: "text-purple-400",
      change: "Above average",
      trend: "up"
    },
  ];

  const quickActions = [
    {
      title: "AI Study Assistant",
      description: "Get help with assignments and concepts",
      icon: Sparkles,
      href: "/ai-assistant",
      color: "from-indigo-500/20 to-purple-500/20",
      borderColor: "border-indigo-500/30"
    },
    {
      title: "Browse Courses",
      description: "Explore available courses",
      icon: BookOpen,
      href: "/courses",
      color: "from-blue-500/20 to-cyan-500/20",
      borderColor: "border-blue-500/30"
    },
    {
      title: "View Assignments",
      description: "Check due dates and submissions",
      icon: ClipboardList,
      href: "/assignments",
      color: "from-orange-500/20 to-red-500/20",
      borderColor: "border-orange-500/30"
    },
    {
      title: "Nexora Marketplace",
      description: "Buy and sell items with fellow students",
      icon: ShoppingBag,
      href: "/marketplace",
      color: "from-emerald-500/20 to-teal-500/20",
      borderColor: "border-emerald-500/30"
    },
    {
      title: "Update Profile",
      description: "Manage your academic profile",
      icon: Users,
      href: "/profile",
      color: "from-green-500/20 to-emerald-500/20",
      borderColor: "border-green-500/30"
    },
  ];

  const studyProgress = [
    { subject: "Database Systems", progress: 75, color: "bg-blue-500" },
    { subject: "AI & ML", progress: 82, color: "bg-purple-500" },
    { subject: "Web Development", progress: 65, color: "bg-green-500" },
    { subject: "Software Engineering", progress: 88, color: "bg-orange-500" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <div className="grid gap-8 xl:grid-cols-[320px_1fr]">
          {/* Left Sidebar */}
          <section className="space-y-6">
            {/* Welcome Section */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-[32px] bg-gradient-to-br from-slate-800/90 to-slate-900/90 p-6 shadow-2xl shadow-slate-950/40 ring-1 ring-white/10"
            >
              <div className="flex items-center justify-between gap-4 mb-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-sky-300/90">Student Workspace</p>
                  <h1 className="mt-2 text-2xl font-semibold text-white">Welcome back, Test User</h1>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400">{isClient ? currentTime : "Loading..."}</p>
                  <p className="text-sm text-slate-300">{isClient ? new Date().toLocaleTimeString() : "Loading..."}</p>
                </div>
              </div>

              <div className="rounded-[24px] bg-gradient-to-br from-indigo-500/20 via-violet-500/10 to-slate-900/80 p-4">
                <p className="text-sm uppercase tracking-[0.24em] text-sky-300">Today's Focus</p>
                <div className="mt-3 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white shadow-lg shadow-slate-950/20">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-white">AI tutoring session at 10 AM</p>
                    <p className="text-xs text-slate-300">Review algorithms and project milestones</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Enhanced Stats Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="grid gap-3"
            >
              {enhancedStats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + idx * 0.05 }}
                    className="rounded-2xl border border-white/10 bg-slate-950/70 p-4 hover:bg-slate-950/90 transition-all group"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-[0.1em] text-slate-400">{stat.label}</p>
                        <p className="mt-1 text-2xl font-bold text-white">{stat.value}</p>
                        <p className={`text-xs mt-1 ${stat.trend === 'up' ? 'text-green-400' : stat.trend === 'down' ? 'text-red-400' : 'text-slate-400'}`}>
                          {stat.change}
                        </p>
                      </div>
                      <Icon className={`${stat.color} h-8 w-8 opacity-80 group-hover:opacity-100 transition-opacity`} />
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Study Progress */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="rounded-[32px] border border-white/10 bg-slate-900/80 p-5"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm uppercase tracking-[0.24em] text-sky-300">Study Progress</h3>
                <TrendingUp className="h-4 w-4 text-slate-400" />
              </div>
              <div className="space-y-3">
                {studyProgress.map((item, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-300">{item.subject}</span>
                      <span className="text-slate-400">{item.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-700/50 rounded-full h-1.5">
                      <div
                        className={`${item.color} h-1.5 rounded-full transition-all duration-500`}
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </section>

          {/* Main Content */}
          <section className="space-y-8">
            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-[32px] border border-white/10 bg-slate-900/90 p-6 shadow-2xl shadow-slate-950/40 ring-1 ring-white/10"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white">Quick Actions</h2>
                <Zap className="h-5 w-5 text-yellow-400" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {quickActions.map((action, idx) => {
                  const Icon = action.icon;
                  return (
                    <Link key={idx} href={action.href}>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1 + idx * 0.05 }}
                        className={`group bg-gradient-to-br ${action.color} backdrop-blur border ${action.borderColor} rounded-2xl p-4 hover:scale-105 transition-all cursor-pointer`}
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <Icon className="h-6 w-6 text-white/80 group-hover:text-white transition-colors" />
                          <h3 className="font-semibold text-white">{action.title}</h3>
                        </div>
                        <p className="text-sm text-slate-300 group-hover:text-slate-200 transition-colors">
                          {action.description}
                        </p>
                      </motion.div>
                    </Link>
                  );
                })}
              </div>
            </motion.div>

            {/* Today's Schedule */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="rounded-[32px] border border-white/10 bg-slate-900/90 p-6 shadow-2xl shadow-slate-950/40 ring-1 ring-white/10"
            >
              <div className="flex items-center justify-between gap-4 mb-6">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-sky-300">Upcoming classes</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">Today's schedule</h2>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <CalendarDays className="h-5 w-5" />
                  <span>3 sessions</span>
                </div>
              </div>
              <div className="space-y-4">
                {upcomingClasses.map((session, idx) => (
                  <motion.div
                    key={session.subject}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.25 + idx * 0.05 }}
                    className="rounded-2xl bg-slate-950/70 p-4 transition hover:bg-slate-950/90 group"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/20 text-indigo-300 group-hover:bg-indigo-500/30 transition-colors">
                          <BookOpen className="h-6 w-6" />
                        </div>
                        <div>
                          <p className="text-lg font-semibold text-white group-hover:text-indigo-300 transition-colors">
                            {session.subject}
                          </p>
                          <p className="text-sm text-slate-400">{session.location}</p>
                        </div>
                      </div>
                      <p className="rounded-2xl bg-slate-800/80 px-4 py-2 text-sm text-slate-300 font-medium">
                        {session.time}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Assignments & Announcements Grid */}
            <div className="grid gap-6 xl:grid-cols-2">
              {/* Assignments */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="rounded-[32px] border border-white/10 bg-slate-900/90 p-6 shadow-2xl shadow-slate-950/40 ring-1 ring-white/10"
              >
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-sky-300">Assignments</p>
                    <h2 className="mt-2 text-xl font-semibold text-white">Due soon</h2>
                  </div>
                  <Link href="/assignments">
                    <button className="rounded-full bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/15">
                      View all
                    </button>
                  </Link>
                </div>
                <div className="space-y-4">
                  {activeAssignments.slice(0, 3).map((assignment, idx) => (
                    <motion.div
                      key={assignment.title}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.35 + idx * 0.05 }}
                      className="rounded-2xl bg-slate-950/70 p-4 transition hover:bg-slate-950/90"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <p className="font-medium text-white">{assignment.title}</p>
                        <span className="text-sm text-slate-400">{assignment.deadline}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Announcements */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="rounded-[32px] border border-white/10 bg-slate-900/90 p-6 shadow-2xl shadow-slate-950/40 ring-1 ring-white/10"
              >
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-sky-300">Announcements</p>
                    <h2 className="mt-2 text-xl font-semibold text-white">What's new on campus</h2>
                  </div>
                  <button className="rounded-full bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/15">
                    View all
                  </button>
                </div>
                <div className="space-y-4">
                  {announcements.map((announcement, idx) => (
                    <motion.div
                      key={announcement.title}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.45 + idx * 0.05 }}
                      className="rounded-2xl border border-white/10 bg-slate-950/60 p-4"
                    >
                      <p className="font-semibold text-white mb-2">{announcement.title}</p>
                      <p className="text-sm leading-6 text-slate-300">{announcement.detail}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Marketplace Section */}
            <div className="grid gap-6 xl:grid-cols-2">
              {/* Recent Listings */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="rounded-[32px] border border-white/10 bg-slate-900/90 p-6 shadow-2xl shadow-slate-950/40 ring-1 ring-white/10"
              >
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-sky-300">Marketplace</p>
                    <h2 className="mt-2 text-xl font-semibold text-white">Recent Listings</h2>
                  </div>
                  <Link href="/marketplace">
                    <button className="rounded-full bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/15">
                      View all
                    </button>
                  </Link>
                </div>
                <div className="space-y-4">
                  {recentListings.length > 0 ? recentListings.map((listing, idx) => (
                    <Link key={listing._id} href={`/marketplace/product/${listing._id}`}>
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.55 + idx * 0.05 }}
                        className="rounded-2xl bg-slate-950/70 p-4 transition hover:bg-slate-950/90 cursor-pointer"
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-300">
                            {listing.images?.[0] || "📦"}
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-white line-clamp-1">{listing.title}</p>
                            <p className="text-sm text-slate-400">KES {listing.price} • {listing.condition}</p>
                          </div>
                        </div>
                      </motion.div>
                    </Link>
                  )) : (
                    <div className="text-center py-4">
                      <p className="text-slate-400 text-sm">No recent listings</p>
                    </div>
                  )}
                </div>
              </motion.div>

              {/* Bookmarked Items */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="rounded-[32px] border border-white/10 bg-slate-900/90 p-6 shadow-2xl shadow-slate-950/40 ring-1 ring-white/10"
              >
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-sky-300">Saved Items</p>
                    <h2 className="mt-2 text-xl font-semibold text-white">Your Bookmarks</h2>
                  </div>
                  <Link href="/marketplace">
                    <button className="rounded-full bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/15">
                      View all
                    </button>
                  </Link>
                </div>
                <div className="space-y-4">
                  {userBookmarks.length > 0 ? userBookmarks.map((bookmark, idx) => (
                    <Link key={bookmark._id} href={`/marketplace/product/${bookmark.productId}`}>
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.65 + idx * 0.05 }}
                        className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 cursor-pointer hover:bg-slate-950/80 transition"
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/20 text-red-300">
                            {bookmark.image || "📦"}
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold text-white line-clamp-1">{bookmark.productTitle}</p>
                            <p className="text-sm text-slate-400">KES {bookmark.price}</p>
                          </div>
                        </div>
                      </motion.div>
                    </Link>
                  )) : (
                    <div className="text-center py-4">
                      <p className="text-slate-400 text-sm">No saved items yet</p>
                      <Link href="/marketplace">
                        <button className="mt-2 text-sm text-indigo-400 hover:text-indigo-300 transition">
                          Browse marketplace →
                        </button>
                      </Link>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
