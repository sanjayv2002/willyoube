"use client";

import { useState, useEffect } from "react";

interface AchievementScreenProps {
  onNext: () => void;
  currentStep: number;
}

export default function AchievementScreen({ onNext }: AchievementScreenProps) {
  const [showAchievement, setShowAchievement] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setShowAchievement(true), 300);
    const timer2 = setTimeout(() => setShowButton(true), 2000);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <div className="w-full max-w-2xl px-8 text-center">
        {/* Achievement Popup */}
        <div
          className={`transform transition-all duration-1000 ${
            showAchievement
              ? "scale-100 opacity-100 translate-y-0"
              : "scale-50 opacity-0 translate-y-20"
          }`}
        >
          <div className="bg-gradient-to-br from-yellow-400 via-orange-500 to-pink-500 p-1 rounded-2xl shadow-2xl animate-pulse">
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-8">
              {/* Achievement Icon */}
              <div className="text-8xl mb-6 animate-bounce">🏆</div>

              {/* Achievement Text */}
              <div className="space-y-4">
                <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 mb-2">
                  ACHIEVEMENT UNLOCKED!
                </h2>
                <div className="h-1 w-32 bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 mx-auto rounded-full"></div>
                <h3 className="text-3xl font-bold text-white mt-6">
                  Met Someone Special
                </h3>
                <p className="text-xl text-gray-300 mt-2">
                  You encountered{" "}
                  <span className="text-pink-400 font-bold">Chompy</span>
                </p>
                <p className="text-lg text-gray-400 italic">
                  "A connection that changed everything"
                </p>
              </div>

              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 via-orange-500/20 to-pink-500/20 blur-3xl -z-10"></div>
            </div>
          </div>
        </div>

        {/* Continue Button */}
        {showButton && (
          <button
            onClick={onNext}
            className="mt-8 px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold text-xl rounded-full shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 animate-fade-in border-2 border-white/30"
          >
            Continue Quest →
          </button>
        )}
      </div>
    </div>
  );
}
