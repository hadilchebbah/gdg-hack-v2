import { useState } from "react";
import { RecipeIntro } from "./RecipeIntro";
import { SortingActivity } from "./SortingActivity";
import { AlgorithmQCM } from "./AlgorithmQCM";
import { LevelHeader } from "./LevelHeader";
import { CompletionModal } from "./CompletionModal";
import { ArrowLeft } from "lucide-react";
import { Button } from "./ui/button";

type Step = "recipe" | "sorting" | "qcm" | "complete";

interface LearningGameProps {
  onBackToHome: () => void;
}

export function LearningGame({ onBackToHome }: LearningGameProps) {
  const [currentStep, setCurrentStep] = useState<Step>("recipe");
  const [starsEarned, setStarsEarned] = useState(0);

  const handleRecipeComplete = () => {
    setStarsEarned(1);
    setCurrentStep("sorting");
  };

  const handleSortingComplete = () => {
    setStarsEarned(2);
    setCurrentStep("qcm");
  };

  const handleQCMComplete = () => {
    setStarsEarned(3);
    setCurrentStep("complete");
  };

  const restartLevel = () => {
    setCurrentStep("recipe");
    setStarsEarned(0);
  };

  return (
    <div className="min-h-screen bg-[#F3F4FF]">
      <div className="container mx-auto px-6 py-8 max-w-4xl">
        <Button
          onClick={onBackToHome}
          variant="outline"
          className="mb-4 border-2 border-[#DAB2FF] text-[#8200DB] hover:bg-[#F3E8FF]"
        >
          <ArrowLeft className="mr-2 w-4 h-4" />
          Back to Home
        </Button>

        <LevelHeader 
          level={0} 
          title="Intro to Algorithms" 
          starsEarned={starsEarned}
          totalStars={3}
        />

        <div className="mt-8">
          {currentStep === "recipe" && (
            <RecipeIntro onComplete={handleRecipeComplete} />
          )}
          
          {currentStep === "sorting" && (
            <SortingActivity onComplete={handleSortingComplete} />
          )}
          
          {currentStep === "qcm" && (
            <AlgorithmQCM onComplete={handleQCMComplete} />
          )}

          {currentStep === "complete" && (
            <CompletionModal 
              onRestart={restartLevel}
              starsEarned={3}
            />
          )}
        </div>
      </div>
    </div>
  );
}
