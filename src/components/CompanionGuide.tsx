"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Companion, COMPANIONS } from "@/lib/data";

interface CompanionGuideProps {
  companion: Companion;
  onSelectCompanion: (c: Companion) => void;
}

export function CompanionGuide({ companion, onSelectCompanion }: CompanionGuideProps) {
  const [activeChapter, setActiveChapter] = useState<string>("hero");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [customCommentary, setCustomCommentary] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Chapter-specific commentary per mascot
  const getChapterDialogue = (chap: string) => {
    switch (chap) {
      case "companions":
        if (companion.id === "mochi") {
          return "Choose a companion to explore.";
        }
        if (companion.id === "kai") {
          return "Meet the companions and choose one for the studio.";
        }
        return "Meet the companions and choose one for the studio.";

      case "case-studies":
        if (companion.id === "mochi") {
          return "Browse the projects and open anything that interests you.";
        }
        if (companion.id === "kai") {
          return "Browse the projects and open anything that interests you.";
        }
        return "Browse the projects and open anything that interests you.";

      case "systems":
        if (companion.id === "mochi") {
          return "This section covers some of the tools and systems I work with.";
        }
        if (companion.id === "kai") {
          return "This section covers some of the tools and systems I work with.";
        }
        return "This section covers some of the tools and systems I work with.";

      case "arcade":
      case "sanctuary":
        if (companion.id === "mochi") {
          return "Catch the falling items and try to keep your combo going.";
        }
        if (companion.id === "kai") {
          return "Catch the falling items and try to keep your combo going.";
        }
        return "Catch the falling items and try to keep your combo going.";

      case "contact":
        if (companion.id === "mochi") {
          return "Thanks for exploring. Use the links below to get in touch.";
        }
        if (companion.id === "kai") {
          return "Thanks for exploring. Use the links below to get in touch.";
        }
        return "Thanks for exploring. Use the links below to get in touch.";

      default:
        return companion.speechBubbles[0];
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = Math.max(1, document.body.scrollHeight - window.innerHeight);
      const progress = Math.min(100, Math.round((scrollY / maxScroll) * 100));
      setScrollProgress(progress);

      // Show floating guide only when scrolled past hero (e.g. > 450px)
      setIsVisible(scrollY > 400);

      // Detect active chapter from [data-chapter]
      const chapters = Array.from(document.querySelectorAll<HTMLElement>("[data-chapter]"));
      const mid = scrollY + window.innerHeight * 0.45;

      for (let i = chapters.length - 1; i >= 0; i--) {
        const el = chapters[i];
        if (el.offsetTop <= mid) {
          const chap = el.dataset.chapter || "hero";
          if (chap !== activeChapter) {
            setActiveChapter(chap);
            setCustomCommentary(null); // Reset to chapter dialogue
          }
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeChapter]);

  const handleMascotClick = () => {
    // Cycle custom commentary on click
    const randomBubble =
      companion.speechBubbles[Math.floor(Math.random() * companion.speechBubbles.length)];
    setCustomCommentary(randomBubble);
  };

  if (!isVisible) return null;

  const currentSpeech = customCommentary || getChapterDialogue(activeChapter);

  return (
    <div className="fixed bottom-5 right-5 z-40 max-w-sm sm:max-w-md pointer-events-none flex flex-col items-end gap-2 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <button
        type="button"
        onClick={handleMascotClick}
        aria-label={`${companion.name}: ${currentSpeech} Show another message`}
        className="pointer-events-auto cursor-pointer p-3.5 rounded-2xl glass-dock text-left text-sm max-w-xs transition-colors hover:border-cyan-500/40"
        title="Click companion for more thoughts"
      >
        <div className="flex items-center justify-between gap-2 text-xs text-cyan-400 mb-1">
          <span>{companion.name}</span>
        </div>
        <span className="block text-slate-200 leading-snug">
          &ldquo;{currentSpeech}&rdquo;
        </span>
      </button>

      <div className="pointer-events-auto flex items-center gap-2">
        {isMenuOpen && (
          <div className="flex items-center gap-1.5 p-2 rounded-2xl glass-dock">
            {Object.values(COMPANIONS).map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  onSelectCompanion(c);
                  setIsMenuOpen(false);
                }}
                aria-label={`Select ${c.name}`}
                aria-pressed={c.id === companion.id}
                className={`px-3 py-2 rounded-xl text-sm transition-colors ${
                  c.id === companion.id
                    ? "bg-cyan-500 text-slate-950"
                    : "text-slate-300 hover:bg-white/10"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        )}

        <div className="relative group">
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-haspopup="true"
            className="relative w-14 h-14 rounded-full overflow-hidden glass-card p-1 border-2 cursor-pointer transition-colors"
            style={{
              borderColor: "#06b6d4",
            }}
            title="Change companion"
            aria-label={`Change companion. Current companion: ${companion.name}`}
          >
            <div className="relative w-full h-full rounded-full overflow-hidden bg-slate-950">
              <Image
                src={companion.imageSrc}
                alt={companion.name}
                fill
                className="object-cover"
              />
            </div>
          </button>

          <div
            className="absolute -top-1 -right-1 px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-slate-900 text-cyan-300 border border-white/20"
            title={`${scrollProgress}% page scrolled`}
          >
            {scrollProgress}%
          </div>
        </div>
      </div>
    </div>
  );
}
