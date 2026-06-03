import { Share2, ArrowRight, TrendingUp, Clock } from "lucide-react";
import { Career } from "../types";
import { motion } from "motion/react";

interface CareerCardProps {
  career: Career;
  onExplore: () => void;
  onShare: (e: any) => void;
  darkMode: boolean;
}

export default function CareerCard({ career, onExplore, onShare, darkMode }: CareerCardProps) {
  // Map difficulty level to Growth and specific color styles
  const getGrowthLabel = (level: "Easy" | "Medium" | "Hard") => {
    switch (level) {
      case "Easy":
        return { label: "Stable Growth", bg: "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 border-emerald-200/50" };
      case "Medium":
        return { label: "Medium Growth", bg: "bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300 border-amber-200/50" };
      case "Hard":
        return { label: "High Growth ⚡", bg: "bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 border-rose-200/50" };
      default:
        return { label: "Stable Growth", bg: "bg-neutral-50 dark:bg-[#2D1E1B] text-neutral-600 dark:text-stone-300 border-stone-200/50" };
    }
  };

  const growth = getGrowthLabel(career.difficulty);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.25 }}
      className={`relative p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between min-h-[240px] group overflow-hidden ${
        darkMode
          ? "bg-[#2D1E1B] hover:bg-[#352522] border-amber-100/10 hover:shadow-[0_4px_20px_rgba(229,188,197,0.15)]"
          : "bg-[#FFF8F0] hover:bg-white border-[#4A2C2A]/10 hover:shadow-[0_4px_20px_rgba(216,167,177,0.2)]"
      }`}
    >
      {/* Dynamic Aesthetic Background Burst */}
      <div className="absolute -right-4 -top-4 w-16 h-16 bg-[#D8A7B1] opacity-10 dark:opacity-25 rounded-full group-hover:scale-175 transition-transform duration-500 pointer-events-none" />

      <div>
        {/* Title and Share Action */}
        <div className="flex justify-between items-start mb-2.5 relative z-10 w-full">
          <h4 className={`serif text-lg md:text-xl font-bold leading-snug pr-4 ${darkMode ? "text-white" : "text-[#4A2C2A]"}`}>
            {career.title}
          </h4>
          <button
            onClick={onShare}
            className={`p-1.5 rounded-full border transition-all duration-200 shrink-0 select-none ${
              darkMode
                ? "bg-[#201511] text-[#E5BCC5] border-amber-100/10 hover:text-white hover:bg-neutral-800"
                : "bg-white text-neutral-500 border-stone-200 hover:text-[#4A2C2A] hover:bg-neutral-50"
            }`}
            title="Copy & Share Path Connection"
          >
            <Share2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Description line */}
        <p className={`sans text-xs md:text-sm line-clamp-2 leading-relaxed mb-4 ${darkMode ? "text-stone-300" : "text-[#4A2C2A]/80"}`}>
          {career.description}
        </p>
      </div>

      <div className="relative z-10 w-full mt-auto">
        {/* Dynamic Badges Block */}
        <div className="flex flex-wrap items-center gap-1.5 mb-4">
          {/* Growth Badge */}
          <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border uppercase tracking-wider flex items-center gap-1 ${growth.bg}`}>
            <TrendingUp className="w-2.5 h-2.5" />
            <span>{growth.label}</span>
          </span>

          {/* Learn Duration / Time to get started */}
          <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border uppercase tracking-wider flex items-center gap-1 ${
            darkMode ? "bg-amber-950/20 text-amber-200 border-amber-100/10" : "bg-stone-50 text-[#4A2C2A] border-stone-200/50"
          }`}>
            <Clock className="w-2.5 h-2.5" />
            <span>{career.timeNeeded}</span>
          </span>
        </div>

        {/* Footer Metrics Row: Salary & Action CTA */}
        <div className="flex justify-between items-center border-t border-[#4A2C2A]/5 dark:border-amber-100/5 pt-3 w-full">
          {/* Salary estimation */}
          <div className="flex flex-col">
            <span className="text-[9px] uppercase font-bold tracking-widest text-stone-400">Salary Range (India)</span>
            <span className="sans text-xs md:text-sm font-black text-[#D8A7B1] dark:text-[#E5BCC5] tracking-tight">
              {career.salaryMin} — {career.salaryMax}
            </span>
          </div>

          {/* Explore action button */}
          <button
            onClick={onExplore}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-all pointer-events-auto cursor-pointer ${
              darkMode
                ? "bg-[#E5BCC5] hover:bg-[#D8A7B1] text-[#2D1E1B] shadow-sm active:scale-95"
                : "bg-[#D8A7B1] hover:bg-[#C28E99] text-white shadow-sm active:scale-95"
            }`}
          >
            <span>Explore Path</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
