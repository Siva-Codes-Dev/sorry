"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";

const HEARTS_DATA = [
  { id: 1, left: "6%", size: 18, duration: 13, delay: 0, color: "#EC8EAE" },
  { id: 2, left: "15%", size: 24, duration: 16, delay: 2, color: "#F8BBD0" },
  { id: 3, left: "26%", size: 16, duration: 14, delay: 4, color: "#BBDEFB" },
  { id: 4, left: "38%", size: 22, duration: 17, delay: 1, color: "#EC8EAE" },
  { id: 5, left: "52%", size: 15, duration: 12, delay: 3, color: "#F8BBD0" },
  { id: 6, left: "64%", size: 26, duration: 18, delay: 5, color: "#BBDEFB" },
  { id: 7, left: "75%", size: 18, duration: 15, delay: 2.5, color: "#EC8EAE" },
  { id: 8, left: "86%", size: 20, duration: 14, delay: 0.8, color: "#F8BBD0" },
  { id: 9, left: "93%", size: 14, duration: 16, delay: 3.5, color: "#BBDEFB" },
];

export default function FloatingHearts({ className = "" }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {HEARTS_DATA.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: "105vh", opacity: 0, scale: 0.7 }}
          animate={{
            y: "-15vh",
            opacity: [0, 0.55, 0.55, 0],
            scale: [0.7, 1, 0.9, 0.7],
            x: [0, 14, -14, 0],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ left: heart.left }}
          className="absolute bottom-0"
        >
          <Heart
            size={heart.size}
            fill={heart.color}
            color={heart.color}
            className="opacity-60"
          />
        </motion.div>
      ))}
    </div>
  );
}
