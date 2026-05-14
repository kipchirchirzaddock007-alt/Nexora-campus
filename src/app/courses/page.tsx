"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CourseCard } from "@/components/course-card";
import { Search, Filter, Plus, Loader2 } from "lucide-react";
import { toast } from "@/lib/toast-utils";
import { apiBaseUrl, defaultUserId } from "@/lib/auth-service";

interface Course {
  _id: string;
  code: string;
  title: string;
  lecturer: string;
  description: string;
  materials?: string[];
  assignments?: string[];
  announcements?: string[];
}

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await fetch(`${apiBaseUrl}/api/courses`);
      if (!response.ok) {
        throw new Error('Failed to fetch courses');
      }
      const data = await response.json();
      // Data should be an array or object with courses property
      const coursesArray = Array.isArray(data) ? data : (data.courses || [data]);
      setCourses(coursesArray.filter((c: any) => c)); // Filter out null/undefined
    } catch (error) {
      console.error('Error fetching courses:', error);
      toast({
        title: "Error",
        description: "Failed to load courses. Using sample data.",
        type: "error"
      });
      // Fallback to mock data if API fails
      setCourses([
        {
          _id: "1",
          code: "CS201",
          title: "Database Systems",
          lecturer: "Dr. Ada Okafor",
          description: "Learn database design, SQL, and modern data management techniques.",
        },
        {
          _id: "2",
          code: "CS301",
          title: "Artificial Intelligence & Machine Learning",
          lecturer: "Prof. James Chen",
          description: "Explore AI fundamentals, neural networks, and practical ML applications.",
        },
        {
          _id: "3",
          code: "CS205",
          title: "Web Development",
          lecturer: "Ms. Sarah Johnson",
          description: "Full-stack web development with React, Node.js, and modern frameworks.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const filteredCourses = courses.filter(
    (course) =>
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.lecturer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleEnroll = async (courseId: string) => {
    try {
      const response = await fetch(`${apiBaseUrl}/api/courses/${courseId}/enroll`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId: defaultUserId }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to enroll in course");
      }
      toast({
        title: "Success",
        description: data.message || "Enrolled successfully!",
        type: "success"
      });
    } catch (error: any) {
      console.error("Enrollment error:", error);
      toast({
        title: "Error",
        description: error?.message || "Failed to enroll in course. Please try again.",
        type: "error"
      });
    }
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
          <h1 className="text-4xl font-bold text-white mb-2">Courses</h1>
          <p className="text-slate-400">
            Browse and enroll in available courses for this semester
          </p>
        </motion.div>

        {/* Search and Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 space-y-4"
        >
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Search courses, codes, or lecturers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg pl-10 pr-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 transition-colors"
              />
            </div>

            <button className="px-4 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium flex items-center gap-2 transition-colors">
              <Plus size={20} />
              <span>Enroll</span>
            </button>
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {["all", "enrolled", "recommended", "new"].map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap font-medium transition-all ${
                  selectedFilter === filter
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-800/50 border border-slate-700/50 text-slate-300 hover:border-indigo-500/50"
                }`}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </button>
            ))}
          </div>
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
              <p className="text-slate-400">Loading courses...</p>
            </div>
          </motion.div>
        )}

        {/* Courses Grid */}
        {!loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredCourses.map((course, idx) => (
              <motion.div
                key={course._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <CourseCard
                  id={course._id}
                  code={course.code}
                  title={course.title}
                  lecturer={course.lecturer}
                  description={course.description}
                  students={120} // Mock data for now
                  materials={course.materials?.length || 0}
                  credits={3} // Mock data for now
                  onEnroll={() => handleEnroll(course._id)}
                />
              </motion.div>
            ))}
          </motion.div>
        )}

        {!loading && filteredCourses.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-slate-400 text-lg">No courses found matching your search</p>
          </motion.div>
        )}
      </div>
    </main>
  );
}
