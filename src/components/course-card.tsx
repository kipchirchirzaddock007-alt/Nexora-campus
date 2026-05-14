"use client";

import { motion } from "framer-motion";
import { BookOpen, Users, FileText } from "lucide-react";
import Link from "next/link";

interface CourseCardProps {
  id: string;
  code: string;
  title: string;
  lecturer: string;
  students: number;
  materials: number;
  description: string;
  credits: number;
  onEnroll?: () => void;
}

export function CourseCard({
  id,
  code,
  title,
  lecturer,
  students,
  materials,
  description,
  credits,
  onEnroll,
}: CourseCardProps) {
  const colors = [
    "from-blue-600/20 to-blue-400/10",
    "from-purple-600/20 to-purple-400/10",
    "from-pink-600/20 to-pink-400/10",
    "from-green-600/20 to-green-400/10",
    "from-orange-600/20 to-orange-400/10",
  ];

  const colorIndex = id.charCodeAt(id.length - 1) % colors.length;
  const bgGradient = colors[colorIndex];

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`
        group bg-gradient-to-br ${bgGradient} backdrop-blur
        border border-slate-700/50 rounded-2xl p-6
        hover:border-indigo-500/30 transition-all duration-300
        cursor-pointer overflow-hidden relative
      `}
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-sm font-semibold text-indigo-400 mb-1">{code}</p>
            <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
              {title}
            </h3>
          </div>
          <div className="text-2xl opacity-0 group-hover:opacity-100 transition-opacity">
            📚
          </div>
        </div>

        <p className="text-sm text-slate-300 mb-4 line-clamp-2">{description}</p>

        <div className="flex items-center gap-4 mb-4 text-sm">
          <span className="text-slate-400">{lecturer}</span>
          <span className="px-2 py-1 bg-indigo-600/20 border border-indigo-500/30 rounded text-indigo-300 text-xs">
            {credits} credits
          </span>
        </div>

        <div className="flex items-center gap-6 mb-4 pb-4 border-b border-slate-700/50">
          <div className="flex items-center gap-2 text-slate-400">
            <Users size={16} />
            <span className="text-sm">{students} students</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <FileText size={16} />
            <span className="text-sm">{materials} materials</span>
          </div>
        </div>

        <div className="flex gap-3">
          <Link
            href={`/courses/${id}`}
            className="flex-1 inline-block px-4 py-2 rounded-lg bg-indigo-600/40 border border-indigo-500/50 hover:bg-indigo-600/60 text-indigo-200 hover:text-indigo-100 text-sm font-medium transition-all duration-300 text-center"
          >
            View Course →
          </Link>
          {onEnroll && (
            <button
              onClick={onEnroll}
              className="px-4 py-2 rounded-lg bg-green-600/40 border border-green-500/50 hover:bg-green-600/60 text-green-200 hover:text-green-100 text-sm font-medium transition-all duration-300"
            >
              Enroll
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
