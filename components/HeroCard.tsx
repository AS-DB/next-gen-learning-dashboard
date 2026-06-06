"use client";

import { Flame } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroCard() {
  return (
    <motion.article
      whileHover={{ scale: 1.01 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      className="gradient-card glow rounded-3xl p-8"
    >
      <h1 className="text-4xl font-bold">
        Welcome back, Aditya 👋
      </h1>

      <p className="mt-3 text-zinc-400">
        Continue your learning journey.
      </p>

      <div className="mt-6 flex items-center gap-2">
        <Flame className="text-orange-500" />
        <span>15 Day Learning Streak</span>
      </div>
    </motion.article>
  );
}