import { useState, useEffect } from "react";
import { Search, Sparkles, Flame, Moon, Sun, Menu, X } from "lucide-react";

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  donoPasandHai: boolean;
  setDonoPasandHai: (val: boolean) => void;
  trendingSearches: string[];
  onSearchSubmit?: (val: string) => void;
}

export default function Header({
  searchQuery,
  setSearchQuery,
  darkMode,
  setDarkMode,
  donoPasandHai,
  setDonoPasandHai,
  trendingSearches,
  onSearchSubmit,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  const placeholders = [
    "Search a skill...",
    "Search a career...",
    "What are you good at?...",
    "Explore your future...",
  ];

  // Rotate search placeholder every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="relative w-full py-10 px-4 md:px-8 border-b border-amber-900/10 dark:border-amber-100/10 transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* Navigation / Control Row */}
        <div className="w-full flex justify-between items-center mb-10 relative z-40">
          {/* Logo Brand */}
          <div className="flex flex-col">
            <h1 className="serif text-3xl md:text-4xl font-extrabold tracking-tight text-[#4A2C2A] dark:text-amber-50">
              SkillMap
            </h1>
            <p className="sans text-xs uppercase tracking-[0.2em] font-semibold text-[#D8A7B1] dark:text-[#E5BCC5] mt-1">
              Discover Your Path
            </p>
          </div>

          {/* Controls - Desktop Row */}
          <div className="hidden md:flex items-center gap-4">
            {/* Combo Toggle Button */}
            <button
              onClick={() => setDonoPasandHai(!donoPasandHai)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold border transition-all duration-350 shadow-sm outline-none focus:ring-2 focus:ring-[#D8A7B1] cursor-pointer ${
                donoPasandHai
                  ? "bg-[#D8A7B1]/25 text-[#4A2C2A] border-[#D8A7B1] dark:text-[#E5BCC5] dark:border-[#E5BCC5]"
                  : "bg-[#FFF8F0] text-[#4A2C2A] border-[#4A2C2A]/10 hover:bg-[#D8A7B1]/10 dark:bg-[#2D1E1B] dark:text-amber-100 dark:border-amber-100/10 dark:hover:bg-[#2F2321]"
              }`}
              title="Select 2 skills to explore combined intersection pathways!"
            >
              <Sparkles className="w-3.5 h-3.5 text-pink-600 dark:text-pink-400 animate-pulse fill-[#D8A7B1]/30" />
              <span>Multi-Skill Mode</span>
              <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold ${donoPasandHai ? "bg-pink-600 text-white" : "bg-neutral-200 dark:bg-amber-950/50 text-[#4A2C2A] dark:text-amber-300"}`}>
                {donoPasandHai ? "ON" : "OFF"}
              </span>
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-full border transition-all bg-[#FFF8F0] border-b-2 border-b-[#D8A7B1]/60 text-[#4A2C2A] border-[#4A2C2A]/10 hover:bg-[#D8A7B1]/10 dark:bg-[#2D1E1B] dark:text-[#E5BCC5] dark:border-amber-100/10 dark:hover:bg-[#2F2321] cursor-pointer"
              aria-label="Toggle Dark Mode Theme"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-slate-800" />}
            </button>
          </div>

          {/* Hamburger Menu - Mobile Trigger */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full border bg-[#FFF8F0] border-[#4A2C2A]/15 text-[#4A2C2A] dark:bg-[#2D1E1B] dark:text-[#E5BCC5] dark:border-amber-100/10"
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5 text-amber-300" /> : <Moon className="w-3.5 h-3.5 text-slate-800" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full border bg-[#FFF8F0] border-[#4A2C2A]/15 text-[#4A2C2A] dark:bg-[#2D1E1B] dark:text-amber-100 dark:border-amber-100/10"
              aria-label="Open Navigation List Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel Dropdown */}
        {mobileMenuOpen && (
          <div className="absolute top-[80px] left-0 w-full bg-[#FFF8F0] dark:bg-[#201511] border-b border-[#4A2C2A]/10 dark:border-amber-100/10 py-5 px-6 flex flex-col gap-4 z-30 shadow-lg md:hidden">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">Settings & Filters</span>
              <button onClick={() => setMobileMenuOpen(false)} className="text-xs font-bold text-accent-pink-dark">Close</button>
            </div>
            {/* Multi-Skill Mode */}
            <button
              onClick={() => {
                setDonoPasandHai(!donoPasandHai);
                setMobileMenuOpen(false);
              }}
              className={`flex items-center justify-between w-full p-3 rounded-xl border text-xs font-bold transition-all ${
                donoPasandHai
                  ? "bg-[#D8A7B1]/15 text-[#4A2C2A] border-[#D8A7B1] dark:text-[#E5BCC5]"
                  : "bg-white text-[#4A2C2A] border-amber-950/10 dark:bg-[#2D1E1B] dark:text-amber-100"
              }`}
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-pink-600 animate-pulse" />
                <span>Multi-Skill Combination Mode</span>
              </div>
              <span className="bg-[#D8A7B1] text-white px-2 py-0.5 rounded text-[10px]">
                {donoPasandHai ? "ACTIVE" : "TURN ON"}
              </span>
            </button>
          </div>
        )}

        {/* Hero Copy */}
        <div className="text-center w-full max-w-3xl mt-4">
          <p className="sans text-xs uppercase tracking-[0.25em] font-bold text-[#D8A7B1] dark:text-[#E5BCC5] mb-2 leading-none">
            Find Your Future Career
          </p>
          <h2 className="serif text-4xl md:text-6xl font-extrabold text-[#3B2314] dark:text-[#F3D1B5] drop-shadow-[0_2px_10px_rgba(59,35,20,0.15)] dark:drop-shadow-[0_0_24px_rgba(243,209,181,0.35)] tracking-tight leading-tight mb-4 transition-all duration-300">
            Select your skill, explore careers built for you — not just marks.
          </h2>
          <p className="sans text-sm md:text-base leading-relaxed text-[#4A2C2A]/80 dark:text-[#D5C2B5] max-w-xl mx-auto">
            Forget peer pressure and standard marks grids. Explore realistic step-by-step roadmaps, real salaries, and free online starting resources in India!
          </p>
        </div>

        {/* Dynamic Search Bar Component */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (onSearchSubmit) {
              onSearchSubmit(searchQuery);
            }
          }}
          className="mt-8 w-full max-w-xl relative flex justify-center"
        >
          <div className="relative shadow-md rounded-2xl w-full select-none">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={placeholders[placeholderIndex]}
              className={`w-full py-4 pl-12 pr-12 text-sm md:text-base rounded-2xl border-2 border-b-4 border-b-[#D8A7B1]/40 focus:outline-none focus:ring-2 focus:ring-[#D8A7B1] transition-all font-medium ${
                darkMode
                  ? "bg-[#2D1E1B] text-[#F9F3EE] placeholder-stone-400 border-amber-100/10"
                  : "bg-[#FFF8F0] text-[#4A2C2A] placeholder-stone-400 border-[#4A2C2A]/10"
              }`}
            />
            <button
              type="submit"
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-transparent border-none p-0 focus:outline-none cursor-pointer hover:scale-110 active:scale-95 transition-transform"
              aria-label="Submit search query"
            >
              <Search className="w-5 h-5 text-accent-pink" />
            </button>
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-[#D8A7B1] hover:text-[#4A2C2A] dark:hover:text-white cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </form>

        {/* Trending Careers Section Chips */}
        <div className="mt-6 flex flex-wrap justify-center items-center gap-2 text-xs px-2 select-none">
          <span className="font-bold flex items-center gap-1 text-[#4A2C2A] dark:text-amber-200 uppercase tracking-wider text-[10px]">
            <Flame className="w-3.5 h-3.5 text-orange-500 fill-orange-500 animate-pulse" /> Trending Paths:
          </span>
          {trendingSearches.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => {
                setSearchQuery(term);
                if (onSearchSubmit) {
                  onSearchSubmit(term);
                }
              }}
              className={`px-3 py-1.5 rounded-full border font-semibold transition-all duration-200 cursor-pointer ${
                searchQuery.toLowerCase() === term.toLowerCase()
                  ? "bg-[#D8A7B1] text-white border-[#D8A7B1]"
                  : darkMode
                  ? "bg-[#2D1E1B] hover:bg-[#3D2E2B] text-[#E5BCC5] border-amber-100/10"
                  : "bg-[#FFF8F0] hover:bg-[#FFFDFB] hover:scale-105 active:scale-95 text-[#4A2C2A] border-[#4A2C2A]/10"
              }`}
            >
              {term}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
