"use client";

import * as Icons from "lucide-react";
import { motion } from "framer-motion";
import ProgressBar from "./ProgressBar";

interface CourseCardProps {
  title: string;
  progress: number;
  icon_name: string;
}

export default function CourseCard({
  title,
  progress,
  icon_name,
}: CourseCardProps) {
  const Icon =
    (Icons as Record<string, any>)[icon_name] ||
    Icons.BookOpen;

  return (
    <motion.article
      whileHover={{
        scale: 1.02,
        y: -4,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 p-6"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10" />

      <div className="relative z-10">
        <Icon size={26} />

        <h3 className="mt-4 font-semibold">
          {title}
        </h3>

        <ProgressBar progress={progress} />

        <p className="mt-3 text-sm text-zinc-400">
          {progress}% completed
        </p>
      </div>
    </motion.article>
  );
}