"use client";

import { useState } from "react";
import Image from "next/image";
import { 
  ArrowRight, Gamepad2, MessageCircle
} from "lucide-react";
import { Companion, COMPANIONS, CASE_STUDIES } from "@/lib/data";

interface HeroProps {
  companion: Companion;
  onSelectCompanion: (c: Companion) => void;
}

export default function Hero({ companion, onSelectCompanion }: HeroProps) {
  const [speechIndex, setSpeechIndex] = useState(0);

  const cycleSpeech = () => {
    setSpeechIndex((prev) => (prev + 1) % companion.speechBubbles.length);
  };

  const currentSpeech = companion.speechBubbles[speechIndex % companion.speechBubbles.length];

  return (
    <section data-chapter="hero" className="relative w-full min-h-[92vh] pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col justify-between overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mt-6 flex-1">
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          <h1 className="text-5xl sm:text-7xl xl:text-8xl font-extrabold tracking-[-0.04em] text-white leading-[0.95]">
            Anuraag G Rao
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed mx-auto lg:mx-0">
            Software architect and creative technologist in Bangalore. I build web applications, privacy-focused tools, and interactive experiences.
          </p>

          <div className="pt-4 flex items-center justify-center lg:justify-start gap-4 flex-wrap">
            <a
              href="#case-studies"
              className="px-6 py-3 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-sm flex items-center gap-2 hover:bg-cyan-400 transition-colors"
            >
              <span>View projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="#arcade"
              className="px-6 py-3 rounded-xl glass-dock text-slate-200 font-semibold text-sm hover:text-white flex items-center gap-2 hover:bg-white/10 transition-colors"
            >
              <Gamepad2 className="w-4 h-4 text-cyan-400" />
              <span>Play the arcade</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
          <button
            type="button"
            onClick={cycleSpeech}
            className="mb-3 px-4 py-2.5 rounded-2xl glass-dock text-sm text-slate-200 max-w-xs text-center hover:border-cyan-500/40 transition-colors"
            title="Click to talk to companion"
          >
            <div className="flex items-center justify-center gap-1 text-xs text-cyan-400 mb-1">
              <MessageCircle className="w-3 h-3" />
              <span>{companion.name}</span>
            </div>
            <p className="font-medium text-slate-100 leading-snug">
              “{currentSpeech}”
            </p>
          </button>

          <button
            type="button"
            onClick={cycleSpeech}
            aria-label={`Show another line from ${companion.name}`}
            className="group relative w-72 h-72 sm:w-84 sm:h-84 rounded-3xl overflow-hidden glass-card p-2 text-left"
          >
            <div className="relative w-full h-full rounded-2xl overflow-hidden bg-slate-950">
              <Image
                src={companion.imageSrc}
                alt={companion.name}
                fill
                priority
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="absolute bottom-4 left-4 right-4 p-2.5 rounded-xl glass-dock flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div>
                  <div className="font-bold text-white leading-tight">{companion.name}</div>
                  <div className="text-xs text-slate-400">{companion.species}</div>
                </div>
              </div>
            </div>
          </button>

          <div className="mt-4 flex items-center gap-2">
            {Object.values(COMPANIONS).map((c) => {
              const isActive = c.id === companion.id;
              return (
                <button
                  key={c.id}
                  onClick={() => onSelectCompanion(c)}
                  type="button"
                  aria-pressed={isActive}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm transition-colors ${
                    isActive
                      ? "bg-cyan-500 text-slate-950"
                      : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                  }`}
                >
                  <span>{c.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-12 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
        <div>
          <span>{CASE_STUDIES.length} projects across infrastructure, privacy tools, audio, and interactive graphics.</span>
        </div>
        <a 
          href="#case-studies"
          className="text-cyan-400 hover:underline flex items-center gap-1 font-medium"
        >
          <span>View projects</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </section>
  );
}
