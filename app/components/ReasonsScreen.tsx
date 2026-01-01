"use client";

import { useState } from "react";

interface ReasonsScreenProps {
  readonly onNext: () => void;
  readonly currentStep: number;
}

export default function ReasonsScreen({ onNext }: ReasonsScreenProps) {
  const [revealedCards, setRevealedCards] = useState<Set<number>>(new Set());
  const [showContinue, setShowContinue] = useState(false);

  const reasons = [
    // Romantic Reasons
    "You make every day brighter",
    "Your smile is my favorite thing",
    "You understand me like no one else",
    "I can't imagine my life without you",
    "Every moment with you feels special",
    "You're my favorite person to talk to",
    "You make me want to be a better person",
    "Your presence makes everything better",
    // Gaming-themed Reasons
    "You're the best teammate I could ask for",
    "Our adventures together are my favorite quest",
    "You're the ultimate power-up in my life",
    "Winning with you is better than any game victory",
    "You're the player 2 I've been searching for",
    "You make every day feel like a new level to explore together",
    "You're my favorite co-op partner",
    "Life with you is the best game I've ever played",
    "You're the achievement I've been working towards",
    "Together, we're unstoppable",
    // Personal/Unique Reasons
    "I love our late-night conversations",
    "You're the first person I want to share good news with",
    "You make me feel like the luckiest person",
    "You make ordinary moments feel extraordinary",
  ];

  const handleCardClick = (index: number) => {
    setRevealedCards((prev) => {
      const newSet = new Set(prev);
      newSet.add(index);

      // Show continue button when all cards are revealed
      if (newSet.size === reasons.length) {
        setTimeout(() => setShowContinue(true), 500);
      }

      return newSet;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-900 to-indigo-900 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4 drop-shadow-lg">
            💖 Why You&apos;re Special 💖
          </h1>
          <p className="text-xl text-gray-300">
            Click on each card to reveal a reason,{" "}
            <span className="text-pink-400 font-bold">Chompy</span>
          </p>
          <p className="text-lg text-gray-400 mt-2">
            {revealedCards.size} / {reasons.length} revealed
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {reasons.map((reason, index) => {
            const isRevealed = revealedCards.has(index);
            return (
              <button
                key={`reason-${reason.substring(0, 20)}-${index}`}
                onClick={() => handleCardClick(index)}
                disabled={isRevealed}
                className={`relative h-48 p-6 rounded-2xl border-4 transition-all duration-500 transform ${
                  isRevealed
                    ? "bg-gradient-to-br from-pink-500/30 via-purple-500/30 to-indigo-500/30 border-pink-400 cursor-default scale-100"
                    : "bg-gradient-to-br from-gray-800/50 to-gray-900/50 border-gray-600 hover:border-pink-400 hover:scale-105 cursor-pointer"
                } ${isRevealed ? "rotate-y-0" : ""}`}
              >
                {/* Card Number Badge */}
                <div
                  className={`absolute -top-3 -left-3 w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg shadow-lg border-2 border-white transition-all duration-300 ${
                    isRevealed
                      ? "bg-gradient-to-br from-pink-500 to-purple-500 text-white"
                      : "bg-gray-700 text-gray-300"
                  }`}
                >
                  {index + 1}
                </div>

                {/* Card Content */}
                <div className="h-full flex items-center justify-center">
                  {isRevealed ? (
                    <p className="text-white font-semibold text-lg text-center leading-relaxed">
                      {reason}
                    </p>
                  ) : (
                    <div className="text-center">
                      <div className="text-4xl mb-2">❓</div>
                      <p className="text-gray-400 text-sm">Click to reveal</p>
                    </div>
                  )}
                </div>

                {/* Glow Effect when revealed */}
                {isRevealed && (
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-400/20 via-purple-400/20 to-indigo-400/20 rounded-2xl blur-xl -z-10 animate-pulse"></div>
                )}
              </button>
            );
          })}
        </div>

        {/* Continue Button */}
        {showContinue && (
          <div className="text-center animate-fade-in">
            <button
              onClick={onNext}
              className="px-10 py-5 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white font-bold text-2xl rounded-full shadow-2xl hover:shadow-[0_0_30px_rgba(255,105,180,0.6)] transform hover:scale-110 transition-all duration-300 border-4 border-white/50"
            >
              Ready for the Final Question? 🚀
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
