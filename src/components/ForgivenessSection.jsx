"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";
import ForgivenessModal from "./ForgivenessModal";

export default function ForgivenessSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="forgive-me"
      className="scroll-mt-24 py-20 sm:py-28 px-4 sm:px-6 bg-gradient-to-b from-[#E3F2FD]/50 via-[#FFFFFF] to-[#FCE4EC]/60"
    >
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="glass-card rounded-3xl p-8 sm:p-12"
        >
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#FCE4EC] mb-6">
            <Heart size={26} className="text-[#EC8EAE] fill-[#EC8EAE]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#455A64] mb-4">
            One Last Thing, Deepa... ❤️
          </h2>

          <p className="text-base sm:text-lg text-[#455A64]/90 leading-relaxed mb-8">
            My sweet rosemilkeyyy &amp; kitkateyyy, if my apology could reach
            your heart in every language, I would say it a million times until
            you smiled again.
          </p>

          <motion.button
            type="button"
            onClick={() => setIsModalOpen(true)}
            whileHover={shouldReduceMotion ? {} : { scale: 1.05, y: -2 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.96 }}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-[#EC8EAE] to-[#F8BBD0] text-white font-semibold text-base sm:text-lg shadow-lg shadow-[#EC8EAE]/30 hover:shadow-xl hover:shadow-[#EC8EAE]/40 transition-shadow cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#EC8EAE]/40"
          >
            <span>Please Forgive Me, Deepa? 🥺</span>
          </motion.button>
        </motion.div>
      </div>

      <ForgivenessModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
}
