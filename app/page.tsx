"use client";

import { useState } from "react";
import LoadingScreen from "./components/LoadingScreen";
import AchievementScreen from "./components/AchievementScreen";
import LevelSelectScreen from "./components/LevelSelectScreen";
import ReasonsScreen from "./components/ReasonsScreen";
import BossBattleScreen from "./components/BossBattleScreen";
import VictoryScreen from "./components/VictoryScreen";

export default function Home() {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { component: LoadingScreen, name: "loading" },
    { component: AchievementScreen, name: "achievement" },
    { component: LevelSelectScreen, name: "levelSelect" },
    { component: ReasonsScreen, name: "reasons" },
    { component: BossBattleScreen, name: "bossBattle" },
    { component: VictoryScreen, name: "victory" },
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const CurrentComponent = steps[currentStep].component;

  return (
    <div className="min-h-screen w-full overflow-hidden">
      <CurrentComponent onNext={handleNext} currentStep={currentStep} />
    </div>
  );
}
