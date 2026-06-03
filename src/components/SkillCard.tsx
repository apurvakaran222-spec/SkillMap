import { motion } from "motion/react";

interface SkillCardProps {
  key?: string;
  id: string;
  name: string;
  emoji: string;
  careerCount: number;
  isSelected: boolean;
  isMultiSelectMode: boolean;
  selectedCount: number;
  onClick: () => void;
  darkMode: boolean;
}

export default function SkillCard({
  id,
  name,
  emoji,
  careerCount,
  isSelected,
  isMultiSelectMode,
  selectedCount,
  onClick,
  darkMode,
}: SkillCardProps) {
  return (
    <motion.button
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`relative w-full text-left p-5 rounded-2xl border transition-all text-sm md:text-base flex flex-col justify-between h-36 cursor-pointer outline-none focus:ring-2 focus:ring-[#D8A7B1] ${
        isSelected
          ? darkMode
            ? "bg-[#3D2622] border-[#E5BCC5] text-white ring-2 ring-[#E5BCC5]/50 shadow-[0_0_20px_rgba(229,188,197,0.4)] border-b-4 border-b-[#E5BCC5]"
            : "bg-[#FFF8F0] border-[#D8A7B1] ring-2 ring-[#D8A7B1]/30 text-[#4A2C2A] shadow-[0_0_20px_rgba(216,167,177,0.4)] border-b-4 border-b-[#D8A7B1]"
          : darkMode
          ? "bg-[#2D1E1B] hover:bg-[#322320] hover:shadow-[0_0_15px_rgba(229,188,197,0.15)] border-amber-100/10 text-amber-100"
          : "bg-[#FFF8F0] hover:bg-white hover:shadow-[0_0_15px_rgba(216,167,177,0.25)] text-[#4A2C2A] border-[#4A2C2A]/10"
      }`}
    >
      {/* Icon/Emoji */}
      <div className="text-3.5xl filter drop-shadow-sm select-none">{emoji}</div>

      {/* Label and Statistics */}
      <div className="flex flex-col mt-2 select-none">
        <h3 className="font-extrabold font-sans text-sm md:text-base leading-snug tracking-tight text-[#3B2314] dark:text-[#F3D1B5] transition-all duration-300">
          {name}
        </h3>
        <p className="text-[10px] font-bold text-[#D8A7B1] dark:text-[#E5BCC5] uppercase tracking-wider mt-0.5 animate-pulse">
          {careerCount} Careers
        </p>
      </div>

      {/* Select States Overlays */}
      {isMultiSelectMode ? (
        <div className="absolute top-4 right-4">
          {isSelected ? (
            <div className="bg-[#D8A7B1] text-[#4A2C2A] text-xs font-black w-5 h-5 rounded-full flex items-center justify-center shadow-md border border-white">
              ✓
            </div>
          ) : (
            <div className={`w-5 h-5 rounded-full border-2 ${darkMode ? "border-amber-100/20" : "border-[#4A2C2A]/15 bg-white"}`} />
          )}
        </div>
      ) : isSelected ? (
        <div className="absolute top-4 right-4 text-accent-pink">
          <div className="w-2.5 h-2.5 rounded-full bg-[#D8A7B1] animate-ping absolute" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#D8A7B1] relative" />
        </div>
      ) : null}
    </motion.button>
  );
}
