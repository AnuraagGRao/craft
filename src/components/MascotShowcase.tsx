"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { 
  Shield, Cpu, Volume2, ArrowRight, CheckCircle2, Eye, RotateCw, Layers
} from "lucide-react";
import { Companion, COMPANIONS } from "@/lib/data";

const Companion3DViewer = dynamic(
  () => import("@/components/Companion3DViewer").then((m) => m.Companion3DViewer),
  { ssr: false }
);

interface MascotShowcaseProps {
  activeCompanion: Companion;
  onSelectCompanion: (c: Companion) => void;
}

export function MascotShowcase({
  activeCompanion,
  onSelectCompanion,
}: MascotShowcaseProps) {
  const [inspectingId, setInspectingId] = useState<string>(activeCompanion.id);
  const [viewMode, setViewMode] = useState<"3d" | "2d">("3d");
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });
  const [isSpeaking, setIsSpeaking] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const inspectedCompanion = COMPANIONS[inspectingId] || activeCompanion;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setMouseTilt({
      x: (y - 0.5) * -16, // rotateX
      y: (x - 0.5) * 16,  // rotateY
    });
  };

  const handlePointerLeave = () => {
    setMouseTilt({ x: 0, y: 0 });
  };

  // Play cute retro Web Audio chirp for the companion
  const playVoiceChirp = () => {
    setIsSpeaking(true);
    try {
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") ctx.resume();

      const freqs = inspectedCompanion.id === "mochi"
        ? [330, 392, 523]
        : inspectedCompanion.id === "kai"
        ? [587, 784, 987, 1174]
        : [261, 329, 392, 523];

      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = inspectedCompanion.id === "kai" ? "sawtooth" : "sine";
        osc.frequency.setValueAtTime(f, ctx.currentTime + idx * 0.08);

        gain.gain.setValueAtTime(0.08, ctx.currentTime + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.08 + 0.12);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime + idx * 0.08);
        osc.stop(ctx.currentTime + idx * 0.08 + 0.14);
      });
    } catch {
      // Audio policy safe
    }

    setTimeout(() => setIsSpeaking(false), 600);
  };

  return (
    <section
      id="companions"
      data-chapter="companions"
      className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20"
    >
      <div className="space-y-4 mb-16 text-center max-w-3xl mx-auto">
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
          Meet the companions
        </h2>
        <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
          Choose a character to follow you through the studio.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="mb-4 p-1 rounded-2xl glass-dock border border-white/15 flex items-center gap-1 text-sm">
            <button
              type="button"
              onClick={() => setViewMode("3d")}
              aria-pressed={viewMode === "3d"}
              className={`px-3.5 py-1.5 rounded-xl transition-colors flex items-center gap-1.5 ${
                viewMode === "3d"
                  ? "bg-cyan-500 text-slate-950 font-semibold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>3D view</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode("2d")}
              aria-pressed={viewMode === "2d"}
              className={`px-3.5 py-1.5 rounded-xl transition-colors flex items-center gap-1.5 ${
                viewMode === "2d"
                  ? "bg-cyan-500 text-slate-950 font-semibold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>2D art</span>
            </button>
          </div>

          <div
            onPointerMove={viewMode === "2d" ? handlePointerMove : undefined}
            onPointerLeave={viewMode === "2d" ? handlePointerLeave : undefined}
            className="relative w-80 h-[430px] sm:w-96 sm:h-[480px] rounded-3xl p-3 glass-card border border-white/20 overflow-hidden select-none"
            style={{
              transform: viewMode === "2d" ? `perspective(1000px) rotateX(${mouseTilt.x}deg) rotateY(${mouseTilt.y}deg)` : undefined,
            }}
            title={viewMode === "3d" ? "Click and drag to rotate the model; click to hop" : "Move the pointer to tilt the artwork"}
          >
            {viewMode === "3d" ? (
              <Companion3DViewer
                companion={inspectedCompanion}
                onChirp={playVoiceChirp}
                isSpeaking={isSpeaking}
                className="w-full h-full"
              />
            ) : (
              <>
                <div className="group relative w-full h-full rounded-2xl overflow-hidden bg-slate-950">
                  <Image
                    src={inspectedCompanion.imageSrc}
                    alt={inspectedCompanion.name}
                    fill
                    priority
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                    <div className="px-3 py-1 rounded-full glass-dock text-sm font-medium text-white border border-white/15">
                      <span>{inspectedCompanion.species}</span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        playVoiceChirp();
                      }}
                      aria-label={isSpeaking ? "Playing companion sound" : "Play companion sound"}
                      className={`p-2 rounded-full glass-dock border border-white/15 text-slate-300 hover:text-white transition-colors ${
                        isSpeaking ? "text-cyan-300" : ""
                      }`}
                      title="Voice line"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl glass-dock bg-slate-950/85 border border-white/15 z-10 space-y-1">
                    <div className="text-xs text-cyan-400 font-semibold">
                      Mantra
                    </div>
                    <p className="text-xs font-sans text-slate-100 italic leading-snug">
                      &ldquo;{inspectedCompanion.mantra}&rdquo;
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="mt-6 flex items-center gap-2 p-1.5 rounded-2xl glass-dock border border-white/15">
            {Object.values(COMPANIONS).map((c) => {
              const isSelected = c.id === inspectingId;
              return (
                <button
                  key={c.id}
                  onClick={() => setInspectingId(c.id)}
                  type="button"
                  aria-pressed={isSelected}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm transition-colors ${
                    isSelected
                      ? "bg-cyan-500 text-slate-950 font-semibold"
                      : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                  }`}
                >
                  <span>{c.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2">
            <div className="text-sm text-cyan-400">
              {inspectedCompanion.title}
            </div>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {inspectedCompanion.name} · {inspectedCompanion.species}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed font-sans">
              {inspectedCompanion.bio}
            </p>
          </div>

          <div className="space-y-3 p-5 rounded-2xl bg-white/[0.03] border border-white/10 text-sm">
            <div className="flex items-start gap-3">
              <Shield className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-slate-400 block mb-1">
                  Role
                </span>
                <span className="text-white font-semibold">
                  {inspectedCompanion.role}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-2 border-t border-white/[0.06]">
              <Cpu className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-slate-400 block mb-1">
                  Appearance
                </span>
                <span className="text-slate-300">
                  {inspectedCompanion.gear}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onSelectCompanion(inspectedCompanion)}
              type="button"
              className={`px-6 py-3.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-colors ${
                activeCompanion.id === inspectedCompanion.id
                  ? "bg-cyan-500 text-slate-950"
                  : "bg-white text-slate-950 hover:bg-slate-200"
              }`}
            >
              {activeCompanion.id === inspectedCompanion.id ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                   <span>Selected for the studio</span>
                </>
              ) : (
                <>
                   <span>Use {inspectedCompanion.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <Link
              href="/companions"
              className="px-5 py-3.5 rounded-xl glass-dock text-slate-200 hover:text-white border border-white/20 text-sm flex items-center gap-2 hover:bg-white/10 transition-colors"
            >
              <RotateCw className="w-3.5 h-3.5 text-cyan-400" />
              <span>Explore 3D view</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-20 pt-10 border-t border-white/[0.08] space-y-6">
        <div className="text-center space-y-1">
          <h4 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            About the companion designs
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl glass-card border border-white/10 space-y-3">
            <h5 className="text-base font-bold text-white">Character roles</h5>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Each character has a role, an appearance, and a short description. Choosing one changes the companion used throughout the studio.
            </p>
          </div>

          <div className="p-6 rounded-2xl glass-card border border-white/10 space-y-3">
            <h5 className="text-base font-bold text-white">2D and 3D views</h5>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              The 2D artwork responds to pointer movement. The 3D view can be rotated with a mouse or touch.
            </p>
          </div>

          <div className="p-6 rounded-2xl glass-card border border-white/10 space-y-3">
            <h5 className="text-base font-bold text-white">Sound</h5>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              The sound button plays a short tone generated by your browser.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
