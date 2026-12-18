"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { 
  ArrowLeft, Volume2, Shield, Cpu, CheckCircle2, Compass,
  RotateCw, Play, Pause, Layers, Eye, Activity
} from "lucide-react";
import { COMPANIONS, Companion } from "@/lib/data";

// Dynamically load WebGL Stage and 3D Companion Viewer on client
const Stage = dynamic(() => import("@/components/Stage").then((m) => m.Stage), { ssr: false });
const Companion3DViewer = dynamic(
  () => import("@/components/Companion3DViewer").then((m) => m.Companion3DViewer),
  { ssr: false }
);

export default function CompanionsShowcasePage() {
  const [selectedId, setSelectedId] = useState<string>("koji");
  const [viewMode, setViewMode] = useState<"3d" | "2d">("3d");
  const [isAutoSpinning, setIsAutoSpinning] = useState(true);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const turntableRef = useRef<HTMLDivElement>(null);

  // Sync with localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("active_companion_id");
    if (saved && COMPANIONS[saved]) {
      const frame = window.requestAnimationFrame(() => setSelectedId(saved));
      return () => window.cancelAnimationFrame(frame);
    }
  }, []);

  const companion = COMPANIONS[selectedId] || COMPANIONS.koji;

  // Auto-spin animation loop for 2D mode
  useEffect(() => {
    if (!isAutoSpinning || isDragging || viewMode !== "2d") return;
    const interval = setInterval(() => {
      setRotationAngle((prev) => (prev + 0.5) % 360);
    }, 16);
    return () => clearInterval(interval);
  }, [isAutoSpinning, isDragging, viewMode]);

  // Pointer drag for manual 2D turntable spin
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (viewMode !== "2d") return;
    setIsDragging(true);
    setIsAutoSpinning(false);
    setStartX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || viewMode !== "2d") return;
    const deltaX = e.clientX - startX;
    setRotationAngle((prev) => (prev + deltaX * 0.75 + 360) % 360);
    setStartX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  // Web Audio Synthesized Companion Voice
  const playSynthesizedChirp = (id: string) => {
    setIsSpeaking(true);
    try {
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") ctx.resume();

      const freqs = id === "mochi"
        ? [330, 392, 523, 659]
        : id === "kai"
        ? [587, 784, 987, 1174, 1318]
        : [261, 329, 392, 523, 659];

      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = id === "kai" ? "sawtooth" : id === "mochi" ? "triangle" : "sine";
        osc.frequency.setValueAtTime(f, ctx.currentTime + idx * 0.07);

        gain.gain.setValueAtTime(0.09, ctx.currentTime + idx * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.07 + 0.14);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime + idx * 0.07);
        osc.stop(ctx.currentTime + idx * 0.07 + 0.16);
      });
    } catch {
      // Audio policy safe
    }
    setTimeout(() => setIsSpeaking(false), 550);
  };

  // Equip companion and persist
  const equipCompanion = (c: Companion) => {
    setSelectedId(c.id);
    localStorage.setItem("active_companion_id", c.id);
    playSynthesizedChirp(c.id);
  };

  // Depth tilt based on turntable angle
  const rad = (rotationAngle * Math.PI) / 180;
  const tiltX = Math.sin(rad) * 14;
  const depthZ = Math.cos(rad) * 20;

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 relative selection:bg-cyan-500/30 overflow-x-hidden">
      {/* Three.js 3D WebGL Background Flight Stage */}
      <Stage companion={companion} />

      {/* Top Header Bar */}
      <header className="fixed top-4 inset-x-0 z-40 px-4 sm:px-8 pointer-events-none flex justify-center">
        <div className="w-full max-w-7xl flex items-center justify-between">
          <Link
            href="/"
            className="glass-dock pointer-events-auto h-12 px-4 rounded-full flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-cyan-400" />
            <span>Back to studio</span>
          </Link>
        </div>
      </header>

        <div className="relative z-10 pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
            <div className="lg:col-span-6 flex flex-col items-center">
            <div className="mb-4 p-1 rounded-2xl glass-dock border border-white/15 flex items-center gap-1 text-sm">
              <button
                type="button"
                onClick={() => setViewMode("3d")}
                aria-pressed={viewMode === "3d"}
                className={`px-4 py-1.5 rounded-xl transition-colors flex items-center gap-1.5 ${
                  viewMode === "3d"
                    ? "bg-cyan-500 text-slate-950"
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
                className={`px-4 py-1.5 rounded-xl transition-colors flex items-center gap-1.5 ${
                  viewMode === "2d"
                    ? "bg-cyan-500 text-slate-950"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>2D art</span>
              </button>
            </div>

            <div 
              ref={turntableRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className="relative w-80 h-[480px] sm:w-[420px] sm:h-[530px] rounded-[36px] p-3 glass-card border border-white/20 select-none overflow-hidden"
              style={{
                borderColor: "#334155",
              }}
              title={viewMode === "3d" ? "Click & Drag to rotate 360° · Click to Hop" : "Drag horizontally to spin in 3D"}
            >
              {viewMode === "3d" ? (
                <Companion3DViewer
                  companion={companion}
                  onChirp={() => playSynthesizedChirp(companion.id)}
                  isSpeaking={isSpeaking}
                  className="w-full h-full"
                />
              ) : (
                <>
                  <div 
                    className="relative w-full h-full rounded-[28px] overflow-hidden bg-slate-950 transition-transform duration-75"
                    style={{
                      transform: `perspective(1000px) rotateY(${tiltX}deg) translateZ(${depthZ}px)`,
                    }}
                  >
                    <Image
                      src={companion.imageSrc}
                      alt={companion.name}
                      fill
                      priority
                      className="object-cover"
                    />

                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-20">
                      <div className="px-3 py-1 rounded-full glass-dock text-sm font-medium text-white border border-white/20">
                        <span>{companion.species}</span>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          playSynthesizedChirp(companion.id);
                        }}
                        aria-label={isSpeaking ? "Playing companion sound" : "Play companion sound"}
                        type="button"
                        className={`p-2.5 rounded-full glass-dock border border-white/20 text-slate-300 hover:text-white transition-colors ${
                          isSpeaking ? "text-cyan-300 ring-2 ring-cyan-400" : ""
                        }`}
                        title="Play voice synthesis chirp"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl glass-dock z-20 flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2 text-cyan-400">
                        <Compass className="w-4 h-4" />
                        <span>View angle: {Math.round(rotationAngle)}°</span>
                      </div>
                      <span className="text-slate-400 text-xs">Drag to rotate</span>
                    </div>
                  </div>
                </>
              )}
            </div>

            {viewMode === "2d" && (
              <div className="mt-6 flex items-center gap-3 p-2 rounded-2xl glass-dock border border-white/15">
                  <button
                    type="button"
                    onClick={() => setIsAutoSpinning(!isAutoSpinning)}
                    aria-pressed={isAutoSpinning}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm transition-colors ${
                      isAutoSpinning ? "bg-cyan-500 text-slate-950" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {isAutoSpinning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isAutoSpinning ? "Pause rotation" : "Rotate automatically"}</span>
                </button>

                  <button
                    type="button"
                    onClick={() => setRotationAngle(0)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
                  title="Reset angle to 0°"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Reset view</span>
                </button>
              </div>
            )}

            <div className="mt-6 flex items-center gap-3">
              {Object.values(COMPANIONS).map((c) => {
                const isSelected = c.id === selectedId;
                return (
                  <button
                    key={c.id}
                    onClick={() => {
                      setSelectedId(c.id);
                      playSynthesizedChirp(c.id);
                    }}
                    type="button"
                    aria-pressed={isSelected}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm transition-colors ${
                      isSelected
                        ? "bg-cyan-500 text-slate-950 font-semibold"
                        : "glass-dock text-slate-400 hover:text-white"
                    }`}
                  >
                    <span>{c.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <div className="text-sm text-cyan-400">
                {companion.title}
              </div>
              <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
                {companion.name} <span className="text-cyan-400">· {companion.species}</span>
              </h1>
              <p className="text-base text-slate-300 leading-relaxed font-sans">
                {companion.bio}
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-5 rounded-2xl glass-card border border-white/15 space-y-2">
                <div className="flex items-center gap-2 text-sm text-cyan-400 font-semibold">
                  <Shield className="w-4 h-4" />
                  <span>Role</span>
                </div>
                <p className="text-sm font-sans text-slate-200">
                  {companion.role}
                </p>
              </div>

              <div className="p-5 rounded-2xl glass-card border border-white/15 space-y-2">
                <div className="flex items-center gap-2 text-sm text-cyan-400 font-semibold">
                  <Cpu className="w-4 h-4" />
                  <span>Appearance</span>
                </div>
                <p className="text-sm font-sans text-slate-200">
                  {companion.gear}
                </p>
              </div>

              <div className="p-5 rounded-2xl glass-card border border-white/15 space-y-2">
                <div className="flex items-center gap-2 text-sm text-cyan-400 font-semibold">
                  <Activity className="w-4 h-4" />
                  <span>Mantra</span>
                </div>
                <p className="text-sm font-sans italic text-slate-200">
                  &ldquo;{companion.mantra}&rdquo;
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={() => equipCompanion(companion)}
                type="button"
                className="px-8 py-4 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-sm flex items-center gap-2 hover:bg-cyan-400 transition-colors"
              >
                <CheckCircle2 className="w-4 h-4 text-slate-950" />
                <span>Save {companion.name} choice</span>
              </button>

              <button
                onClick={() => playSynthesizedChirp(companion.id)}
                type="button"
                aria-label={isSpeaking ? "Playing companion sound" : "Play companion sound"}
                className="px-6 py-4 rounded-xl glass-dock text-slate-300 hover:text-white border border-white/15 text-sm flex items-center gap-2 hover:bg-white/10 transition-colors"
              >
                <Volume2 className="w-4 h-4 text-cyan-400" />
                <span>Play sound</span>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-16 border-t border-white/[0.08] space-y-12">
          <div className="max-w-3xl space-y-3">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              How the character view works
            </h2>
            <p className="text-slate-400 text-sm sm:text-base font-sans leading-relaxed">
              Choose a character, switch between the 2D artwork and 3D model, and play a short sound.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl glass-card border border-white/10 space-y-3">
              <h3 className="text-base font-bold text-white">Character details</h3>
              <p className="text-xs text-slate-400 font-sans leading-relaxed">
                Each character has a role, appearance, and mantra.
              </p>
            </div>

            <div className="p-6 rounded-2xl glass-card border border-white/10 space-y-3">
              <h3 className="text-base font-bold text-white">Turntable</h3>
              <p className="text-xs text-slate-400 font-sans leading-relaxed">
                Drag the 2D artwork to change its angle, or explore the interactive 3D model.
              </p>
            </div>

            <div className="p-6 rounded-2xl glass-card border border-white/10 space-y-3">
              <h3 className="text-base font-bold text-white">Sound</h3>
              <p className="text-xs text-slate-400 font-sans leading-relaxed">
                The browser generates a short tone when you select a character or use the sound button.
              </p>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
