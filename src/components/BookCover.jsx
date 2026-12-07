"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heart, ChevronRight, Sparkles } from "lucide-react";

export const coverConfig = {
  eyebrow: "FOR DEEPA • MY ROSEMILKEYYY & KITKATEYYY",
  title: "I'm Sorry, Deepa",
  quote:
    "Every language I know falls short of the words I owe you, so I'm saying it in a hundred.",
  signature: "Forgive me, my love. Always yours. 💗",
};

/*
Alternative quote variants:
- "I broke your heart once, so I'm learning to say sorry in every tongue it might understand."
- "If words could mend what I've broken, I'd borrow them from every language in the world."
- "Sorry is a small word, so I wrote it a hundred times, in a hundred ways, just for you."
*/

function CornerFlourish({ className = "" }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`text-[#D4AF37]/75 ${className}`}
    >
      <path
        d="M3 12C3 7.02944 7.02944 3 12 3M3 7.5C3 5.01472 5.01472 3 7.5 3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="4.5" cy="4.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

export default function BookCover({ onOpen }) {
  const shouldReduceMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateY: 0, shineX: 50 });

  const handleMouseMove = (e) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width; // 0..1
    setTilt({
      rotateY: (x - 0.5) * 12, // -6deg to +6deg
      shineX: x * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateY: 0, shineX: 50 });
  };

  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-label="Open the book"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") {
          e.preventDefault();
          onOpen?.();
        }
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={shouldReduceMotion ? {} : { rotateY: tilt.rotateY }}
      transition={{ type: "spring", stiffness: 220, damping: 24 }}
      className="relative w-full h-full rounded-r-2xl rounded-l-md bg-gradient-to-br from-[#F8BBD0] via-[#FCE4EC] to-[#E3F2FD] shadow-2xl overflow-hidden flex flex-col items-center justify-between p-6 sm:p-8 text-center select-none focus:outline-none focus-visible:ring-4 focus-visible:ring-[#EC8EAE]/50"
      style={{
        backgroundImage:
          "radial-gradient(rgba(255,255,255,0.45) 1px, transparent 1px)",
        backgroundSize: "12px 12px",
      }}
    >
      {/* Hardcover page-edge thickness stack on right & bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1.5 bottom-1.5 w-1.5 bg-gradient-to-l from-[#D7CCC8]/70 to-white/90 rounded-r-sm"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-3 right-1.5 bottom-0 h-1.5 bg-gradient-to-t from-[#D7CCC8]/70 to-white/90 rounded-b-sm"
      />

      {/* Left Spine with stitched-line details & gutter shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-[#D87A9E]/45 via-[#EC8EAE]/25 to-transparent border-r border-dashed border-[#D4AF37]/45"
      />

      {/* Dynamic hover shine */}
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-35 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${tilt.shineX}% 35%, rgba(255,255,255,0.85), transparent 55%)`,
          }}
        />
      )}

      {/* 16px Inset Gold Foil Border & Corner Flourishes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-xl border border-[#D4AF37]/55"
      >
        <CornerFlourish className="absolute top-1 left-1" />
        <CornerFlourish className="absolute top-1 right-1 rotate-90" />
        <CornerFlourish className="absolute bottom-1 right-1 rotate-180" />
        <CornerFlourish className="absolute bottom-1 left-1 -rotate-90" />
      </div>

      {/* Subtle floating hearts & sparkles behind title */}
      {!shouldReduceMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <motion.div
            animate={{ y: [0, -8, 0], opacity: [0.2, 0.45, 0.2] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-16 left-10 text-[#EC8EAE]"
          >
            <Heart size={14} fill="currentColor" />
          </motion.div>
          <motion.div
            animate={{ y: [0, -10, 0], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-24 right-10 text-[#D4AF37]"
          >
            <Sparkles size={14} />
          </motion.div>
          <motion.div
            animate={{ y: [0, -6, 0], opacity: [0.15, 0.4, 0.15] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute bottom-20 left-12 text-[#D4AF37]"
          >
            <Sparkles size={12} />
          </motion.div>
        </div>
      )}

      {/* Top Eyebrow */}
      <div className="relative z-10 pt-3">
        <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] text-[#455A64]/75">
          {coverConfig.eyebrow}
        </p>
      </div>

      {/* Center Title, Divider & Quote */}
      <div className="relative z-10 my-auto px-3 max-w-xs">
        <h3 className="font-serif italic text-2xl sm:text-3xl font-bold bg-gradient-to-r from-[#B8860B] via-[#EC8EAE] to-[#B8860B] bg-clip-text text-transparent leading-tight mb-2">
          {coverConfig.title}
        </h3>
        <div className="flex justify-center mb-3">
          <Heart
            size={18}
            className="text-[#EC8EAE] fill-[#EC8EAE] drop-shadow-sm"
          />
        </div>

        {/* Thin Gold Divider with Heart */}
        <div className="flex items-center justify-center gap-2 my-3">
          <span className="h-px w-12 bg-[#D4AF37]/60" />
          <Heart size={10} className="text-[#D4AF37] fill-[#D4AF37]" />
          <span className="h-px w-12 bg-[#D4AF37]/60" />
        </div>

        <p className="font-serif italic text-sm sm:text-base text-[#455A64]/90 leading-relaxed mb-3">
          &ldquo;{coverConfig.quote}&rdquo;
        </p>

        <p className="text-xs font-semibold text-[#EC8EAE]">
          {coverConfig.signature}
        </p>
      </div>

      {/* Bottom Open Hint */}
      <div className="relative z-10 pb-2 flex items-center gap-1.5 text-xs font-semibold text-[#455A64]/80">
        <span>Scroll or swipe to open the book 💌</span>
        <ChevronRight
          size={14}
          className={shouldReduceMotion ? "" : "animate-bounce"}
        />
      </div>
    </motion.div>
  );
}
