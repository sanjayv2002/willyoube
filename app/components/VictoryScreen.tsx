"use client";

import { useState, useEffect } from "react";

interface VictoryScreenProps {
  onNext: () => void;
  currentStep: number;
}

export default function VictoryScreen({ onNext }: VictoryScreenProps) {
  const [confetti, setConfetti] = useState<
    Array<{ id: number; x: number; y: number; color: string; delay: number }>
  >([]);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Generate confetti
    const colors = [
      "#FF6B9D",
      "#C44569",
      "#F8B500",
      "#C06C84",
      "#6C5CE7",
      "#00D2D3",
    ];
    const newConfetti = Array.from({ length: 100 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: -10,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 3,
    }));
    setConfetti(newConfetti);

    setTimeout(() => setShowContent(true), 500);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-500 via-purple-600 to-blue-600 relative overflow-hidden">
      {/* Confetti */}
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className="absolute w-3 h-3 rounded-full animate-confetti"
          style={{
            left: `${piece.x}%`,
            top: `${piece.y}%`,
            backgroundColor: piece.color,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${3 + Math.random() * 2}s`,
          }}
        />
      ))}

      {/* Main Content */}
      <div
        className={`relative z-10 w-full max-w-3xl px-8 text-center transform transition-all duration-1000 ${
          showContent ? "scale-100 opacity-100" : "scale-50 opacity-0"
        }`}
      >
        {/* Victory Icon */}
        <div className="text-9xl mb-8 animate-bounce">🎉</div>

        {/* Victory Text */}
        <div className="space-y-6 mb-12">
          <h1 className="text-6xl md:text-7xl font-bold text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.8)] mb-4">
            VICTORY!
          </h1>
          <div className="h-2 w-64 bg-white mx-auto rounded-full"></div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-8">
            Quest Complete! 🏆
          </h2>
          <p className="text-2xl text-white/90 mt-6">
            <span className="font-bold text-pink-200">Chompy</span> said{" "}
            <span className="font-bold text-green-200">YES!</span>
          </p>
          <p className="text-xl text-white/80 italic mt-4">
            "The greatest adventure begins now..."
          </p>
        </div>

        {/* Final Message */}
        <div className="bg-white/20 backdrop-blur-lg rounded-3xl p-8 border-4 border-white/50 shadow-2xl mb-8">
          <p className="text-2xl md:text-3xl text-white font-semibold mb-4">
            Thank you for saying yes, Chompy! 💕
          </p>
          <p className="text-xl text-white/90">
            This is just the beginning of our amazing journey together.
          </p>
          <p className="text-lg text-white/80 mt-4 italic">- Sanjay ❤️</p>
        </div>

        {/* Celebration Elements */}
        <div className="flex justify-center gap-4 text-4xl mt-8">
          <span className="animate-bounce [animation-delay:0s]">💖</span>
          <span className="animate-bounce [animation-delay:0.2s]">✨</span>
          <span className="animate-bounce [animation-delay:0.4s]">🌟</span>
          <span className="animate-bounce [animation-delay:0.6s]">💕</span>
          <span className="animate-bounce [animation-delay:0.8s]">🎊</span>
        </div>
      </div>

      {/* Glow Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.3),transparent)] animate-pulse"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,192,203,0.3),transparent)] animate-pulse [animation-delay:1s]"></div>
    </div>
  );
}
