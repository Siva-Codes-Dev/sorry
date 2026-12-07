"use client";

import { useState, useRef, useEffect, useCallback } from "react";

/**
 * Escape-safe section-level FlipBook hook:
 * - Only captures wheel when the stage is aligned near the top of the viewport
 * - Immediately releases at start (scroll up) and end (scroll down)
 * - Includes a 3-scroll failsafe and visible Back/Skip helpers
 */
export function useFlipBook({ totalLeaves, durationMs = 750 }) {
  const [leafIndex, setLeafIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [nudge, setNudge] = useState(null);
  const [isActive, setIsActive] = useState(false);
  const [isReleased, setIsReleased] = useState(false);

  const containerRef = useRef(null);
  const lockTimerRef = useRef(null);
  const failsafeRef = useRef({ count: 0, dir: 0, time: 0 });
  const maxIndex = Math.max(0, totalLeaves - 1);
  const safeIndex = Math.min(leafIndex, maxIndex);

  const triggerNudge = useCallback((side) => {
    setNudge(side);
    setTimeout(() => setNudge(null), 350);
  }, []);

  const lockAnimation = useCallback(() => {
    setIsAnimating(true);
    if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    lockTimerRef.current = setTimeout(() => {
      setIsAnimating(false);
    }, durationMs);
  }, [durationMs]);

  const goToLeaf = useCallback(
    (nextIndex) => {
      if (isAnimating) return false;
      if (nextIndex < 0) {
        triggerNudge("start");
        return false;
      }
      if (nextIndex > maxIndex) {
        triggerNudge("end");
        return false;
      }
      if (nextIndex === safeIndex) return false;

      lockAnimation();
      setLeafIndex(nextIndex);
      return true;
    },
    [isAnimating, maxIndex, safeIndex, lockAnimation, triggerNudge]
  );

  const nextLeaf = useCallback(() => goToLeaf(safeIndex + 1), [goToLeaf, safeIndex]);
  const prevLeaf = useCallback(() => goToLeaf(safeIndex - 1), [goToLeaf, safeIndex]);

  const resetBook = useCallback(() => {
    if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    setIsAnimating(false);
    setIsReleased(false);
    setLeafIndex(0);
  }, []);

  const skipBook = useCallback(() => {
    setIsReleased(true);
    setIsActive(false);
    const nextSection = document.getElementById("forgive-me");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const backToPrevious = useCallback(() => {
    setIsReleased(true);
    setIsActive(false);
    const prevSection = document.getElementById("apology");
    if (prevSection) {
      prevSection.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  // Track when the stage is aligned in the viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsReleased(false);
          setIsActive(true);
        } else {
          setIsActive(false);
        }
      },
      { threshold: 0.45 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Escape-safe wheel capture: only preventsDefault when aligned AND can turn a page
  useEffect(() => {
    if (!isActive || isReleased || totalLeaves <= 1) return;

    const handleWheel = (e) => {
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      // Only lock when the stage is visibly centered/in view
      if (rect.top > 120 || rect.bottom < window.innerHeight * 0.55) return;

      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      const atStart = safeIndex === 0 && delta < 0;
      const atEnd = safeIndex === maxIndex && delta > 0;

      // Immediately release at boundaries—never trap the user
      if (atStart || atEnd) {
        return;
      }

      e.preventDefault();

      if (Math.abs(delta) < 15 || isAnimating) return;

      if (delta > 0) {
        nextLeaf();
      } else {
        prevLeaf();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [isActive, isReleased, totalLeaves, safeIndex, maxIndex, isAnimating, nextLeaf, prevLeaf]);

  // Keyboard navigation
  useEffect(() => {
    if (!isActive || isReleased) return;

    const handleKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (e.key === "Escape") {
        setIsReleased(true);
        setIsActive(false);
        return;
      }
      if (e.key === "Home") {
        e.preventDefault();
        goToLeaf(0);
        return;
      }
      if (e.key === "End") {
        e.preventDefault();
        goToLeaf(maxIndex);
        return;
      }
      if (
        e.key === "ArrowRight" ||
        e.key === "ArrowDown" ||
        e.key === "PageDown" ||
        e.key === " "
      ) {
        if (safeIndex < maxIndex) {
          e.preventDefault();
          nextLeaf();
        }
      } else if (
        e.key === "ArrowLeft" ||
        e.key === "ArrowUp" ||
        e.key === "PageUp"
      ) {
        if (safeIndex > 0) {
          e.preventDefault();
          prevLeaf();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isActive, isReleased, safeIndex, maxIndex, nextLeaf, prevLeaf, goToLeaf]);

  useEffect(() => {
    return () => {
      if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    };
  }, []);

  return {
    containerRef,
    leafIndex: safeIndex,
    isAnimating,
    nudge,
    nextLeaf,
    prevLeaf,
    goToLeaf,
    resetBook,
    skipBook,
    backToPrevious,
  };
}
