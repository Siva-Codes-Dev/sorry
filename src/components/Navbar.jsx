"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "apology", label: "My Apology" },
  { id: "languages", label: "100 Languages" },
  { id: "forgive-me", label: "Forgive Me" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPosition = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const section = document.getElementById(NAV_LINKS[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(NAV_LINKS[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto max-w-3xl rounded-full transition-all duration-300 ${
          scrolled
            ? "glass-card shadow-lg py-2.5 px-5"
            : "bg-white/55 backdrop-blur-md border border-white/70 py-3 px-5 shadow-sm"
        }`}
      >
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-2 text-[#455A64] font-serif font-semibold text-base sm:text-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EC8EAE] rounded-full px-1"
          >
            <Heart
              size={18}
              className="text-[#EC8EAE] fill-[#EC8EAE] animate-pulse"
            />
            <span>For You</span>
          </button>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-1.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(link.id)}
                    className={`relative px-4 py-1.5 rounded-full text-sm font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EC8EAE] ${
                      isActive
                        ? "text-[#455A64]"
                        : "text-[#455A64]/75 hover:text-[#455A64]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FCE4EC] to-[#E3F2FD] border border-[#F8BBD0]/60 -z-10"
                      />
                    )}
                    {link.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="md:hidden p-2 rounded-full text-[#455A64] hover:bg-[#FCE4EC]/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EC8EAE]"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {isOpen && (
            <motion.ul
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden mt-2 pt-2 border-t border-[#F8BBD0]/40 flex flex-col gap-1"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(link.id)}
                      className={`w-full text-left px-4 py-2.5 rounded-2xl text-sm font-semibold transition-colors ${
                        isActive
                          ? "bg-gradient-to-r from-[#FCE4EC] to-[#E3F2FD] text-[#455A64]"
                          : "text-[#455A64]/80 hover:bg-white/60"
                      }`}
                    >
                      {link.label}
                    </button>
                  </li>
                );
              })}
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
