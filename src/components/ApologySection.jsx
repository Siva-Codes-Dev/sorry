"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";

export default function ApologySection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="apology"
      className="scroll-mt-24 py-20 sm:py-28 px-4 sm:px-6 bg-gradient-to-b from-[#FCE4EC]/50 via-[#FFFFFF] to-[#E3F2FD]/50"
    >
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#455A64] mb-3">
            A Little Something From My Heart 💗
          </h2>
          <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-[#F8BBD0] to-[#BBDEFB]" />
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="glass-card rounded-3xl p-7 sm:p-11 md:p-12 relative overflow-hidden"
        >
          {/* Small animated heart illustration */}
          <div className="flex justify-center mb-6">
            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      scale: [1, 1.15, 1],
                    }
              }
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FCE4EC] to-[#E3F2FD] flex items-center justify-center shadow-sm border border-white"
            >
              <Heart size={28} className="text-[#EC8EAE] fill-[#EC8EAE]" />
            </motion.div>
          </div>

          <div className="space-y-5 text-base sm:text-lg leading-relaxed text-[#455A64] text-center font-normal">
            <p>
              My dearest Deepa, my sweet rosemilkeyyy, my adorable kitkateyyy —
              I know I made a mistake, and it breaks my heart to know that I was
              the reason behind your pain. You are the brightest part of my
              every day, and seeing you upset makes my whole world feel quiet
              and heavy.
            </p>
            <p>
              If I could turn back time and erase the moment I hurt you, I would
              do it in a heartbeat. Your smile is my favorite place to live, and
              your happiness means everything to me. I may not always be
              perfect, yet every beat of my heart belongs to you, Deepa.
            </p>
            <p className="italic text-[#455A64]/85">
              &ldquo;No matter how many storms come our way, my hand will always
              reach for yours, and my heart will always choose you.&rdquo;
            </p>
            <p className="font-semibold text-[#EC8EAE] text-lg sm:text-xl pt-2">
              Please hold my hand again and forgive me, Deepa. I am truly,
              deeply sorry. ❤️
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
