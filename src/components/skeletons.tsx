"use client";

import { motion } from "framer-motion";

export function SkeletonCard() {
  return (
    <motion.div
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="bg-slate-800/30 rounded-xl p-6 h-48"
    />
  );
}

export function SkeletonText({ lines = 3 }: { lines?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: lines }).map((_, i) => (
        <motion.div
          key={i}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="h-4 bg-slate-800/30 rounded w-full"
          style={{ width: i === lines - 1 ? "70%" : "100%" }}
        />
      ))}
    </div>
  );
}

export function SkeletonAvatar() {
  return (
    <motion.div
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="w-24 h-24 bg-slate-800/30 rounded-full"
    />
  );
}

export function CourseCardSkeleton() {
  return (
    <motion.div
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 space-y-4"
    >
      <div className="h-6 bg-slate-700/30 rounded w-1/3" />
      <div className="h-4 bg-slate-700/30 rounded w-full" />
      <div className="h-4 bg-slate-700/30 rounded w-2/3" />
      <div className="flex gap-4 pt-4">
        <div className="h-4 bg-slate-700/30 rounded flex-1" />
        <div className="h-4 bg-slate-700/30 rounded flex-1" />
      </div>
    </motion.div>
  );
}
