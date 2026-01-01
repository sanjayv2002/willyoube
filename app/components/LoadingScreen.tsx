"use client";

import { useState, useEffect } from "react";

interface LoadingScreenProps {
  onNext: () => void;
  currentStep: number;
}

export default function LoadingScreen({ onNext }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState("Initializing...");

  useEffect(() => {
    const loadingMessages = [
      "Loading your story...",
      "Connecting hearts...",
      "Preparing something special...",
      "Almost ready, Chompy...",
    ];

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => onNext(), 500);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    const textInterval = setInterval(() => {
      setLoadingText(
        loadingMessages[Math.floor(Math.random() * loadingMessages.length)]
      );
    }, 800);

    return () => {
      clearInterval(interval);
      clearInterval(textInterval);
    };
  }, [onNext]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-900 via-pink-900 to-blue-900">
      <div className="w-full max-w-2xl px-8 text-center">
        {/* Game Logo/Title */}
        <div className="mb-12 animate-pulse">
          <h1 className="text-6xl font-bold text-white mb-4 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
            🎮
          </h1>
          <h2 className="text-3xl font-bold text-white mb-2 drop-shadow-lg">
            Loading Adventure...
          </h2>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="relative h-8 bg-black/30 rounded-full overflow-hidden border-2 border-white/20 shadow-lg">
            <div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 transition-all duration-300 ease-out shadow-[0_0_20px_rgba(255,105,180,0.6)]"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white font-bold text-sm z-10">
                {progress}%
              </span>
            </div>
          </div>
        </div>

        {/* Loading Text */}
        <p className="text-xl text-white/90 font-semibold mb-4 animate-pulse">
          {loadingText}
        </p>

        {/* Gaming Elements */}
        <div className="flex justify-center gap-4 mt-8">
          <div className="w-3 h-3 bg-pink-400 rounded-full animate-bounce [animation-delay:0s]"></div>
          <div className="w-3 h-3 bg-purple-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
          <div className="w-3 h-3 bg-blue-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
        </div>
      </div>
    </div>
  );
}
