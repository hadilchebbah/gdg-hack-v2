import { Routes, Route, useNavigate, useParams } from "react-router-dom";
import { LandingPage } from "./components/LandingPage";
import { LearningDashboard } from "./components/LearningDashboard";
import { LevelPlayer } from "./components/LevelPlayer";

function LevelPlayerRoute() {
  const params = useParams();
  const navigate = useNavigate();
  const levelId = Number(params.levelId ?? 0);

  return (
    <LevelPlayer
      levelId={levelId}
      onBackToDashboard={() => navigate('/learning')}
      onContinueToNextLevel={(nextLevelId) => navigate(`/level/${nextLevelId}`)}
    />
  );
}

export default function App() {
  const navigate = useNavigate();

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/learning" element={<LearningDashboard onStartLevel={(levelId) => navigate(`/level/${levelId}`)} />} />
      <Route path="/level/:levelId" element={<LevelPlayerRoute />} />
    </Routes>
  );
}