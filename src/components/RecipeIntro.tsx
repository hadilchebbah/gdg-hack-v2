import { useState, useEffect } from "react";
import { ChefHat, CheckCircle2, ArrowRight, GripVertical } from "lucide-react";
import { Button } from "./ui/button";

interface RecipeIntroProps {
  onComplete: () => void;
}

interface RecipeStep {
  id: number;
  text: string;
  icon: string;
}

const correctOrder: RecipeStep[] = [
  { id: 1, text: "Make the dough", icon: "🫓" },
  { id: 2, text: "Prepare the chachouka", icon: "🍅" },
  { id: 3, text: "Add filling to center", icon: "🥄" },
  { id: 4, text: "Fold and seal the edges", icon: "👐" },
  { id: 5, text: "Fry on griddle until golden", icon: "🍳" },
  { id: 6, text: "Serve and eat", icon: "🍽️" },
];

// Shuffle the steps for initial state
const shuffleArray = (array: RecipeStep[]) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

export function RecipeIntro({ onComplete }: RecipeIntroProps) {
  const [steps, setSteps] = useState<RecipeStep[]>([]);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  useEffect(() => {
    // Shuffle steps on mount
    setSteps(shuffleArray(correctOrder));
  }, []);

  useEffect(() => {
    // Check if order is correct
    const correct = steps.every((step, index) => step.id === correctOrder[index].id);
    setIsCorrect(correct);
  }, [steps]);

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (dropIndex: number) => {
    if (draggedIndex === null) return;

    const newSteps = [...steps];
    const draggedStep = newSteps[draggedIndex];
    
    // Remove from old position
    newSteps.splice(draggedIndex, 1);
    // Insert at new position
    newSteps.splice(dropIndex, 0, draggedStep);
    
    setSteps(newSteps);
    setDraggedIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const handleContinue = () => {
    if (!showExplanation) {
      setShowExplanation(true);
    } else {
      onComplete();
    }
  };

  const resetOrder = () => {
    setSteps(shuffleArray(correctOrder));
    setIsCorrect(false);
  };

  return (
    <div className="bg-white rounded-2xl p-8 border-2 border-[#E9D4FF]">
      {!showExplanation ? (
        <>
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-gradient-to-br from-[#9810FA] to-[#7F22FE] rounded-xl p-3">
              <ChefHat className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl text-[#1E2939]">Recipe: How to Make Mhajeb</h2>
              <p className="text-[#364153] text-sm">Drag and drop to arrange the steps in the correct order</p>
            </div>
          </div>

          <div className="bg-[#FFF8E1] border-2 border-[#FFD54F] rounded-xl p-4 mb-6">
            <p className="text-[#1E2939] text-sm">
              <span className="text-[#F57C00]">💡 Instructions:</span> Click and hold on a step, then drag it to reorder. Arrange the recipe steps in the correct sequence!
            </p>
          </div>

          <div className="space-y-3 mb-6">
            {steps.map((step, index) => (
              <div
                key={step.id}
                draggable
                onDragStart={() => handleDragStart(index)}
                onDragOver={handleDragOver}
                onDrop={() => handleDrop(index)}
                onDragEnd={handleDragEnd}
                className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-200 border-2 cursor-move ${
                  draggedIndex === index
                    ? "opacity-50 scale-95"
                    : "hover:shadow-md"
                } ${
                  isCorrect
                    ? "bg-gradient-to-r from-[#F3E8FF] to-[#EDE9FE] border-[#DAB2FF]"
                    : "bg-white border-[#E9D4FF] hover:border-[#DAB2FF]"
                }`}
              >
                <GripVertical className="w-5 h-5 text-[#9810FA]" />
                
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  isCorrect
                    ? "bg-[#9810FA] border-[#9810FA]"
                    : "bg-white border-[#DAB2FF]"
                }`}>
                  {isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  ) : (
                    <span className="text-sm text-[#9810FA]">{index + 1}</span>
                  )}
                </div>
                
                <div className="flex-1">
                  <p className="text-[#364153]">{step.text}</p>
                </div>

                <div className="text-3xl">{step.icon}</div>
              </div>
            ))}
          </div>

          {isCorrect && (
            <div className="bg-[#E8F5E9] border-2 border-[#81C784] rounded-xl p-5 mb-6 animate-pulse">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#388E3C]" />
                <div>
                  <p className="text-[#1E2939]">Perfect! You've arranged the steps correctly! 🎉</p>
                  <p className="text-[#364153] text-sm">The recipe is now in the right order</p>
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center gap-3">
            <Button 
              onClick={resetOrder}
              variant="outline"
              className="border-2 border-[#DAB2FF] text-[#8200DB] hover:bg-[#F3E8FF]"
            >
              Shuffle Again
            </Button>
            
            <Button 
              onClick={handleContinue}
              disabled={!isCorrect}
              className="flex-1 bg-gradient-to-r from-[#9810FA] to-[#7F22FE] hover:opacity-90 disabled:opacity-50"
            >
              {isCorrect ? "Continue" : "Arrange steps correctly to continue"}
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-gradient-to-br from-[#9810FA] to-[#7F22FE] rounded-xl p-3">
              <CheckCircle2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl text-[#1E2939]">Understanding Algorithms</h2>
              <p className="text-[#364153] text-sm">Just like a recipe!</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#F3E8FF] to-[#EDE9FE] p-6 rounded-2xl border-4 border-l-[#9810FA] border-t-0 border-r-0 border-b-0">
            <p className="text-[#1E2939] leading-relaxed mb-4">
              <span className="text-[#6E11B0]">Did you notice something?</span> 
              {" "}A recipe is a perfect example of an algorithm!
            </p>
            
            <div className="space-y-3">
              <div className="flex items-start gap-3 bg-white p-3 rounded-xl border-2 border-[#E9D4FF]">
                <div className="text-2xl">1️⃣</div>
                <p className="text-[#364153] pt-1">
                  <span className="text-[#1E2939]">Step-by-step instructions</span> - Each step must be done in order
                </p>
              </div>
              
              <div className="flex items-start gap-3 bg-white p-3 rounded-xl border-2 border-[#E9D4FF]">
                <div className="text-2xl">2️⃣</div>
                <p className="text-[#364153] pt-1">
                  <span className="text-[#1E2939]">Clear and precise</span> - No ambiguity about what to do
                </p>
              </div>
              
              <div className="flex items-start gap-3 bg-white p-3 rounded-xl border-2 border-[#E9D4FF]">
                <div className="text-2xl">3️⃣</div>
                <p className="text-[#364153] pt-1">
                  <span className="text-[#1E2939]">Produces a result</span> - In this case, delicious mhajeb!
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#FFF8E1] border-2 border-[#FFD54F] rounded-xl p-5">
            <p className="text-[#1E2939] leading-relaxed">
              <span className="text-[#F57C00]">💡 Key Insight:</span> Algorithms work exactly like recipes - they're step-by-step instructions that solve a problem or complete a task. The <span className="text-[#6E11B0]">order matters</span> - just like you can't eat the mhajeb before cooking it!
            </p>
          </div>

          <Button 
            onClick={handleContinue}
            className="w-full bg-gradient-to-r from-[#9810FA] to-[#7F22FE] hover:opacity-90"
          >
            Continue to Next Challenge
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
