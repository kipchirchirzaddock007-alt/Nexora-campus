"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ClipboardList, Clock, CheckCircle2, AlertCircle, Filter, Loader2 } from "lucide-react";
import { toast } from "@/lib/toast-utils";
import { apiBaseUrl, defaultUserId } from "@/lib/auth-service";

interface Assignment {
  _id: string;
  title: string;
  description: string;
  courseId: string;
  dueDate: string;
  status?: "pending" | "submitted" | "overdue" | "graded";
  points?: number;
  submittedPoints?: number;
}

export default function AssignmentsPage() {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState<"all" | "pending" | "submitted" | "overdue" | "graded">("all");

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      const response = await fetch(`${apiBaseUrl}/api/assignments`);
      if (!response.ok) {
        throw new Error('Failed to fetch assignments');
      }
      const data = await response.json();
      
      // Handle both array and object responses
      const assignmentsArray = Array.isArray(data) ? data : (data.assignments || data);
      
      // Process assignments and determine status
      const processedAssignments = assignmentsArray.map((assignment: any) => {
        const dueDate = new Date(assignment.dueDate);
        const now = new Date();
        let status = assignment.status || 'pending';
        
        // Auto-determine status based on due date if not set
        if (!assignment.status) {
          if (now > dueDate) {
            status = 'overdue';
          } else {
            status = 'pending';
          }
        }
        
        return { ...assignment, status, dueDate: assignment.dueDate };
      });
      
      setAssignments(processedAssignments);
    } catch (error) {
      console.error('Error fetching assignments:', error);
      toast({
        title: "Error",
        description: "Failed to load assignments. Using sample data.",
        type: "error"
      });
      // Fallback to mock data
      const mockAssignments: Assignment[] = [
        {
          _id: "1",
          title: "Database Systems Report",
          description: "Create a comprehensive database design report",
          courseId: "CS201",
          dueDate: new Date().toISOString(),
          status: "pending",
          points: 100,
        },
        {
          _id: "2",
          title: "Group Project Brief",
          description: "Prepare project proposal",
          courseId: "CS301",
          dueDate: new Date(Date.now() + 86400000).toISOString(),
          status: "pending",
          points: 80,
        },
      ];
      setAssignments(mockAssignments);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitAssignment = async (assignmentId: string) => {
    try {
      const response = await fetch(`${apiBaseUrl}/api/assignments/${assignmentId}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId: defaultUserId,
          fileUrl: "https://example.com/submission.pdf",
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to submit assignment");
      }
      toast({
        title: "Success",
        description: data.message || "Assignment submitted successfully!",
        type: "success"
      });
      setAssignments((prev) =>
        prev.map((assignment) =>
          assignment._id === assignmentId
            ? { ...assignment, status: "submitted", submittedPoints: assignment.points }
            : assignment
        )
      );
    } catch (error: any) {
      console.error("Assignment submission error:", error);
      toast({
        title: "Error",
        description: error?.message || "Failed to submit assignment. Please try again.",
        type: "error"
      });
    }
  };

  const filtered = assignments.filter(
    (a) => selectedFilter === "all" || a.status === selectedFilter
  );

  const stats = [
    { label: "Total Assignments", value: assignments.length, icon: ClipboardList, color: "text-blue-400" },
    { label: "Pending", value: assignments.filter(a => a.status === "pending").length, icon: Clock, color: "text-yellow-400" },
    { label: "Submitted", value: assignments.filter(a => a.status === "submitted" || a.status === "graded").length, icon: CheckCircle2, color: "text-green-400" },
    { label: "Overdue", value: assignments.filter(a => a.status === "overdue").length, icon: AlertCircle, color: "text-red-400" },
  ];

  const getStatusColor = (status: string | undefined) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500/20 border-yellow-500/30 text-yellow-300";
      case "submitted":
        return "bg-blue-500/20 border-blue-500/30 text-blue-300";
      case "graded":
        return "bg-green-500/20 border-green-500/30 text-green-300";
      case "overdue":
        return "bg-red-500/20 border-red-500/30 text-red-300";
      default:
        return "bg-slate-700/30 border-slate-600/30 text-slate-300";
    }
  };

  const getStatusIcon = (status: string | undefined) => {
    switch (status) {
      case "pending":
        return <Clock size={18} />;
      case "submitted":
        return <CheckCircle2 size={18} />;
      case "graded":
        return <CheckCircle2 size={18} />;
      case "overdue":
        return <AlertCircle size={18} />;
      default:
        return null;
    }
  };

  const getDaysUntilDue = (dueDateString: string) => {
    const dueDate = new Date(dueDateString);
    const days = Math.ceil((dueDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    if (days === 0) return "Due today";
    if (days === 1) return "Due tomorrow";
    if (days < 0) return `${Math.abs(days)} days overdue`;
    return `${days} days left`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-white mb-2">Assignments</h1>
          <p className="text-slate-400">Track and manage all your course assignments</p>
        </motion.div>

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
                className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur border border-slate-700/50 rounded-xl p-4 hover:border-indigo-500/30 transition-colors"
              >
                <Icon className={`${stat.color} mb-3`} size={24} />
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-slate-400 mt-1">{stat.label}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex gap-2 mb-8 overflow-x-auto pb-2"
        >
          {["all", "pending", "submitted", "graded", "overdue"].map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter as any)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap font-medium transition-all ${
                selectedFilter === filter
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-800/50 border border-slate-700/50 text-slate-300 hover:border-indigo-500/50"
              }`}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </motion.div>

        {/* Loading State */}
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center justify-center py-12"
          >
            <div className="flex items-center gap-3">
              <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
              <p className="text-slate-400">Loading assignments...</p>
            </div>
          </motion.div>
        )}

        {/* Assignments List */}
        {!loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="space-y-4"
          >
            {filtered.map((assignment, idx) => (
              <motion.div
                key={assignment._id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + idx * 0.05 }}
                className="bg-gradient-to-r from-slate-800/40 to-slate-900/40 backdrop-blur border border-slate-700/50 rounded-2xl p-6 hover:border-indigo-500/30 transition-all group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-3 py-1 bg-indigo-600/20 border border-indigo-500/30 rounded text-indigo-300 text-sm font-medium">
                        {assignment.courseId}
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium border flex items-center gap-2 ${getStatusColor(
                          assignment.status
                        )}`}
                      >
                        {getStatusIcon(assignment.status)}
                        {(assignment.status || "pending").charAt(0).toUpperCase() + (assignment.status || "pending").slice(1)}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white mb-1 group-hover:text-indigo-300 transition-colors">
                      {assignment.title}
                    </h3>

                    <p className="text-slate-400 text-sm mb-3">{assignment.description}</p>

                    <div className="flex flex-wrap gap-6 items-center">
                      <div>
                        <p className="text-xs text-slate-500 mb-1">Due Date</p>
                        <p className="text-sm font-medium text-slate-300">
                          {formatDate(assignment.dueDate)}
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                          {getDaysUntilDue(assignment.dueDate)}
                        </p>
                      </div>

                      {assignment.points && (
                        <div>
                          <p className="text-xs text-slate-500 mb-1">Points</p>
                          <p className="text-sm font-medium text-slate-300">
                            {assignment.submittedPoints ? `${assignment.submittedPoints}` : "—"} / {assignment.points}
                          </p>
                        </div>
                      )}

                      {assignment.status === "graded" && assignment.submittedPoints && assignment.points && (
                        <div>
                          <p className="text-xs text-slate-500 mb-1">Grade</p>
                          <div className="flex items-center gap-2">
                            <div className="w-32 h-2 bg-slate-700/50 rounded-full">
                              <div
                                className="h-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"
                                style={{
                                  width: `${(assignment.submittedPoints / assignment.points) * 100}%`,
                                }}
                              />
                            </div>
                            <span className="text-sm font-medium text-green-400">
                              {Math.round((assignment.submittedPoints / assignment.points) * 100)}%
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-2 sm:flex-col">
                    <button className="px-4 py-2 rounded-lg bg-indigo-600/20 border border-indigo-500/50 hover:bg-indigo-600/30 text-indigo-300 text-sm font-medium transition-colors">
                      View Details
                    </button>
                    {assignment.status === "pending" && (
                      <button
                        onClick={() => handleSubmitAssignment(assignment._id)}
                        className="px-4 py-2 rounded-lg bg-green-600/20 border border-green-500/50 hover:bg-green-600/30 text-green-300 text-sm font-medium transition-colors"
                      >
                        Submit
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {!loading && filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <ClipboardList className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400 text-lg">No {selectedFilter !== "all" ? selectedFilter : ""} assignments</p>
          </motion.div>
        )}
      </div>
    </main>
  );
}
