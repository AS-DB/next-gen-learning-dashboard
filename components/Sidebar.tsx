"use client";

import { Home, BookOpen, Settings } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const items = [
  {
    label: "Home",
    icon: Home,
  },
  {
    label: "Courses",
    icon: BookOpen,
  },
  {
    label: "Settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  const [active, setActive] =
    useState("Home");

  return (
    <nav className="hidden min-h-screen w-64 border-r border-zinc-800 bg-zinc-950 lg:block">
      <div className="p-4">
        <h2 className="mb-8 text-xl font-bold">
          LearnX
        </h2>

        {items.map((item) => (
          <button
            key={item.label}
            onClick={() =>
              setActive(item.label)
            }
            className="relative mb-2 flex w-full items-center gap-3 rounded-xl p-3 text-left"
          >
            {active === item.label && (
              <motion.div
                layoutId="active-nav"
                className="absolute inset-0 rounded-xl bg-zinc-800"
              />
            )}

            <item.icon
              size={20}
              className="relative z-10"
            />

            <span className="relative z-10">
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
}