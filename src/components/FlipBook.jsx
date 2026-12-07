"use client";

import { useEffect, useState, useRef } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  useReducedMotion,
} from "framer-motion";
import { Heart } from "lucide-react";
import BookCover from "./BookCover";
import BookBackCover from "./BookBackCover";

const FLIP_EASE = [0.22, 1, 0.36, 1];
const FLIP_DURATION = 0.75; // 750ms smooth GPU flip

function PageContent({ item, side = "right" }) {
  if (!item) {
    return (
      <div className="w-full h-full p-6 sm:p-8 flex flex-col items-center justify-center text-center bg-white">
        <Heart size={28} className="text-[#EC8EAE] fill-[#EC8EAE] mb-3" />
        <p className="font-serif italic text-lg text-[#455A64]/80">
          Every page ends with the same feeling...
        </p>
        <p className="font-serif font-bold text-xl text-[#EC8EAE] mt-2">
          I&apos;m Sorry, My Love. ❤️
        </p>
      </div>
    );
  }

  const serial = String(item.id).padStart(2, "0");
  const isPink = item.id % 2 === 1;

  return (
    <div
      className={`w-full h-full p-3 sm:p-8 flex flex-col justify-between text-center relative bg-gradient-to-b min-h-0 ${isPink
        ? "from-[#FFF9FB] via-white to-[#FCE4EC]/40"
        : "from-[#F8FBFF] via-white to-[#E3F2FD]/40"
        }`}
    >
      {/* Top Page Header */}
      <div className="flex items-center justify-between text-xs font-bold text-[#455A64]/60 px-1">
        <span>Page #{serial}</span>
        <span className="text-lg" aria-hidden="true">
          {item.flag}
        </span>
      </div>

      {/* Center Sorry Content */}
      <div className="my-auto py-2 flex flex-col items-center justify-center gap-2 min-h-0">
        <div className="inline-flex items-center gap-1.5">
          <h3 className="font-serif text-[clamp(1.1rem,5vw,1.5rem)] font-bold text-[#455A64]">
            {item.language}
          </h3>
          <Heart size={16} className="text-[#EC8EAE] fill-[#EC8EAE]" />
        </div>

        <p className="text-[clamp(1.6rem,9vw,2.6rem)] font-bold text-[#455A64] leading-[1.3] [word-break:keep-all] [overflow-wrap:anywhere] max-w-full">
          {item.nativeText}
        </p>

        <div className="inline-block px-3.5 py-2 rounded-2xl bg-[#FCE4EC]/50 border border-[#F8BBD0]/60 max-w-[90%]">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#EC8EAE]">
            Thanglish Pronunciation
          </p>
          <p className="text-[0.8rem] sm:text-sm font-bold text-[#455A64] mt-0.5 break-words">
            {item.pronunciation}
          </p>
          {item.note && (
            <p className="text-[11px] text-[#455A64]/75 mt-1 italic">
              {item.note}
            </p>
          )}
        </div>
      </div>

      {/* Bottom Page Footer */}
      <p className="text-[0.7rem] italic text-[#455A64]/65">
        From my heart to yours ❤️
      </p>

      {/* Subtle spine edge shading */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 w-6 ${side === "left"
          ? "right-0 bg-gradient-to-l from-black/[0.05] to-transparent"
          : "left-0 bg-gradient-to-r from-black/[0.05] to-transparent"
          }`}
      />
    </div>
  );
}

function InsideCoverPage() {
  return (
    <div className="w-full h-full p-6 sm:p-8 flex flex-col items-center justify-center text-center bg-gradient-to-b from-[#FFF9FB] via-white to-[#FCE4EC]/30">
      <Heart size={24} className="text-[#EC8EAE] fill-[#EC8EAE] mb-3" />
      <p className="text-[11px] font-bold uppercase tracking-widest text-[#EC8EAE] mb-2">
        Dedication
      </p>
      <p className="font-serif italic text-base sm:text-lg text-[#455A64]/85 max-w-[230px] leading-relaxed">
        To the one who holds my whole heart — every word in this little book is
        for you.
      </p>
    </div>
  );
}

function FlipLeaf({
  frontNode,
  backNode,
  isTurned,
  isActive,
  zIndex,
  onNext,
  onPrev,
  shouldReduceMotion,
}) {
  const rotateY = useMotionValue(isTurned ? -180 : 0);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);

  useEffect(() => {
    if (isDraggingRef.current) return;
    const target = isTurned ? -180 : 0;
    if (shouldReduceMotion) {
      rotateY.set(target);
      return;
    }
    const controls = animate(rotateY, target, {
      duration: FLIP_DURATION,
      ease: FLIP_EASE,
    });
    return () => controls.stop();
  }, [isTurned, rotateY, shouldReduceMotion]);

  const shadeOpacity = useTransform(rotateY, [0, -90, -180], [0, 0.18, 0]);
  const shadowOpacity = useTransform(rotateY, [0, -90, -180], [0, 0.14, 0]);

  const handlePointerDown = (e) => {
    if (shouldReduceMotion) return;
    isDraggingRef.current = true;
    startXRef.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - startXRef.current;
    const base = isTurned ? -180 : 0;
    const nextAngle = Math.max(-180, Math.min(0, base + (dx / 260) * 180));
    rotateY.set(nextAngle);
  };

  const handlePointerUp = (e) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    const dx = e.clientX - startXRef.current;

    // Treat tiny movement as a tap: left 35% = prev, right 35% = next
    if (Math.abs(dx) < 8) {
      const rect = e.currentTarget.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      if (relX < 0.35) {
        onPrev();
      } else if (relX > 0.65) {
        onNext();
      } else if (isTurned) {
        onPrev();
      } else {
        onNext();
      }
      return;
    }

    const current = rotateY.get();
    if (!isTurned && current < -90) {
      onNext();
    } else if (isTurned && current > -90) {
      onPrev();
    } else {
      animate(rotateY, isTurned ? -180 : 0, {
        duration: 0.45,
        ease: FLIP_EASE,
      });
    }
  };

  if (shouldReduceMotion) {
    if (!isActive) return null;
    return (
      <div className="absolute inset-0 md:left-1/2 md:w-1/2 rounded-2xl overflow-hidden bg-white shadow-sm">
        {frontNode}
      </div>
    );
  }

  return (
    <motion.div
      style={{
        rotateY,
        zIndex,
        transformOrigin: "left center",
        transformStyle: "preserve-3d",
        willChange: "transform",
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      className="absolute inset-y-0 right-0 w-full md:w-1/2 cursor-grab active:cursor-grabbing select-none touch-pan-y"
    >
      {/* Front Face (Right Page) */}
      <div
        style={{ backfaceVisibility: "hidden" }}
        className="absolute inset-0 rounded-2xl md:rounded-l-none md:rounded-r-2xl overflow-hidden bg-white border border-[#F8BBD0]/30 shadow-md"
      >
        {frontNode}
        <motion.div
          aria-hidden="true"
          style={{ opacity: shadeOpacity }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-white/20"
        />
      </div>

      {/* Back Face (Left Page when turned) */}
      <div
        style={{
          backfaceVisibility: "hidden",
          transform: "rotateY(180deg)",
        }}
        className="absolute inset-0 rounded-2xl md:rounded-r-none md:rounded-l-2xl overflow-hidden bg-white border border-[#BBDEFB]/30 shadow-md"
      >
        {backNode}
        <motion.div
          aria-hidden="true"
          style={{ opacity: shadowOpacity }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/20 via-transparent to-transparent"
        />
      </div>
    </motion.div>
  );
}

export default function FlipBook({
  items,
  leafIndex,
  nudge,
  onNext,
  onPrev,
  isMobile = false,
}) {
  const shouldReduceMotion = useReducedMotion();

  // Leaf 0 = Front Cover -> Inside Cover
  // Leaves 1..N = Language Pages
  // Last Leaf = Back Cover
  const languageLeaves = isMobile
    ? items.length
    : Math.max(1, Math.ceil(items.length / 2));
  const totalLeaves = languageLeaves + 2; // +1 Front Cover, +1 Back Cover

  const isClosedFront = leafIndex === 0;
  const isClosedBack = leafIndex >= totalLeaves - 1;

  // Center the single-page cover on desktop when closed
  const shiftX = isMobile
    ? "0%"
    : isClosedFront
      ? "-25%"
      : isClosedBack
        ? "25%"
        : "0%";

  // Windowing: render only current leaf +- 1 on mobile, +- 2 on desktop
  const windowRadius = isMobile ? 1 : 2;
  const startWindow = Math.max(0, leafIndex - windowRadius);
  const endWindow = Math.min(totalLeaves - 1, leafIndex + windowRadius);
  const visibleLeaves = [];
  for (let i = startWindow; i <= endWindow; i++) {
    visibleLeaves.push(i);
  }

  return (
    <motion.div
      animate={{
        x:
          nudge === "start"
            ? [shiftX, "calc(" + shiftX + " + 8px)", shiftX]
            : nudge === "end"
              ? [shiftX, "calc(" + shiftX + " - 8px)", shiftX]
              : shiftX,
      }}
      transition={{ duration: FLIP_DURATION, ease: FLIP_EASE }}
      className="w-[min(92vw,420px)] md:w-full mx-auto select-none [-webkit-tap-highlight-color:transparent]"
    >
      {/* Gradient Outer Book Frame */}
      <div
        className={`relative rounded-[24px] p-2.5 md:p-4 transition-colors duration-500 ${isClosedFront || isClosedBack
          ? "bg-transparent shadow-none border-0"
          : "bg-gradient-to-r from-[#F8BBD0] via-[#EC8EAE]/35 to-[#BBDEFB] shadow-xl md:shadow-2xl border-2 border-white/90"
          }`}
      >
        <div
          style={{
            perspective: isMobile ? "1200px" : "2000px",
            transformStyle: "preserve-3d",
          }}
          className="relative w-full aspect-[3/4] max-h-[calc(100svh-240px)] md:aspect-auto md:h-[min(60svh,calc(100svh-280px))] md:min-h-[300px] md:max-h-[420px] rounded-2xl overflow-hidden md:overflow-visible"
        >
          {/* Center Spine Shadow / Gutter (Desktop, only when open) */}
          {!isClosedFront && !isClosedBack && (
            <div
              aria-hidden="true"
              className="hidden md:block pointer-events-none absolute left-1/2 top-0 bottom-0 w-6 -translate-x-1/2 bg-gradient-to-r from-black/[0.08] via-white/30 to-black/[0.08] z-40"
            />
          )}

          {/* Windowed 3D Flipping Leaves */}
          {visibleLeaves.map((i) => {
            const isTurned = i < leafIndex;
            const zIndex = isTurned ? 10 + i : 30 - (i - leafIndex);

            let frontNode;
            let backNode;

            if (i === 0) {
              // Front Cover -> Inside Cover
              frontNode = <BookCover onOpen={onNext} />;
              backNode = <InsideCoverPage />;
            } else if (i === totalLeaves - 1) {
              // Last Leaf -> Back Cover
              frontNode = <PageContent item={null} side="right" />;
              backNode = <BookBackCover />;
            } else {
              // Language Spread Leaves (1 .. languageLeaves)
              const langIdx = i - 1;
              if (isMobile) {
                frontNode = <PageContent item={items[langIdx]} side="right" />;
                backNode = (
                  <PageContent item={items[langIdx + 1]} side="left" />
                );
              } else {
                frontNode = (
                  <PageContent item={items[langIdx * 2]} side="right" />
                );
                backNode = (
                  <PageContent item={items[langIdx * 2 + 1]} side="left" />
                );
              }
            }

            return (
              <FlipLeaf
                key={i}
                frontNode={frontNode}
                backNode={backNode}
                isTurned={isTurned}
                isActive={i === leafIndex}
                zIndex={zIndex}
                onNext={onNext}
                onPrev={onPrev}
                shouldReduceMotion={shouldReduceMotion}
              />
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
