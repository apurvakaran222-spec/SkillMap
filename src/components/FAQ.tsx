import React, { useState } from "react";
import { ChevronDown, HelpCircle, Sparkles, BookOpen, User, DollarSign, ListChecks, GraduationCap, Clock, RefreshCw, Layers } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FAQItem {
  id: number;
  question: string;
  answer: string | React.ReactNode;
  icon: any;
}

interface FAQProps {
  darkMode: boolean;
}

export default function FAQ({ darkMode }: FAQProps) {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleFAQ = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  const faqData: FAQItem[] = [
    {
      id: 1,
      question: "What is this website?",
      icon: HelpCircle,
      answer: "This website helps learners discover structured career paths and skill roadmaps for different fields such as software development, data science, cybersecurity, AI, design, and more."
    },
    {
      id: 2,
      question: "Who is this website for?",
      icon: GraduationCap,
      answer: "This website is designed for students, beginners, self-learners, and professionals who want a clear path to learn new skills and build successful careers."
    },
    {
      id: 3,
      question: "How does the roadmap work?",
      icon: Clock,
      answer: "Each roadmap breaks a career into smaller learning milestones, helping users understand what to learn, in what order, and why it matters."
    },
    {
      id: 4,
      question: "Do I need prior experience?",
      icon: BookOpen,
      answer: "No. Most roadmaps are beginner-friendly and guide users from fundamentals to advanced concepts."
    },
    {
      id: 5,
      question: "Are the roadmaps free?",
      icon: DollarSign,
      answer: "Yes. Users can explore roadmaps and skill paths without any cost."
    },
    {
      id: 6,
      question: "Can I track my progress?",
      icon: ListChecks,
      answer: "Yes. The website helps users visualize their progress as they move through different skills and milestones."
    },
    {
      id: 7,
      question: "Which career paths are available?",
      icon: Layers,
      answer: (
        <div className="space-y-2">
          <p>We provide comprehensive guides for a diverse set of career options:</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs md:text-sm font-semibold mt-2 pl-2 border-l-2 border-amber-900/10 dark:border-amber-100/10">
            <li className="flex items-center gap-2">🔹 Frontend Development</li>
            <li className="flex items-center gap-2">🔹 Backend Development</li>
            <li className="flex items-center gap-2">🔹 Full Stack Development</li>
            <li className="flex items-center gap-2">🔹 Data Science</li>
            <li className="flex items-center gap-2">🔹 Artificial Intelligence</li>
            <li className="flex items-center gap-2">🔹 Cybersecurity</li>
            <li className="flex items-center gap-2">🔹 UI/UX Design</li>
            <li className="flex items-center gap-2">🔹 Cloud Computing</li>
          </ul>
        </div>
      )
    },
    {
      id: 8,
      question: "Why should I use this website instead of random tutorials?",
      icon: Sparkles,
      answer: "This platform provides a structured learning journey so users can avoid confusion and focus on the right skills in the right order."
    },
    {
      id: 9,
      question: "How often is content updated?",
      icon: RefreshCw,
      answer: "Roadmaps and learning resources are updated regularly to stay aligned with industry trends."
    },
    {
      id: 10,
      question: "Who created this website?",
      icon: User,
      answer: "This website was created by Apurv to help learners find clarity in their career journey."
    }
  ];

  return (
    <section className="mt-20 max-w-4xl mx-auto px-4 md:px-6">
      <div className="text-center mb-12">
        <h2 className="serif text-3xl md:text-4xl font-extrabold text-[#3B2314] dark:text-[#F3D1B5] drop-shadow-[0_2px_10px_rgba(59,35,20,0.12)] mb-3">
          Frequently Asked Questions
        </h2>
        <p className="sans text-sm md:text-base text-[#4A2C2A]/70 dark:text-[#D5C2B5]/70 max-w-xl mx-auto">
          Everything you need to know about your learning journey.
        </p>
      </div>

      <div className="space-y-4">
        {faqData.map((item) => {
          const Icon = item.icon;
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                isOpen
                  ? darkMode
                    ? "bg-[#2D1E16] border-amber-900/40 shadow-sm"
                    : "bg-[#FFFDFB] border-[#3B2314]/20 shadow-sm"
                  : darkMode
                    ? "bg-[#251A13]/50 border-amber-900/10 hover:bg-[#2D1E16]/80 hover:border-amber-900/30"
                    : "bg-[#FFF9F2] border-[#3B2314]/5 hover:bg-[#FFFDFB] hover:border-[#3B2314]/15"
              }`}
            >
              <button
                onClick={() => toggleFAQ(item.id)}
                className="w-full text-left px-5 py-4 md:px-6 md:py-5 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
              >
                <div className="flex items-center gap-3.5">
                  <div className={`p-2 rounded-xl transition-colors duration-300 ${
                    isOpen
                      ? "bg-amber-150 bg-amber-100/60 dark:bg-amber-950/50 text-[#8C6239] dark:text-[#F3D1B5]"
                      : "bg-amber-900/5 dark:bg-amber-100/5 text-[#4A2C2A]/60 dark:text-[#D5C2B5]/60"
                  }`}>
                    <Icon className="w-4 h-4 md:w-5 md:h-5 shrink-0" />
                  </div>
                  <h3 className={`text-sm md:text-base font-bold transition-all duration-300 ${
                    isOpen
                      ? "text-[#3B2314] dark:text-[#F3D1B5]"
                      : "text-[#4A2C2A]/90 dark:text-[#D5C2B5]/90"
                  }`}>
                    {item.question}
                  </h3>
                </div>
                <ChevronDown className={`w-4 h-4 shrink-0 transition-transform duration-300 text-[#4A2C2A]/50 dark:text-[#D5C2B5]/50 ${
                  isOpen ? "rotate-180 text-[#8C6239] dark:text-[#F3D1B5]" : ""
                }`} />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 md:px-6 md:pb-6 ml-11 md:ml-12 border-t border-amber-900/5 dark:border-amber-100/5 pt-4">
                      <div className="text-xs md:text-sm leading-relaxed text-[#4A2C2A]/80 dark:text-[#D5C2B5]/85">
                        {item.answer}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
