"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Heart, ArrowDown } from "lucide-react";
import FloatingHearts from "./FloatingHearts";

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  const handleScrollToApology = () => {
    const el = document.getElementById("apology");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 pt-24 pb-16 overflow-hidden bg-gradient-to-br from-[#FCE4EC] via-[#E3F2FD] to-[#F8BBD0] animate-gradient-slow"
    >
      <FloatingHearts />

      {/* Soft decorative blurred orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#F8BBD0]/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#BBDEFB]/45 blur-3xl"
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Glowing Heart Illustration */}
        <motion.div
          initial={shouldReduceMotion ? false : { scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="inline-flex items-center justify-center mb-8"
        >
          <motion.div
            animate={
              shouldReduceMotion
                ? {}
                : {
                    scale: [1, 1.08, 1],
                  }
            }
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full glass-card soft-glow flex items-center justify-center"
          >
            <Heart
              size={48}
              className="text-[#EC8EAE] fill-[#EC8EAE] drop-shadow-sm"
            />
          </motion.div>
        </motion.div>

        <motion.h1
          initial={shouldReduceMotion ? false : { y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-[#455A64] tracking-tight leading-tight mb-5"
        >
          Hey Deepa... ❤️
        </motion.h1>

        <motion.p
          initial={shouldReduceMotion ? false : { y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-xl sm:text-2xl font-semibold text-[#EC8EAE] mb-5"
        >
          My sweet rosemilkeyyy &amp; kitkateyyy, I&apos;m truly sorry.
        </motion.p>

        <motion.p
          initial={shouldReduceMotion ? false : { y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="text-base sm:text-lg text-[#455A64]/90 max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Sometimes words are not enough to express how much you mean to me,
          Deepa. Even a thousand apologies wouldn&apos;t be enough for hurting
          your gentle heart—so I wrote these three little words in 100
          different languages, just for you.
        </motion.p>

        <motion.div
          initial={shouldReduceMotion ? false : { y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          <motion.button
            type="button"
            onClick={handleScrollToApology}
            whileHover={shouldReduceMotion ? {} : { scale: 1.04, y: -2 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#EC8EAE] to-[#F8BBD0] text-white font-semibold text-base sm:text-lg shadow-lg shadow-[#EC8EAE]/30 hover:shadow-xl hover:shadow-[#EC8EAE]/40 transition-shadow cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#EC8EAE]/40"
          >
            <span>Open My Heart ❤️</span>
            <ArrowDown size={18} className="animate-bounce" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
