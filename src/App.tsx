import { useState } from "react";
import { LandingPage } from "./components/LandingPage";
import { LearningDashboard } from "./components/LearningDashboard";
import { LevelPlayer } from "./components/LevelPlayer";

type View = "landing" | "dashboard" | "level";

export default function App() {
  const [currentView, setCurrentView] = useState<View>("landing");
  const [selectedLevel, setSelectedLevel] = useState<number>(0);

  if (currentView === "landing") {
    return <LandingPage onStartLearning={() => setCurrentView("dashboard")} />;
  }

  if (currentView === "dashboard") {
    return (
      <LearningDashboard
        onStartLevel={(levelId) => {
          setSelectedLevel(levelId);
          setCurrentView("level");
        }}
      />
    );
  }

  return (
    <LevelPlayer
      levelId={selectedLevel}
      onBackToDashboard={() => setCurrentView("dashboard")}
      onContinueToNextLevel={(nextLevelId) => {
        setSelectedLevel(nextLevelId);
        setCurrentView("level");
      }}
    />
  );
}