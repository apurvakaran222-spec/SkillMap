import { X, Clock, Award, Briefcase, HelpCircle, BookOpen, User, Sparkles, AlertCircle, Share2, Clipboard, Check } from "lucide-react";
import { Career } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

interface CareerModalProps {
  career: Career;
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
}

export default function CareerModal({ career, isOpen, onClose, darkMode }: CareerModalProps) {
  const [parentMode, setParentMode] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  if (!isOpen) return null;

  // Copy roadmap as text to clipboard
  const handleCopyRoadmap = () => {
    const roadmapSteps = career.roadmap.map((step, idx) => `Step ${idx + 1}: ${step}`).join("\n");
    const shareText = `📚 *SkillMap Career Path: ${career.title}* 📚\n\n🎯 Overview: ${career.description}\n\n⏱️ Time to learn: ${career.timeNeeded}\n\n💰 Fresher Salary: ${career.fresherSalary}\n📈 3 Years Salary: ${career.threeYearsSalary}\n🔥 5+ Years Salary: ${career.fiveYearsSalary}\n🤝 Freelance Potential: ${career.freelancePotential}\n\n📍 ROADMAP:\n${roadmapSteps}\n\n🌟 Indian Role Model: ${career.indianExample}\n\n📖 Free Resource to start today: ${career.freeResourceName} (${career.freeResourceUrl})\n\nExplore interactive steps on SkillMap: ${window.location.origin}`;
    
    navigator.clipboard.writeText(shareText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop glass overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-neutral-900/75 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ type: "spring", damping: 25, stiffness: 350 }}
          className={`relative max-w-2xl w-full h-[85vh] overflow-y-auto rounded-3xl z-10 shadow-2xl flex flex-col transition-colors duration-300 scrollbar-hide border ${
            darkMode
              ? "bg-[#201511] border-amber-900/30 text-[#F9F3EE]"
              : "bg-[#FFFDFB] border-[#4A2C2A]/10 text-[#4A2C2A]"
          }`}
        >
          {/* Top Status Banner */}
          <div
            className={`py-3 px-6 text-center text-xs font-bold tracking-wider flex items-center justify-center gap-2 transition-all ${
              parentMode
                ? "bg-amber-700 text-[#FFF8F0]"
                : darkMode
                ? "bg-[#2D1E1B] text-[#E5BCC5]"
                : "bg-[#D8A7B1]/20 text-[#4A2C2A] border-b border-[#D8A7B1]/10"
            }`}
          >
            {parentMode ? (
              <>
                <Award className="w-3.5 h-3.5 text-[#FFF8F0] animate-bounce" />
                <span className="uppercase tracking-widest">Parent Reassurance Mode (ACTIVE)</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5 text-[#D8A7B1] animate-pulse" />
                <span className="uppercase tracking-widest">Interactive Career Roadmap Map</span>
              </>
            )}
          </div>

          {/* Header Block */}
          <div className="p-6 md:p-8 pb-4 relative border-b border-amber-900/10 dark:border-amber-100/10">
            {/* Absolute close button */}
            <button
              onClick={onClose}
              className={`absolute top-6 right-6 p-2 rounded-full border transition-all ${
                darkMode
                  ? "bg-[#2D1E1B] text-[#E5BCC5] border-amber-100/10 hover:text-white"
                  : "bg-white text-neutral-500 border-stone-200 hover:text-[#4A2C2A] hover:bg-[#FFF8F0]"
              }`}
            >
              <X className="w-4 h-4" />
            </button>

            {/* Parent Mode Slider Option */}
            <div className="mb-5 pr-12 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#D8A7B1] dark:text-[#E5BCC5]">
                Parent mode controls
              </span>
              <label className="relative inline-flex items-center cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={parentMode}
                  onChange={(e) => setParentMode(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-stone-300 dark:bg-stone-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-600"></div>
                <span className="ml-2 py-0.5 px-3 rounded-full bg-stone-100 dark:bg-[#2D1E1B] text-[11px] font-bold text-[#4A2C2A] dark:text-amber-100 transition-all border border-stone-200 dark:border-amber-100/5">
                  {parentMode ? "👨‍👩‍👦 Show Parent View (ON)" : "Student View"}
                </span>
              </label>
            </div>

            {/* Headline and Topic */}
            <h2 className="serif text-3xl md:text-4xl font-extrabold tracking-tight text-[#3B2314] dark:text-[#F3D1B5] drop-shadow-[0_2px_8px_rgba(59,35,20,0.12)] dark:drop-shadow-[0_0_16px_rgba(243,209,181,0.3)] pr-10 mb-2 transition-all duration-300">
              {career.title}
            </h2>
            <p className={`sans text-xs uppercase tracking-widest leading-none font-bold ${
              darkMode ? "text-stone-400" : "text-stone-500"
            }`}>
              {parentMode ? "Reassuring Parent Guidelines Summary" : "Complete learning journey outline"}
            </p>
          </div>

          {/* Modal Content Details */}
          <div className="p-6 md:p-8 space-y-6 flex-1">
            
            {/* Reassuring Parent Panel */}
            {parentMode && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-5 rounded-2xl border-l-4 shadow-sm transition-all text-left ${
                  darkMode
                    ? "bg-[#3D261C] border-[#D8A7B1] text-amber-100"
                    : "bg-[#FFF9F2] border-amber-600 text-[#4A2C2A]"
                }`}
              >
                <div className="flex gap-2 items-center mb-2">
                  <AlertCircle className="w-4 h-4 text-amber-600" />
                  <h4 className="sans text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-[#E5BCC5]">
                    Parent Advisory Perspective
                  </h4>
                </div>
                <p className="sans text-sm md:text-base leading-relaxed font-semibold">
                  {career.parentModeText}
                </p>
              </motion.div>
            )}

            {/* Overview Detail Category */}
            <div className="space-y-2">
              <h3 className="text-xs uppercase tracking-widest font-black text-[#8C6239] dark:text-[#E6D4C5] flex items-center gap-1.5 select-none transition-all duration-300">
                <HelpCircle className="w-4 h-4 text-accent-pink" />
                <span>[Overview] — Day-to-Day Activity</span>
              </h3>
              <p className={`sans text-sm md:text-base leading-relaxed ${darkMode ? "text-stone-200" : "text-[#4A2C2A]"}`}>
                {career.whatIsIt}
              </p>
            </div>

            {/* Numbers That Matter Panel */}
            <div className="space-y-3 pt-2">
              <h3 className="text-xs uppercase tracking-widest font-black text-[#8C6239] dark:text-[#E6D4C5] flex items-center gap-1.5 select-none transition-all duration-300">
                <Briefcase className="w-4 h-4 text-accent-pink" />
                <span>[Numbers That Matter]</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className={`p-4 rounded-xl border ${darkMode ? "bg-amber-950/10 border-amber-100/5" : "bg-[#FFF8F0] border-[#4A2C2A]/10"}`}>
                  <span className="text-[9px] uppercase font-bold tracking-wider text-stone-400 block mb-0.5">Fresher starting salary</span>
                  <p className="sans text-sm md:text-base font-black text-emerald-600 tracking-tight">{career.fresherSalary}</p>
                </div>

                <div className={`p-4 rounded-xl border ${darkMode ? "bg-amber-950/10 border-amber-100/5" : "bg-[#FFF8F0] border-[#4A2C2A]/10"}`}>
                  <span className="text-[9px] uppercase font-bold tracking-wider text-stone-400 block mb-0.5">3 Years Experience</span>
                  <p className="sans text-sm md:text-base font-black text-[#D8A7B1] dark:text-[#E5BCC5] tracking-tight">{career.threeYearsSalary}</p>
                </div>

                <div className={`p-4 rounded-xl border ${darkMode ? "bg-amber-950/10 border-amber-100/5" : "bg-[#FFF8F0] border-[#4A2C2A]/10"}`}>
                  <span className="text-[9px] uppercase font-bold tracking-wider text-stone-400 block mb-0.5">5+ Years / Senior</span>
                  <p className="sans text-sm md:text-base font-black text-purple-600 dark:text-purple-400 tracking-tight">{career.fiveYearsSalary}</p>
                </div>

                <div className={`p-4 rounded-xl border ${darkMode ? "bg-amber-950/10 border-amber-100/5" : "bg-[#FFF8F0] border-[#4A2C2A]/10"}`}>
                  <span className="text-[9px] uppercase font-bold tracking-wider text-stone-400 block mb-0.5">Freelance Potential</span>
                  <p className="sans text-sm md:text-base font-black text-blue-600 dark:text-blue-400 tracking-tight">{career.freelancePotential}</p>
                </div>
              </div>
            </div>

            {/* Visual Timeline Roadmap */}
            <div className="space-y-4 pt-3">
              <h3 className="text-xs uppercase tracking-widest font-black text-[#8C6239] dark:text-[#E6D4C5] flex items-center gap-1.5 select-none transition-all duration-300">
                <Clock className="w-4 h-4 text-accent-pink" />
                <span>[Your Roadmap] — Step-by-Step Pathway</span>
              </h3>

              <div className="relative border-l-2 border-dashed border-[#D8A7B1]/40 pl-6 ml-3 space-y-6">
                {career.roadmap.map((step, idx) => (
                  <div key={idx} className="relative">
                    {/* Circle numeric node */}
                    <div className="absolute -left-[35px] top-0 bg-[#D8A7B1] text-[#4A2C2A] text-[10px] font-black w-6 h-6 rounded-full flex items-center justify-center border-2 border-white dark:border-[#201511] select-none">
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold uppercase tracking-wider text-[#D8A7B1] dark:text-[#E5BCC5] mb-0.5 leading-none">
                        Step {idx + 1}
                      </h4>
                      <p className={`sans text-sm leading-relaxed ${darkMode ? "text-stone-300" : "text-[#4A2C2A]/90"}`}>
                        {step}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Start Today & Indian Example Box */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-amber-900/10 dark:border-amber-100/10">
              {/* Start Today */}
              <div className="flex gap-2.5 items-start">
                <BookOpen className="w-4.5 h-4.5 text-[#D8A7B1] shrink-0 mt-1" />
                <div className="flex flex-col">
                  <h4 className="text-[9px] uppercase font-bold tracking-widest text-stone-400 select-none">[Start Today — Free]</h4>
                  <span className="sans text-sm font-bold mt-0.5">{career.freeResourceName}</span>
                  <p className="text-[10px] text-stone-400">Complete, accessible tutorials & tools</p>
                </div>
              </div>

              {/* Indian Role Model */}
              <div className="flex gap-2.5 items-start">
                <User className="w-4.5 h-4.5 text-[#D8A7B1] shrink-0 mt-1" />
                <div className="flex flex-col">
                  <h4 className="text-[9px] uppercase font-bold tracking-widest text-stone-400 select-none">[Indian Who Made It]</h4>
                  <span className="serif text-sm font-bold italic mt-0.5">{career.indianExample}</span>
                  <p className="text-[10px] text-stone-400">Authentic field leader reference</p>
                </div>
              </div>
            </div>

            {/* Quick action controls footer buttons */}
            <div className="pt-6 border-t border-amber-900/10 dark:border-amber-100/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              {/* Free Resource Core CTA */}
              <a
                href={career.freeResourceUrl}
                target="_blank"
                rel="noreferrer"
                className={`w-full sm:w-auto py-3 px-6 rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-all ${
                  darkMode
                    ? "bg-[#E5BCC5] hover:bg-[#D8A7B1] text-[#2D1E1B]"
                    : "bg-[#4A2C2A] hover:bg-[#5E3835] text-white"
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Visit Free Resource ({career.freeResourceName})</span>
              </a>

              {/* Copy Roadmap Copy Content */}
              <button
                onClick={handleCopyRoadmap}
                className="w-full sm:w-auto py-3 px-6 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border border-[#D8A7B1]/30 hover:bg-[#D8A7B1]/10 transition-all cursor-pointer select-none"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-green-500" />
                    <span className="text-green-500">Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Clipboard className="w-4 h-4" />
                    <span>Copy Complete Roadmap Text</span>
                  </>
                )}
              </button>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
