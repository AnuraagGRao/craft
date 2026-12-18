"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { CASE_STUDIES } from "@/lib/data";

export function CaseStudies() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", ...Array.from(new Set(CASE_STUDIES.map((s) => s.category)))];

  const filteredStudies = activeCategory === "All"
    ? CASE_STUDIES
    : CASE_STUDIES.filter((s) => s.category === activeCategory);

  return (
    <section id="case-studies" data-chapter="case-studies" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div className="space-y-3">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Selected work
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
            A selection of projects across software, infrastructure, and interactive media.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-white/10">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              type="button"
              aria-pressed={isActive}
              className={`px-3.5 py-2 rounded-full text-sm transition-colors cursor-pointer ${
                isActive
                  ? "bg-cyan-500 text-slate-950 font-semibold"
                  : "bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Case Studies Grid */}
      <div className="space-y-8">
        {filteredStudies.map((study) => {
          return (
            <div
              key={study.id}
              className="glass-card rounded-3xl p-6 sm:p-8 lg:p-10 border border-white/10 group hover:border-cyan-500/40 transition-colors"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 space-y-5">
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                      {study.category}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                      {study.title}
                    </h3>
                    <p className="text-sm text-slate-400 mt-1">
                      {study.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {study.description}
                  </p>

                  <div className="space-y-2 pt-2">
                    <div className="text-sm font-medium text-slate-200">
                      What it includes
                    </div>
                    <ul className="space-y-1.5">
                      {study.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 text-xs text-slate-500">
                    <span className="sr-only">Technologies: </span>
                    {study.stack.join(" · ")}
                  </div>
                </div>

                <div className="lg:col-span-5 flex items-end pt-2 lg:pt-0">
                  <a
                    href={study.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${study.title} (opens in a new tab)`}
                    className="w-full py-3.5 px-6 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>Open project</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
