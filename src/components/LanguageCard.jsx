"use client";

import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Heart, MailOpen } from "lucide-react";

export default function LanguageCard({
  item,
  offset,
  isOpen,
  onSelect,
  onToggleOpen,
}) {
  const shouldReduceMotion = useReducedMotion();
  const isCenter = offset === 0;
  const isPink = item.id % 2 === 1;
  const serial = String(item.id).padStart(2, "0");

  // 3D Book-Page Turn & Coverflow transform targets
  const getTransform = () => {
    if (offset === 0) {
      return {
        x: "0%",
        scale: 1,
        rotateY: 0,
        rotateZ: 0,
        z: 0,
        opacity: 1,
        filter: "blur(0px)",
      };
    }
    if (offset === -1) {
      return {
        x: "-64%",
        scale: 0.8,
        rotateY: 42,
        rotateZ: -2,
        z: -110,
        opacity: 0.78,
        filter: "blur(0.3px)",
      };
    }
    if (offset === 1) {
      return {
        x: "64%",
        scale: 0.8,
        rotateY: -42,
        rotateZ: 2,
        z: -110,
        opacity: 0.78,
        filter: "blur(0.3px)",
      };
    }
    return {
      x: offset < 0 ? "-110%" : "110%",
      scale: 0.65,
      rotateY: offset < 0 ? 68 : -68,
      rotateZ: offset < 0 ? -4 : 4,
      z: -200,
      opacity: 0,
      filter: "blur(2px)",
    };
  };

  const theme = isPink
    ? {
        bg: "bg-gradient-to-br from-[#FCE4EC] via-white to-[#F8BBD0]/40",
        border: "border-[#F8BBD0]",
        seal: "bg-[#EC8EAE]",
        flap: "bg-[#F8BBD0]/75",
        accent: "text-[#EC8EAE]",
      }
    : {
        bg: "bg-gradient-to-br from-[#E3F2FD] via-white to-[#BBDEFB]/45",
        border: "border-[#BBDEFB]",
        seal: "bg-[#90CAF9]",
        flap: "bg-[#BBDEFB]/75",
        accent: "text-[#EC8EAE]",
      };

  const target = getTransform();

  return (
    <motion.div
      initial={false}
      animate={target}
      transition={
        shouldReduceMotion
          ? { duration: 0.2 }
          : {
              type: "spring",
              stiffness: 160,
              damping: 22,
              mass: 0.9,
            }
      }
      style={{
        position: "absolute",
        transformStyle: "preserve-3d",
        transformOrigin:
          offset < 0 ? "right center" : offset > 0 ? "left center" : "center center",
        zIndex: isCenter ? 30 : Math.abs(offset) === 1 ? 20 : 10,
        pointerEvents: Math.abs(offset) <= 1 ? "auto" : "none",
      }}
      onClick={() => {
        if (isCenter) {
          onToggleOpen();
        } else {
          onSelect();
        }
      }}
      className={`w-[280px] sm:w-[340px] md:w-[370px] cursor-pointer select-none`}
    >
      <div
        className={`relative rounded-3xl border-2 ${theme.border} ${theme.bg} shadow-xl overflow-hidden transition-shadow duration-300 ${
          isCenter ? "soft-glow" : "shadow-md"
        }`}
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      >
        {/* Subtle top envelope flap */}
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 h-20 ${theme.flap} opacity-45 pointer-events-none`}
          style={{
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
          }}
        />

        <AnimatePresence mode="wait">
          {!isOpen || !isCenter ? (
            <motion.div
              key="closed"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 p-6 sm:p-8 flex flex-col items-center text-center min-h-[320px] sm:min-h-[350px] justify-between"
            >
              {/* Top Serial & Flag */}
              <div className="w-full flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-white/85 border border-white text-xs font-bold text-[#455A64]/80 shadow-sm">
                  #{serial}
                </span>
                <span className="text-xl" aria-hidden="true">
                  {item.flag}
                </span>
              </div>

              {/* Center Content */}
              <div className="my-4 w-full">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#455A64]">
                    {item.language}
                  </h3>
                  <motion.span
                    animate={
                      isCenter && !shouldReduceMotion
                        ? { scale: [1, 1.2, 1] }
                        : {}
                    }
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Heart
                      size={18}
                      className="text-[#EC8EAE] fill-[#EC8EAE]"
                    />
                  </motion.span>
                </div>

                <p className="text-2xl sm:text-3xl font-bold text-[#455A64] leading-snug mb-4 break-words">
                  {item.nativeText}
                </p>

                <div className="inline-block px-4 py-1.5 rounded-full bg-white/80 border border-white/90 shadow-sm">
                  <p className="text-xs sm:text-sm font-semibold text-[#455A64]/90">
                    <span className="text-[#EC8EAE]">Thanglish:</span>{" "}
                    {item.pronunciation}
                  </p>
                </div>
              </div>

              {/* Bottom Heart Seal & Hint */}
              <div className="flex flex-col items-center gap-2">
                <div
                  className={`w-9 h-9 rounded-full ${theme.seal} border-2 border-white shadow-sm flex items-center justify-center`}
                >
                  <Heart size={15} className="text-white fill-white" />
                </div>
                {isCenter && (
                  <span className="text-[11px] font-semibold text-[#455A64]/70">
                    Tap to open love letter 💌
                  </span>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="opened"
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, rotateX: -20, y: 18 }
              }
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 p-6 sm:p-8 bg-white/95 flex flex-col items-center text-center min-h-[320px] sm:min-h-[350px] justify-between"
            >
              <div className="w-full flex items-center justify-between text-xs font-bold text-[#455A64]/65">
                <span>Letter #{serial}</span>
                <span className="text-lg">{item.flag}</span>
              </div>

              <div className="my-2 w-full">
                <h3 className="font-serif italic text-xl sm:text-2xl font-bold text-[#455A64] mb-2">
                  {item.language}
                </h3>

                <p className="text-2xl sm:text-3xl font-bold text-[#455A64] leading-snug mb-3 break-words">
                  {item.nativeText}
                </p>

                <div className="py-2 px-3 rounded-xl bg-[#FCE4EC]/50 border border-[#F8BBD0]/60 mb-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#EC8EAE]">
                    Thanglish Pronunciation
                  </p>
                  <p className="text-sm font-bold text-[#455A64]">
                    {item.pronunciation}
                  </p>
                  {item.note && (
                    <p className="text-[11px] text-[#455A64]/75 mt-1 italic">
                      {item.note}
                    </p>
                  )}
                </div>

                <p className="text-xs italic text-[#455A64]/80 flex items-center justify-center gap-1">
                  <span>These words come straight from my heart.</span>
                  <Heart size={12} className="text-[#EC8EAE] fill-[#EC8EAE]" />
                </p>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleOpen();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#FCE4EC] to-[#E3F2FD] border border-[#F8BBD0] text-xs font-semibold text-[#455A64] hover:shadow-sm transition-shadow cursor-pointer"
              >
                <MailOpen size={13} className="text-[#EC8EAE]" />
                <span>Close Letter</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
