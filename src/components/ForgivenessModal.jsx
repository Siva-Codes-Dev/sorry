"use client";

import { useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Heart, X, Sparkles } from "lucide-react";

const CONFETTI_PIECES = [
  { id: 1, x: -130, y: -110, color: "#EC8EAE", delay: 0 },
  { id: 2, x: -90, y: -140, color: "#BBDEFB", delay: 0.05 },
  { id: 3, x: -45, y: -125, color: "#F8BBD0", delay: 0.1 },
  { id: 4, x: 0, y: -150, color: "#EC8EAE", delay: 0.03 },
  { id: 5, x: 50, y: -130, color: "#BBDEFB", delay: 0.08 },
  { id: 6, x: 95, y: -140, color: "#F8BBD0", delay: 0.12 },
  { id: 7, x: 135, y: -105, color: "#EC8EAE", delay: 0.06 },
  { id: 8, x: -110, y: -60, color: "#BBDEFB", delay: 0.15 },
  { id: 9, x: 115, y: -65, color: "#F8BBD0", delay: 0.14 },
];

export default function ForgivenessModal({ isOpen, onClose }) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="forgiveness-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#455A64]/35 backdrop-blur-sm"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { scale: 0.85, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { scale: 0.9, opacity: 0, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl glass-card p-8 sm:p-10 text-center overflow-visible"
          >
            {/* Soft Confetti & Floating Hearts */}
            {!shouldReduceMotion &&
              CONFETTI_PIECES.map((piece) => (
                <motion.div
                  key={piece.id}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0.5 }}
                  animate={{
                    x: piece.x,
                    y: piece.y,
                    opacity: [1, 1, 0],
                    scale: [0.5, 1.15, 0.8],
                    rotate: [0, 180],
                  }}
                  transition={{
                    duration: 1.6,
                    delay: piece.delay,
                    ease: "easeOut",
                  }}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                >
                  <Heart size={16} fill={piece.color} color={piece.color} />
                </motion.div>
              ))}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close popup"
              className="absolute top-4 right-4 p-2 rounded-full text-[#455A64]/70 hover:text-[#455A64] hover:bg-[#FCE4EC] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EC8EAE]"
            >
              <X size={20} />
            </button>

            <motion.div
              animate={shouldReduceMotion ? {} : { scale: [1, 1.15, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="w-16 h-16 mx-auto mb-5 rounded-full bg-gradient-to-br from-[#FCE4EC] to-[#E3F2FD] flex items-center justify-center shadow-md border border-white"
            >
              <Heart size={32} className="text-[#EC8EAE] fill-[#EC8EAE]" />
            </motion.div>

            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#EC8EAE] mb-2">
              <Sparkles size={14} />
              <span>From My Heart</span>
            </div>

            <h3
              id="forgiveness-modal-title"
              className="font-serif text-2xl sm:text-3xl font-bold text-[#455A64] leading-snug mb-6"
            >
              I am truly sorry, my Deepa — my rosemilkeyyy, my kitkateyyy. You
              mean the world to me. ❤️
            </h3>

            <button
              type="button"
              onClick={onClose}
              className="px-7 py-2.5 rounded-full bg-gradient-to-r from-[#EC8EAE] to-[#F8BBD0] text-white font-semibold text-sm shadow-md hover:shadow-lg transition-shadow cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EC8EAE]"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
