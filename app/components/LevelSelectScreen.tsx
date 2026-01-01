"use client";

import { useState } from "react";

interface LevelSelectScreenProps {
  readonly onNext: () => void;
  readonly currentStep: number;
}

export default function LevelSelectScreen({ onNext }: LevelSelectScreenProps) {
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);
  const [completedLevels, setCompletedLevels] = useState<Set<number>>(
    new Set()
  );
  const [showContinue, setShowContinue] = useState(false);

  const levels = [
    {
      id: 1,
      name: "First Encounter",
      description: "The beginning of our story",
      icon: "✨",
    },
    {
      id: 2,
      name: "Racing Together",
      description: "Static Shift Racing memories",
      icon: "🏎️",
    },
    {
      id: 3,
      name: "Growing Closer",
      description: "Every moment counts",
      icon: "💫",
    },
    {
      id: 4,
      name: "Final Boss",
      description: "The ultimate question awaits",
      icon: "👑",
    },
  ];

  const getLevelStatus = (levelId: number) => {
    if (levelId === 4) {
      // Level 4 is locked until all 3 previous levels are completed
      return completedLevels.size === 3 ? "available" : "locked";
    }
    return completedLevels.has(levelId) ? "completed" : "available";
  };

  const handleLevelClick = (levelId: number) => {
    const status = getLevelStatus(levelId);

    if (status === "locked") {
      return; // Can't click locked levels
    }

    if (levelId === 4) {
      // Final boss - unlock and show continue button
      setSelectedLevel(levelId);
      setTimeout(() => {
        setShowContinue(true);
      }, 1000);
    } else {
      // Regular levels - mark as completed
      setSelectedLevel(levelId);
      setTimeout(() => {
        setCompletedLevels((prev) => {
          const newSet = new Set(prev);
          newSet.add(levelId);
          return newSet;
        });
        setSelectedLevel(null);
      }, 800);
    }
  };

  const getLevelColors = (
    levelId: number,
    status: string,
    isCompleted: boolean
  ) => {
    if (isCompleted) {
      // Completed levels - vibrant success colors
      const completedColors = [
        {
          bg: "from-emerald-500/30 via-teal-500/30 to-cyan-500/30",
          border: "border-emerald-400",
          hover: "hover:border-emerald-300",
          text: "text-emerald-300",
        },
        {
          bg: "from-violet-500/30 via-fuchsia-500/30 to-pink-500/30",
          border: "border-violet-400",
          hover: "hover:border-violet-300",
          text: "text-violet-300",
        },
        {
          bg: "from-rose-500/30 via-pink-500/30 to-orange-500/30",
          border: "border-rose-400",
          hover: "hover:border-rose-300",
          text: "text-rose-300",
        },
      ];
      return completedColors[(levelId - 1) % 3];
    }

    if (status === "available") {
      // Available levels - unique vibrant colors per level
      const availableColors = [
        {
          bg: "from-cyan-500/30 via-blue-500/30 to-indigo-500/30",
          border: "border-cyan-400",
          hover: "hover:border-cyan-300",
          text: "text-cyan-300",
        },
        {
          bg: "from-orange-500/30 via-red-500/30 to-pink-500/30",
          border: "border-orange-400",
          hover: "hover:border-orange-300",
          text: "text-orange-300",
        },
        {
          bg: "from-purple-500/30 via-pink-500/30 to-rose-500/30",
          border: "border-purple-400",
          hover: "hover:border-purple-300",
          text: "text-purple-300",
        },
        {
          bg: "from-amber-500/30 via-yellow-500/30 to-orange-500/30",
          border: "border-amber-400",
          hover: "hover:border-amber-300",
          text: "text-amber-300",
        },
      ];
      return availableColors[levelId - 1];
    }

    // Locked - dark mysterious
    return {
      bg: "from-slate-800/40 to-slate-900/40",
      border: "border-slate-600",
      hover: "",
      text: "text-slate-500",
    };
  };

  const getBadgeColor = (levelId: number) => {
    const badgeColors = [
      "from-cyan-500 via-blue-500 to-indigo-500",
      "from-orange-500 via-red-500 to-pink-500",
      "from-purple-500 via-pink-500 to-rose-500",
      "from-amber-500 via-yellow-500 to-orange-500",
    ];
    return badgeColors[levelId - 1];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-950 to-fuchsia-950 py-12 px-4 relative overflow-hidden">
      {/* Animated background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(139,92,246,0.3),transparent)] animate-pulse"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(236,72,153,0.3),transparent)] animate-pulse [animation-delay:1s]"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 mb-4 drop-shadow-[0_0_20px_rgba(139,92,246,0.5)]">
            🎮 LEVEL SELECT 🎮
          </h1>
          <p className="text-xl text-gray-200">
            Choose your path,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-rose-400 font-bold">
              Chompy
            </span>
          </p>
        </div>

        {/* Level Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {levels.map((level) => {
            const status = getLevelStatus(level.id);
            const isCompleted = completedLevels.has(level.id);
            const isSelected = selectedLevel === level.id;
            const colors = getLevelColors(level.id, status, isCompleted);

            return (
              <button
                key={level.id}
                onClick={() => handleLevelClick(level.id)}
                disabled={status === "locked"}
                className={`relative p-6 rounded-2xl border-4 transition-all duration-300 transform ${
                  isSelected
                    ? `bg-gradient-to-br from-amber-500/40 via-orange-500/40 to-pink-500/40 border-amber-400 scale-110 animate-pulse shadow-[0_0_30px_rgba(251,191,36,0.6)]`
                    : isCompleted
                    ? `bg-gradient-to-br ${colors.bg} ${colors.border} ${colors.hover} hover:scale-105 cursor-pointer shadow-lg`
                    : status === "available"
                    ? `bg-gradient-to-br ${colors.bg} ${colors.border} ${colors.hover} hover:scale-105 cursor-pointer shadow-lg hover:shadow-xl`
                    : `bg-gradient-to-br ${colors.bg} ${colors.border} cursor-not-allowed opacity-60`
                } ${isSelected ? "ring-4 ring-amber-400" : ""}`}
              >
                {/* Level Number Badge */}
                <div
                  className={`absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br ${getBadgeColor(
                    level.id
                  )} rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg border-2 border-white/80`}
                >
                  {level.id}
                </div>

                {/* Level Content */}
                <div className="text-center">
                  <div className="text-6xl mb-4 drop-shadow-lg">
                    {level.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2 drop-shadow-md">
                    {level.name}
                  </h3>
                  <p className="text-gray-200 text-sm">{level.description}</p>
                  {isCompleted && (
                    <div
                      className={`mt-4 ${colors.text} font-semibold text-lg`}
                    >
                      ✨ COMPLETED ✨
                    </div>
                  )}
                  {status === "available" && !isCompleted && (
                    <div
                      className={`mt-4 ${colors.text} font-semibold animate-pulse`}
                    >
                      ▶ CLICK TO UNLOCK
                    </div>
                  )}
                  {status === "locked" && (
                    <div className="mt-4 text-slate-500 font-semibold">
                      🔒 LOCKED
                    </div>
                  )}
                  {isSelected && status === "available" && level.id === 4 && (
                    <div className="mt-4 text-amber-300 font-semibold animate-pulse text-lg">
                      🎯 FINAL BOSS UNLOCKED!
                    </div>
                  )}
                </div>

                {/* Glow Effect */}
                {isSelected && (
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-400/40 via-orange-500/40 to-pink-500/40 rounded-2xl blur-2xl -z-10 animate-pulse"></div>
                )}
                {!isSelected && status === "available" && (
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${colors.bg.replace(
                      "/30",
                      "/10"
                    )} rounded-2xl blur-xl -z-10`}
                  ></div>
                )}
              </button>
            );
          })}
        </div>

        {/* Static Shift Racing Reference */}
        <div className="bg-gradient-to-br from-orange-500/20 via-red-500/20 to-pink-500/20 backdrop-blur-sm rounded-xl p-6 mb-8 border-2 border-orange-400/60 shadow-lg hover:shadow-xl transition-all">
          <div className="flex items-center gap-4">
            <div className="text-5xl drop-shadow-lg">🏎️</div>
            <div className="flex-1">
              <h4 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-300 to-pink-300 mb-2">
                Racing Memory Lane
              </h4>
              <p className="text-gray-100">
                Remember those epic races in Static Shift Racing? Just like
                those high-speed moments, our journey together has been an
                incredible ride! 🏁
              </p>
            </div>
          </div>
        </div>

        {/* Continue Button */}
        {showContinue && (
          <div className="text-center animate-fade-in">
            <button
              onClick={onNext}
              className="px-10 py-5 bg-gradient-to-r from-amber-400 via-orange-500 to-pink-500 text-white font-bold text-2xl rounded-full shadow-[0_0_40px_rgba(251,191,36,0.6)] hover:shadow-[0_0_60px_rgba(251,191,36,0.8)] transform hover:scale-110 transition-all duration-300 border-4 border-white/70 hover:border-white"
            >
              🚀 Face the Final Boss! 🚀
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
