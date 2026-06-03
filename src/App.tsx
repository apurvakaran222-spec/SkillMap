import { useState, useEffect } from "react";
import { ALL_SKILLS } from "./data";
import { Skill, Career } from "./types";
import Header from "./components/Header";
import SkillCard from "./components/SkillCard";
import CareerCard from "./components/CareerCard";
import CareerModal from "./components/CareerModal";
import FAQ from "./components/FAQ";
import { Sparkles, HelpCircle, ChevronUp, Check, Info, Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  // Theme and UI States
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem("skillmap-theme");
    return saved ? saved === "dark" : false;
  });

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [donoPasandHai, setDonoPasandHai] = useState<boolean>(false);
  const [selectedSkillIds, setSelectedSkillIds] = useState<string[]>([]);
  const [selectedCareer, setSelectedCareer] = useState<Career | null>(null);
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);
  const [highlightResults, setHighlightResults] = useState<boolean>(false);

  const handleSearchSubmit = (query: string) => {
    // 1. Instantly show results
    setSearchQuery(query);
    // 2. Clear selected skill IDs when doing a direct search to reveal search results
    setSelectedSkillIds([]);

    // 3. Highlight results section briefly with a beautiful glow
    setHighlightResults(true);
    setTimeout(() => {
      setHighlightResults(false);
    }, 1500);

    // 4. Smoothly scroll to the results display section
    setTimeout(() => {
      const element = document.getElementById("careers-display-section");
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);
  };

  // Persistence for Theme
  useEffect(() => {
    localStorage.setItem("skillmap-theme", darkMode ? "dark" : "light");
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Monitor scroll for Scroll-to-Top Button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Sync Done modes changes
  const toggleDonoPasandHai = (val: boolean) => {
    setDonoPasandHai(val);
    setSelectedSkillIds([]); // Reset skills on mode change to protect selection arrays
  };

  const handleSkillClick = (skillId: string) => {
    setSearchQuery(""); // Clear queries when searching via category cards
    if (donoPasandHai) {
      if (selectedSkillIds.includes(skillId)) {
        setSelectedSkillIds(selectedSkillIds.filter((id) => id !== skillId));
      } else {
        const updated = [...selectedSkillIds, skillId];
        if (selectedSkillIds.length < 2) {
          setSelectedSkillIds(updated);
        } else {
          // If already 2, replace the oldest one
          setSelectedSkillIds([selectedSkillIds[1], skillId]);
        }
        
        // If 2 skills are selected, auto-scroll to the careers grid so details are shown nicely!
        if (updated.length === 2 && !selectedSkillIds.includes(skillId)) {
          setTimeout(() => {
            const careerGrid = document.getElementById("careers-display-section");
            if (careerGrid) {
              careerGrid.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          }, 100);
        }
      }
    } else {
      setSelectedSkillIds([skillId]);
      // Smooth scroll to Career options grid
      setTimeout(() => {
        const careerGrid = document.getElementById("careers-display-section");
        if (careerGrid) {
          careerGrid.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
  };

  const trendingKeywords = [
    "Doctor",
    "Engineer",
    "YouTuber",
    "Designer",
    "Entrepreneur",
    "Chef",
    "Athlete",
  ];

  // Smart Search matching algorithm (Matches direct synonyms)
  const matchTrending = (career: Career, query: string) => {
    const q = query.toLowerCase().trim();
    if (q === "doctor") {
      return (
        career.title.toLowerCase().includes("biotechnologist") ||
        career.title.toLowerCase().includes("physiotherapist") ||
        career.title.toLowerCase().includes("science") ||
        career.description.toLowerCase().includes("medical") ||
        career.whatIsIt.toLowerCase().includes("medicine")
      );
    }
    if (q === "engineer") {
      return (
        career.title.toLowerCase().includes("engineer") ||
        career.title.toLowerCase().includes("developer") ||
        career.title.toLowerCase().includes("programmer") ||
        career.description.toLowerCase().includes("coding") ||
        career.whatIsIt.toLowerCase().includes("software")
      );
    }
    if (q === "youtuber") {
      return (
        career.title.toLowerCase().includes("streamer") ||
        career.title.toLowerCase().includes("creator") ||
        career.title.toLowerCase().includes("editor") ||
        career.title.toLowerCase().includes("podcast") ||
        career.title.toLowerCase().includes("blogger") ||
        career.description.toLowerCase().includes("youtube") ||
        career.description.toLowerCase().includes("video")
      );
    }
    if (q === "designer") {
      return (
        career.title.toLowerCase().includes("designer") ||
        career.title.toLowerCase().includes("stylist") ||
        career.description.toLowerCase().includes("design") ||
        career.whatIsIt.toLowerCase().includes("wireframe")
      );
    }
    if (q === "entrepreneur") {
      return (
        career.title.toLowerCase().includes("founder") ||
        career.title.toLowerCase().includes("entrepreneur") ||
        career.title.toLowerCase().includes("manager") ||
        career.description.toLowerCase().includes("startup") ||
        career.description.toLowerCase().includes("business") ||
        career.whatIsIt.toLowerCase().includes("dhandha")
      );
    }
    if (q === "chef") {
      return (
        career.title.toLowerCase().includes("chef") ||
        career.title.toLowerCase().includes("blogger") ||
        career.description.toLowerCase().includes("cooking") ||
        career.description.toLowerCase().includes("food")
      );
    }
    if (q === "athlete") {
      return (
        career.title.toLowerCase().includes("coach") ||
        career.title.toLowerCase().includes("athlete") ||
        career.title.toLowerCase().includes("physiotherapist") ||
        career.description.toLowerCase().includes("sports") ||
        career.description.toLowerCase().includes("fitness")
      );
    }
    // General keyword checking
    return (
      career.title.toLowerCase().includes(q) ||
      career.description.toLowerCase().includes(q) ||
      career.whatIsIt.toLowerCase().includes(q)
    );
  };

  // Compute final showing careers based on filtering status
  let displayCategoryHeader = "";
  let shownCareers: { career: Career; skillId: string; parentSkillName: string; isPerfectIntersection?: boolean }[] = [];

  if (searchQuery) {
    // Global filter search results
    displayCategoryHeader = `Search results for "${searchQuery}"`;
    const seenIds = new Set<string>();
    ALL_SKILLS.forEach((skill) => {
      skill.careers.forEach((career) => {
        if (matchTrending(career, searchQuery) && !seenIds.has(career.id)) {
          seenIds.add(career.id);
          shownCareers.push({ career, skillId: skill.id, parentSkillName: skill.name });
        }
      });
    });
  } else if (donoPasandHai) {
    if (selectedSkillIds.length === 2) {
      const s1 = selectedSkillIds[0];
      const s2 = selectedSkillIds[1];
      const skill1 = ALL_SKILLS.find((s) => s.id === s1);
      const skill2 = ALL_SKILLS.find((s) => s.id === s2);
      displayCategoryHeader = `Combined Match: "${skill1?.emoji} ${skill1?.name}" & "${skill2?.emoji} ${skill2?.name}"`;

      // Find Careers that have associatedSkill labels of both
      const unionCareersMap = new Map<string, { career: Career; sId: string; sName: string }>();
      
      // Gather unique careers under both skills
      [skill1, skill2].forEach((skill) => {
        if (skill) {
          skill.careers.forEach((c) => {
            unionCareersMap.set(c.id, { career: c, sId: skill.id, sName: skill.name });
          });
        }
      });

      const careersList = Array.from(unionCareersMap.values());
      
      // Separate perfect intersection matches vs normal ones
      const perfectMatches: typeof shownCareers = [];
      const partialMatches: typeof shownCareers = [];

      careersList.forEach(({ career, sId, sName }) => {
        const carries1 = career.associatedSkills.includes(s1);
        const carries2 = career.associatedSkills.includes(s2);
        if (carries1 && carries2) {
          perfectMatches.push({ career, skillId: sId, parentSkillName: sName, isPerfectIntersection: true });
        } else {
          partialMatches.push({ career, skillId: sId, parentSkillName: sName, isPerfectIntersection: false });
        }
      });

      // Display perfect intersection if exists, prepend with fallback list
      shownCareers = [...perfectMatches, ...partialMatches];
    } else if (selectedSkillIds.length === 1) {
      const skill1 = ALL_SKILLS.find((s) => s.id === selectedSkillIds[0]);
      displayCategoryHeader = `Selecting: "${skill1?.emoji} ${skill1?.name}" (Select 1 more skill below...)`;
      skill1?.careers.forEach((c) => {
        shownCareers.push({ career: c, skillId: skill1.id, parentSkillName: skill1.name });
      });
    } else {
      displayCategoryHeader = "Choose any 2 skills below to see their customized intersections!";
    }
  } else if (selectedSkillIds.length > 0) {
    // Normal single skill selected
    const selectedSkill = ALL_SKILLS.find((s) => s.id === selectedSkillIds[0]);
    if (selectedSkill) {
      displayCategoryHeader = `Careers for: "${selectedSkill.emoji} ${selectedSkill.name}"`;
      selectedSkill.careers.forEach((c) => {
        shownCareers.push({ career: c, skillId: selectedSkill.id, parentSkillName: selectedSkill.name });
      });
    }
  } else {
    displayCategoryHeader = "Select a skill below to discover matching career paths!";
  }

  // Handle direct sharing actions
  const copyShareText = (career: Career, e: any) => {
    e.stopPropagation();
    const appUrl = window.location.origin;
    const roadmapSteps = career.roadmap.map((step, idx) => `Step ${idx + 1}: ${step}`).join("\n");
    const shareText = `📚 *SkillMap Career Path: ${career.title}* 📚\n\n🎯 Overview: ${career.description}\n\n⏱️ Time to learn: ${career.timeNeeded}\n\n💰 Fresher Salary: ${career.fresherSalary}\n📈 3 Years Salary: ${career.threeYearsSalary}\n🔥 5+ Years Salary: ${career.fiveYearsSalary}\n🤝 Freelance Potential: ${career.freelancePotential}\n\n📍 ROADMAP:\n${roadmapSteps}\n\n🌟 Indian Role Model: ${career.indianExample}\n\n📖 Free Resource to start today: ${career.freeResourceName} (${career.freeResourceUrl})\n\nExplore interactive steps on SkillMap: ${appUrl}`;
    
    navigator.clipboard.writeText(shareText).then(() => {
      setCopiedText(career.title);
      setTimeout(() => {
        setCopiedText(null);
      }, 2500);
    }).catch(() => {
      // standard fallback for safety
    });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className={`min-h-screen pb-16 transition-colors duration-300 ${darkMode ? "bg-[#1F140E] text-[#F9F3EE]" : "bg-[#F5E6D3] text-[#4A2C2A]"}`}>
      
      {/* Toast notifications */}
      <AnimatePresence>
        {copiedText && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 16 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-[#C28E99] text-white px-6 py-3 rounded-full shadow-lg border border-white/20 font-semibold text-xs flex items-center gap-2"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Roadmap details for "{copiedText}" copied! Send to friends or family! 🌍</span>
          </motion.div>
        )}
      </AnimatePresence>
  
      {/* Main Header */}
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        donoPasandHai={donoPasandHai}
        setDonoPasandHai={toggleDonoPasandHai}
        trendingSearches={trendingKeywords}
        onSearchSubmit={handleSearchSubmit}
      />
  
      {/* Main Grid Content */}
      <main className="max-w-6xl mx-auto px-4 md:px-6 mt-6">
        
        {/* Step Grid Alert Panel */}
        <div className="mb-6 flex items-center justify-between border-b border-amber-900/10 dark:border-amber-100/10 pb-4">
          <div className="flex gap-2.5 items-center">
            <span className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase ${darkMode ? "bg-amber-950/50 text-amber-200" : "bg-amber-150 bg-amber-100/60 text-[#7A4E4B]"}`}>
              Step 1
            </span>
            <span className="text-sm font-bold">
              {donoPasandHai
                ? "Combine Mode: Select exactly two (2) interests below to mix matches:"
                : "Select any skill or interest to find corresponding pathways:"}
            </span>
          </div>
          {donoPasandHai && (
            <span className="text-xs italic bg-[#D8A7B1]/30 text-[#4A2C2A] dark:text-[#E5BCC5] font-semibold px-3 py-1 rounded-full">
              Selected: {selectedSkillIds.length} / 2
            </span>
          )}
        </div>
  
        {/* Categories / Skills Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {ALL_SKILLS.map((skill) => (
            <SkillCard
              key={skill.id}
              id={skill.id}
              name={skill.name}
              emoji={skill.emoji}
              careerCount={skill.careers.length}
              isSelected={selectedSkillIds.includes(skill.id)}
              isMultiSelectMode={donoPasandHai}
              selectedCount={selectedSkillIds.length}
              onClick={() => handleSkillClick(skill.id)}
              darkMode={darkMode}
            />
          ))}
        </div>
  
        {/* Section divider to Careers */}
        <div 
          id="careers-display-section" 
          className={`mt-14 scroll-mt-24 border-t border-amber-900/10 dark:border-amber-100/10 pt-10 rounded-3xl px-4 md:px-6 transition-all duration-1000 ease-out ${
            highlightResults 
              ? darkMode
                ? "bg-[#352219] ring-1 ring-amber-500/30 shadow-[0_0_35px_rgba(243,209,181,0.18)]"
                : "bg-[#FFFBF6] ring-1 ring-amber-900/10 shadow-[0_4px_30px_rgba(59,35,20,0.06)]"
              : "bg-transparent border-transparent"
          }`}
        >
          
          {/* Section banner */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div className="space-y-1.5 flex flex-col items-start text-left">
              <div className="flex items-center gap-2">
                <span className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase ${darkMode ? "bg-amber-950/50 text-amber-200" : "bg-amber-150 bg-amber-100/60 text-[#7A4E4B]"}`}>
                  Step 2
                </span>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#5C3A21] dark:text-[#E6D4C5]">Discovered pathways matching query</h3>
              </div>
              <h2 className="serif text-2xl md:text-3xl font-extrabold tracking-tight text-[#3B2314] dark:text-[#F3D1B5] drop-shadow-[0_2px_8px_rgba(59,35,20,0.12)] dark:drop-shadow-[0_0_16px_rgba(243,209,181,0.3)]">
                {displayCategoryHeader}
              </h2>
            </div>
  
            {/* Clear Filters Action */}
            {(selectedSkillIds.length > 0 || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedSkillIds([]);
                  setSearchQuery("");
                }}
                className={`text-xs font-bold px-4 py-2 border rounded-full transition-all cursor-pointer ${
                  darkMode
                    ? "bg-[#2A1B14] hover:bg-[#3D2E26] text-[#D5C2B5] border-amber-900/40"
                    : "bg-white hover:bg-neutral-50 text-[#4A2C2A] border-[#4A2C2A]/10 shadow-sm"
                }`}
              >
                Clear Selections / Reset Map
              </button>
            )}
          </div>
  
          <AnimatePresence mode="wait">
            <motion.div
              key={`${searchQuery}-${selectedSkillIds.join(",")}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="w-full"
            >
              {/* Prompt guidance if no skills selected */}
              {selectedSkillIds.length === 0 && !searchQuery ? (
                <div className={`p-12 text-center rounded-3xl border border-dashed transition-colors duration-300 ${darkMode ? "bg-[#251A13] border-amber-900/30 text-stone-300/60" : "bg-[#FFF9F2] border-amber-900/10 text-neutral-400"}`}>
                  <HelpCircle className="w-12 h-12 mx-auto mb-4 opacity-70 text-[#D8A7B1]" />
                  <h4 className="text-base font-bold mb-1">
                    No career paths selected yet
                  </h4>
                  <p className="text-xs md:text-sm max-w-lg mx-auto leading-relaxed">
                    Select any of the 16 skills in the grid above (such as Design & Art, Tech & Coding, or Sports) to instantly unlock and explore matching career options built for you!
                  </p>
                </div>
              ) : shownCareers.length === 0 ? (
                <div className={`p-10 text-center rounded-3xl ${darkMode ? "bg-amber-950/20 text-neutral-300" : "bg-[#FFF8F0] text-stone-500"} border border-red-500/10 shadow-sm`}>
                  <Info className="w-10 h-10 mx-auto mb-3 text-red-400" />
                  <h4 className="font-bold text-sm">No matching career paths found</h4>
                  <p className="text-xs mt-1">We couldn't find matches for your current search. Try typing a different skill or role title!</p>
                </div>
              ) : (
                /* Careers Grid Display */
                <div className="space-y-6">
                  {donoPasandHai && selectedSkillIds.length === 2 && (
                    <div className={`p-4 rounded-xl text-xs flex gap-2 items-center leading-relaxed text-left ${darkMode ? "bg-[#3D261C] text-amber-200 border border-amber-900/30" : "bg-[#FFF9F2] text-[#4A2C2A] border border-[#D8A7B1]/30"}`}>
                      <Sparkles className="w-4 h-4 shrink-0 text-pink-500 fill-pink-500 animate-spin" />
                      <span>
                        🌟 <strong>Tip:</strong> Careers that successfully sit at the intersection of both selected skills are highlighted with a <strong>Perfect Combo Match!</strong> gold badge.
                      </span>
                    </div>
                  )}
      
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {shownCareers.map(({ career, isPerfectIntersection }) => (
                      <div key={career.id} className="relative">
                        {/* Perfect intersection golden ribbon overlay */}
                        {isPerfectIntersection && (
                          <div className="absolute -top-3.5 left-4 z-10 bg-amber-500 text-white text-[9px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-sm flex items-center gap-1 border border-white">
                            <Sparkles className="w-2.5 h-2.5 fill-white" />
                            <span>Perfect Combo Match! 🌟</span>
                          </div>
                        )}
                        <CareerCard
                          career={career}
                          onExplore={() => setSelectedCareer(career)}
                          onShare={(e) => copyShareText(career, e)}
                          darkMode={darkMode}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
  
      {/* Dedicated Sliding Modal overlay details */}
      {selectedCareer && (
        <CareerModal
          career={selectedCareer}
          isOpen={true}
          onClose={() => setSelectedCareer(null)}
          darkMode={darkMode}
        />
      )}
  
      {/* Floating Scroll to Top trigger */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className={`fixed bottom-6 right-6 p-3 rounded-full shadow-lg border transition-all hover:scale-105 z-30 cursor-pointer ${
            darkMode
              ? "bg-[#2D1E16] text-[#E5BCC5] border-amber-900/60 hover:bg-[#3D2E26]"
              : "bg-[#4A2C2A] text-white border-none hover:bg-[#5E3835]"
          }`}
          title="Scroll up to top"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}
  
      {/* Frequently Asked Questions */}
      <FAQ darkMode={darkMode} />

      {/* Universal Footer */}
      <footer className="mt-24 border-t border-amber-900/10 dark:border-amber-100/10 pt-10 pb-12 text-center text-xs select-none max-w-3xl mx-auto px-4">
        {/* About Creator Section */}
        <div className={`mb-8 p-6 rounded-2xl border transition-colors duration-300 text-left md:text-center ${
          darkMode 
            ? "bg-[#251A13] border-amber-900/20 text-stone-300" 
            : "bg-[#FFF9F2] border-amber-900/10 text-stone-700"
        }`}>
          <h4 className="text-sm font-extrabold uppercase tracking-widest text-[#3B2314] dark:text-[#F3D1B5] mb-2 flex items-center md:justify-center gap-1.5">
            <span>👋</span> About the Creator
          </h4>
          <p className="text-xs md:text-sm leading-relaxed max-w-2xl mx-auto">
            <span className="font-bold transition-all duration-300 hover:text-[#3B2314] dark:hover:text-[#F3D1B5] hover:drop-shadow-[0_0_8px_rgba(59,35,20,0.4)] dark:hover:drop-shadow-[0_0_12px_rgba(243,209,181,0.6)] cursor-pointer">
              Apurv
            </span>{" "}
            is a student, builder, and dreamer passionate about creating meaningful digital experiences and helping people find their perfect career through{" "}
            <span className="font-bold transition-all duration-300 hover:text-[#3B2314] dark:hover:text-[#F3D1B5] hover:drop-shadow-[0_0_8px_rgba(59,35,20,0.4)] dark:hover:drop-shadow-[0_0_12px_rgba(243,209,181,0.6)] cursor-pointer">
              SkillMap
            </span>.
          </p>
        </div>

        {/* Footer Text */}
        <div className="space-y-1 mb-6 text-neutral-500 dark:text-stone-400">
          <p className="text-sm font-semibold flex justify-center items-center gap-1.5">
            <span>Crafted with ❤️ by</span>
            <span className="text-[#3B2314] dark:text-[#F3D1B5] font-black transition-all duration-300 hover:text-[#4A2C2A] dark:hover:text-white hover:drop-shadow-[0_0_10px_rgba(59,35,20,0.5)] dark:hover:drop-shadow-[0_0_16px_rgba(243,209,181,0.7)] cursor-pointer">
              Apurv
            </span>
          </p>
          <p className="text-xs italic opacity-80">
            "Building digital experiences, one idea at a time."
          </p>
        </div>

        {/* Copyright */}
        <div className="text-[11px] font-medium tracking-wide text-neutral-400 dark:text-stone-500 pt-4 border-t border-amber-900/5 dark:border-amber-100/5">
          <p>
            © 2026 <span className="font-semibold text-neutral-500 dark:text-stone-400">GUGU</span>. Created by{" "}
            <span className="font-bold text-[#3B2314] dark:text-[#F3D1B5] transition-all duration-300 hover:text-[#4A2C2A] dark:hover:text-white hover:drop-shadow-[0_0_10px_rgba(59,35,20,0.5)] dark:hover:drop-shadow-[0_0_16px_rgba(243,209,181,0.7)] cursor-pointer">
              Apurv
            </span>.
          </p>
        </div>
      </footer>
    </div>
  );
}
