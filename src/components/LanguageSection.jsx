"use client";

import { useState, useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { LANGUAGES } from "@/data/languages";
import { useFlipBook } from "@/hooks/useFlipBook";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import LanguageSearch from "./LanguageSearch";
import LanguageFilter from "./LanguageFilter";
import FlipBook from "./FlipBook";

export default function LanguageSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("All");
  const shouldReduceMotion = useReducedMotion();

  const filteredLanguages = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return LANGUAGES.filter((item) => {
      const matchesRegion =
        selectedRegion === "All" || item.region === selectedRegion;
      if (!matchesRegion) return false;
      if (!query) return true;
      return (
        item.language.toLowerCase().includes(query) ||
        item.nativeText.toLowerCase().includes(query) ||
        item.pronunciation.toLowerCase().includes(query)
      );
    });
  }, [searchQuery, selectedRegion]);

  const isMobile = useMediaQuery("(max-width: 767px)");
  const languageLeaves = isMobile
    ? filteredLanguages.length
    : Math.max(1, Math.ceil(filteredLanguages.length / 2));
  const totalLeaves = languageLeaves + 2; // +1 Front Cover, +1 Back Cover

  const {
    containerRef,
    leafIndex,
    nudge,
    nextLeaf,
    prevLeaf,
    resetBook,
    skipBook,
    backToPrevious,
  } = useFlipBook({
    totalLeaves,
    durationMs: 750,
  });

  const isClosedFront = leafIndex === 0;
  const isClosedBack = leafIndex >= totalLeaves - 1;
  const currentStartPage = isMobile
    ? Math.max(1, leafIndex)
    : Math.max(1, (leafIndex - 1) * 2 + 1);
  const progressPercent =
    totalLeaves > 1 ? (leafIndex / (totalLeaves - 1)) * 100 : 100;

  return (
    <section
      id="languages"
      className="scroll-mt-20 relative bg-gradient-to-b from-[#E3F2FD]/50 via-[#FCE4EC]/35 to-[#E3F2FD]/50 overflow-x-clip"
    >
      {/* Intro Header (scrolls naturally above the pinned book stage) */}
      <div className="pt-24 sm:pt-28 pb-6 px-4 sm:px-6 max-w-5xl mx-auto text-center">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#EC8EAE] mb-1">
            Every Word From My Soul
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#455A64] mb-2">
            100 Letters of &ldquo;I&apos;m Sorry&rdquo; 💌
          </h2>
          <p className="text-sm sm:text-base text-[#455A64]/85 max-w-2xl mx-auto leading-relaxed">
            If I could gather every gentle word in the world to mend your heart,
            I would whisper each one to you until you smiled again.
          </p>
        </motion.div>
      </div>

      {/* Pinned 100svh Book Stage */}
      <div
        ref={containerRef}
        className="h-[100svh] flex flex-col justify-center pt-[76px] sm:pt-[84px] pb-[calc(env(safe-area-inset-bottom)+16px)] px-4 sm:px-6 max-w-5xl mx-auto overscroll-none"
      >
        {/* Search & Filter Controls */}
        <div className="space-y-2.5 mb-3">
          <LanguageSearch
            searchQuery={searchQuery}
            onSearchChange={(val) => {
              setSearchQuery(val);
              resetBook();
            }}
          />
          <LanguageFilter
            selectedRegion={selectedRegion}
            onSelectRegion={(region) => {
              setSelectedRegion(region);
              resetBook();
            }}
          />
        </div>

        {/* 3D FlipBook Stage */}
        {filteredLanguages.length > 0 ? (
          <div className="touch-none overscroll-contain py-1">
            <FlipBook
              items={filteredLanguages}
              leafIndex={leafIndex}
              nudge={nudge}
              onNext={nextLeaf}
              onPrev={prevLeaf}
              isMobile={isMobile}
            />

            {/* Synchronized Counter, Progress & Accessibility Skip */}
            <div className="mt-6 flex flex-col items-center gap-2 text-center">
              <p className="font-serif text-sm sm:text-base font-bold text-[#455A64]">
                {isClosedFront
                  ? "Cover"
                  : isClosedBack
                  ? "The End 💗"
                  : `${String(currentStartPage).padStart(2, "0")} / ${String(
                      filteredLanguages.length
                    ).padStart(2, "0")}`}
              </p>

              {/* Thin Progress Bar */}
              <div className="w-full max-w-xs h-1.5 rounded-full bg-white/75 overflow-hidden border border-[#F8BBD0]/50">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#EC8EAE] to-[#BBDEFB] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {isClosedBack ? (
                <p className="text-xs font-semibold text-[#EC8EAE]">
                  Last page, scroll again to continue 💗
                </p>
              ) : !isClosedFront ? (
                <p className="text-xs text-[#455A64]/75 max-w-xs mx-auto leading-snug">
                  {isMobile
                    ? "Swipe or tap the edges to turn pages 💗"
                    : "Scroll, drag a page corner, or use ← → keys to turn pages 📖❤️"}
                </p>
              ) : null}

              <div className="flex items-center justify-center gap-5 mt-1">
                <button
                  type="button"
                  onClick={backToPrevious}
                  className="text-[11px] font-semibold text-[#455A64]/60 hover:text-[#EC8EAE] underline underline-offset-2 transition-colors cursor-pointer"
                >
                  ↑ Back
                </button>
                <button
                  type="button"
                  onClick={skipBook}
                  className="text-[11px] font-semibold text-[#455A64]/60 hover:text-[#EC8EAE] underline underline-offset-2 transition-colors cursor-pointer"
                >
                  Skip book ↓
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-14 glass-card rounded-3xl max-w-md mx-auto">
            <p className="text-base sm:text-lg font-semibold text-[#455A64] mb-2">
              No matching languages found
            </p>
            <p className="text-sm text-[#455A64]/75 mb-4">
              Try clearing your search or selecting &ldquo;All Languages&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedRegion("All");
                resetBook();
              }}
              className="px-5 py-2 rounded-full bg-[#EC8EAE] text-white text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
            >
              Show All 100 Languages
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
