"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";
import FloatingHearts from "./FloatingHearts";

export default function FinalSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <footer className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden bg-gradient-to-br from-[#FCE4EC] via-[#E3F2FD] to-[#F8BBD0] animate-gradient-slow">
      <FloatingHearts />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            animate={shouldReduceMotion ? {} : { scale: [1, 1.12, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="w-20 h-20 mx-auto mb-8 rounded-full glass-card soft-glow flex items-center justify-center"
          >
            <Heart size={38} className="text-[#EC8EAE] fill-[#EC8EAE]" />
          </motion.div>

          <p className="font-serif text-xl sm:text-2xl md:text-3xl text-[#455A64] leading-relaxed mb-4">
            100 Languages.
            <br />
            100 Ways.
            <br />
            But Only One Heart That Truly Says...
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#EC8EAE] tracking-wide mb-8">
            I&apos;M SORRY, DEEPA. ❤️
          </h2>

          <p className="text-base sm:text-lg font-medium text-[#455A64]/85">
            Forever yours, my rosemilkeyyy &amp; kitkateyyy. With all my love,
            always. 💗
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
