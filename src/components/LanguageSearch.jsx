"use client";

import { Search, X } from "lucide-react";

export default function LanguageSearch({ searchQuery, onSearchChange }) {
  return (
    <div className="relative w-full max-w-md mx-auto">
      <Search
        size={18}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#455A64]/60 pointer-events-none"
      />
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search language or pronunciation..."
        aria-label="Search languages"
        className="w-full pl-11 pr-10 py-3 rounded-full bg-white/85 backdrop-blur-md border border-[#F8BBD0]/70 text-[#455A64] placeholder:text-[#455A64]/50 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#EC8EAE] transition-all text-sm sm:text-base"
      />
      {searchQuery && (
        <button
          type="button"
          onClick={() => onSearchChange("")}
          aria-label="Clear search"
          className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#455A64]/60 hover:text-[#455A64] hover:bg-[#FCE4EC] transition-colors"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
