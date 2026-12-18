"use client";

import { Shield, Radio, Cpu, Network } from "lucide-react";

export function Systems() {
  const capabilities = [
    {
      icon: Network,
      title: "Edge applications",
      subtitle: "APIs and serverless services",
      description: "I use Cloudflare Workers to run small APIs close to users, with D1 for projects that need a relational database.",
      points: [
        "TypeScript APIs deployed to Cloudflare Workers",
        "D1 databases for relational data",
        "Next.js sites deployed with OpenNext",
      ],
    },
    {
      icon: Shield,
      title: "Privacy-focused tools",
      subtitle: "Browser-based data processing",
      description: "These utilities process text in the browser instead of sending it to a server.",
      points: [
        "Hashing and HMAC signing with the Web Crypto API",
        "Regex and JSONPath tools run in the browser",
        "Converts timestamps and checks cron schedules",
      ],
    },
    {
      icon: Radio,
      title: "Audio and interactive graphics",
      subtitle: "Web Audio, Canvas, and WebGL",
      description: "Interactive projects combine generated audio with canvas or WebGL visuals and touch-friendly controls.",
      points: [
        "Audio synthesis and visualization in the browser",
        "Canvas-based games and physics experiments",
        "Controls designed for touch and mouse input",
      ],
    },
    {
      icon: Cpu,
      title: "Service monitoring",
      subtitle: "Availability and response history",
      description: "The status site checks deployed services and presents their availability, response times, and incident history.",
      points: [
        "Scheduled checks for deployed sites",
        "Response-time history for each service",
        "A public dashboard for current status and past incidents",
      ],
    },
  ];

  return (
    <section id="systems" data-chapter="systems" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      <div className="space-y-3 mb-16 text-center max-w-3xl mx-auto">
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
          How I build software
        </h2>
        <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
          A few areas I work in, from browser-based tools to web applications and interactive projects.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {capabilities.map((cap) => {
          const Icon = cap.icon;
          return (
            <div
              key={cap.title}
              className="glass-card rounded-3xl p-8 border border-white/10 hover:border-cyan-500/30 transition-colors space-y-5"
            >
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                  <Icon className="w-6 h-6" />
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white">
                  {cap.title}
                </h3>
                <div className="text-sm text-slate-400 mt-0.5">
                  {cap.subtitle}
                </div>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                {cap.description}
              </p>

              <div className="space-y-2 pt-2 border-t border-white/[0.08]">
                {cap.points.map((pt, pIdx) => (
                  <div key={pIdx} className="flex items-start gap-2 text-sm text-slate-400">
                    <span className="text-cyan-400" aria-hidden="true">•</span>
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-12 glass-dock rounded-3xl p-6 sm:p-8 border border-white/10">
        <div className="space-y-1 text-center lg:text-left">
          <div className="text-sm font-semibold text-slate-200">
            Tools and platforms
          </div>
          <div className="text-sm text-slate-400">
            Next.js 16 · Cloudflare Workers (workerd) · Web Crypto · Web Audio API · SQLite D1 · Canvas 2D/WebGL
          </div>
        </div>
      </div>
    </section>
  );
}
