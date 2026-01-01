"use client";

import { useState, useEffect, useRef } from "react";

interface BossBattleScreenProps {
  onNext: () => void;
  currentStep: number;
}

export default function BossBattleScreen({ onNext }: BossBattleScreenProps) {
  const [showBoss, setShowBoss] = useState(false);
  const [showQuestion, setShowQuestion] = useState(false);
  const [showButtons, setShowButtons] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [shake, setShake] = useState(false);
  const [answered, setAnswered] = useState(false);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const timer1 = setTimeout(() => setShowBoss(true), 500);
    const timer2 = setTimeout(() => setShowQuestion(true), 2500);
    const timer3 = setTimeout(() => setShowButtons(true), 4000);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const handleNoClick = () => {
    if (noButtonRef.current) {
      const rect = noButtonRef.current.getBoundingClientRect();
      const maxX = window.innerWidth - rect.width;
      const maxY = window.innerHeight - rect.height;

      setNoButtonPosition({
        x: Math.random() * maxX,
        y: Math.random() * maxY,
      });

      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  const handleYesClick = () => {
    setAnswered(true);
    setTimeout(() => {
      onNext();
    }, 1000);
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center bg-gradient-to-br from-red-900 via-purple-900 to-black relative overflow-hidden ${
        shake ? "animate-shake" : ""
      }`}
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,0,0,0.3),transparent)] animate-pulse"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(147,51,234,0.3),transparent)] animate-pulse [animation-delay:1s]"></div>

      <div className="relative z-10 w-full max-w-3xl px-8 text-center">
        {/* Boss Introduction */}
        {showBoss && (
          <div
            className={`mb-8 transform transition-all duration-1000 ${
              showBoss ? "scale-100 opacity-100" : "scale-50 opacity-0"
            }`}
          >
            <div className="text-9xl mb-4 animate-bounce">👹</div>
            <h2 className="text-4xl font-bold text-white mb-2 drop-shadow-[0_0_10px_rgba(255,0,0,0.8)]">
              FINAL BOSS APPEARS!
            </h2>
            <p className="text-xl text-gray-300">
              The ultimate question approaches...
            </p>
          </div>
        )}

        {/* The Question */}
        {showQuestion && (
          <div
            className={`mb-12 transform transition-all duration-1000 ${
              showQuestion
                ? "scale-100 opacity-100 translate-y-0"
                : "scale-50 opacity-0 translate-y-20"
            }`}
          >
            <div className="bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-red-500/20 backdrop-blur-lg rounded-3xl p-12 border-4 border-white/30 shadow-2xl">
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
                Chompy,
              </h1>
              <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-red-400 mb-4">
                Will you be my girlfriend?
              </h2>
              <p className="text-xl text-gray-300 mt-4">- Sanjay 💕</p>
            </div>
          </div>
        )}

        {/* Answer Buttons */}
        {showButtons && !answered && (
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button
              onClick={handleYesClick}
              className="px-12 py-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold text-3xl rounded-full shadow-2xl hover:shadow-[0_0_40px_rgba(34,197,94,0.8)] transform hover:scale-110 transition-all duration-300 border-4 border-white/50 animate-pulse"
            >
              YES! 💖
            </button>
            <button
              ref={noButtonRef}
              onClick={handleNoClick}
              style={{
                position:
                  noButtonPosition.x || noButtonPosition.y
                    ? "fixed"
                    : "relative",
                left: noButtonPosition.x || undefined,
                top: noButtonPosition.y || undefined,
                transform:
                  noButtonPosition.x || noButtonPosition.y
                    ? "translate(-50%, -50%)"
                    : undefined,
              }}
              className="px-12 py-6 bg-gradient-to-r from-gray-600 to-gray-700 text-white font-bold text-3xl rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border-4 border-white/30 relative z-20"
            >
              No
            </button>
          </div>
        )}

        {/* Celebration Effect for Yes */}
        {answered && <div className="text-6xl animate-bounce">🎉</div>}
      </div>
    </div>
  );
}
