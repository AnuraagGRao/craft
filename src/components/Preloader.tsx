"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

interface PreloaderProps {
  onComplete: () => void;
  companionName: string;
}

export function Preloader({ onComplete, companionName }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsFading(true);
            setTimeout(onComplete, 600);
          }, 300);
          return 100;
        }
        // Smooth logarithmic speed
        const remaining = 100 - prev;
        const jump = Math.max(1, Math.min(12, Math.floor(remaining * 0.25)));
        return prev + jump;
      });
    }, 45);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between p-8 bg-[#07090e] text-white transition-opacity duration-500 ${
        isFading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="w-full max-w-6xl text-sm text-slate-400">
        Craft Studio
      </div>

      <div className="flex flex-col items-center justify-center text-center space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-200">
            Loading the studio
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Preparing the page for {companionName}.
          </p>
        </div>
      </div>

      <div className="w-full max-w-md flex flex-col items-center space-y-3">
        <div className="flex items-baseline justify-between w-full">
          <span className="text-xs text-slate-500">
            Loading
          </span>
          <span className="text-3xl font-extrabold text-cyan-400">
            {progress.toString().padStart(2, "0")}
            <span className="text-sm font-normal text-slate-500 ml-1">%</span>
          </span>
        </div>

        <div
          className="relative w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800"
          role="progressbar"
          aria-label="Loading the studio"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
        >
          <div
            className="h-full bg-cyan-500 rounded-full transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>

        <button
          onClick={() => {
            setIsFading(true);
            setTimeout(onComplete, 300);
          }}
          type="button"
          className="text-xs text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1 pt-1"
        >
          <span>Skip</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
