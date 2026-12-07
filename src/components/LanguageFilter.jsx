"use client";

const CATEGORIES = [
  { label: "All Languages", value: "All" },
  { label: "Indian Languages", value: "Indian" },
  { label: "Asian Languages", value: "Asian" },
  { label: "European Languages", value: "European" },
  { label: "Other Languages", value: "Other" },
];

export default function LanguageFilter({ selectedRegion, onSelectRegion }) {
  return (
    <div
      role="tablist"
      aria-label="Filter languages by region"
      className="flex items-center md:justify-center gap-2 sm:gap-2.5 flex-nowrap md:flex-wrap overflow-x-auto md:overflow-visible snap-x snap-proximity whitespace-nowrap px-4 md:px-0 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {CATEGORIES.map((category) => {
        const isActive = selectedRegion === category.value;
        return (
          <button
            key={category.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectRegion(category.value)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EC8EAE] ${
              isActive
                ? "bg-gradient-to-r from-[#EC8EAE] to-[#F8BBD0] text-white shadow-md shadow-[#EC8EAE]/25"
                : "bg-white/80 text-[#455A64] border border-[#BBDEFB]/60 hover:bg-[#FCE4EC]/70"
            }`}
          >
            {category.label}
          </button>
        );
      })}
    </div>
  );
}
