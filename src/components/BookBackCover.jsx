"use client";

import { Heart } from "lucide-react";

export default function BookBackCover() {
  return (
    <div
      className="relative w-full h-full rounded-l-2xl rounded-r-md bg-gradient-to-br from-[#E3F2FD] via-[#FCE4EC] to-[#F8BBD0] shadow-2xl overflow-hidden flex flex-col items-center justify-center p-6 sm:p-8 text-center select-none"
      style={{
        backgroundImage:
          "radial-gradient(rgba(255,255,255,0.45) 1px, transparent 1px)",
        backgroundSize: "12px 12px",
      }}
    >
      {/* 16px Inset Gold Foil Border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-xl border border-[#D4AF37]/55"
      />

      <div className="relative z-10 flex flex-col items-center">
        <div className="w-14 h-14 rounded-full bg-white/85 shadow-md flex items-center justify-center mb-4">
          <Heart size={26} className="text-[#EC8EAE] fill-[#EC8EAE]" />
        </div>
        <h3 className="font-serif italic text-2xl sm:text-3xl font-bold text-[#455A64] mb-2">
          The End 💗
        </h3>
        <p className="text-sm text-[#455A64]/80 italic max-w-[220px]">
          With all my love, always. Thank you for reading my heart.
        </p>
      </div>
    </div>
  );
}
