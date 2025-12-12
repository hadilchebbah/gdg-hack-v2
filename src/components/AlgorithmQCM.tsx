import { useState } from "react";
import { CheckCircle2, XCircle, ArrowRight, Trophy } from "lucide-react";
import { Button } from "./ui/button";

interface AlgorithmQCMProps {
  onComplete: () => void;
}

const question = {
  question: "What is an algorithm?",
  choices: [
    { id: "A", text: "A type of computer language used by programmers", correct: false },
    { id: "B", text: "A step-by-step recipe to solve a problem or complete a task", correct: true },
    { id: "C", text: "A mathematical formula that only scientists use", correct: false },
    { id: "D", text: "A fast way to search the internet", correct: false },
  ],
};

export function AlgorithmQCM({ onComplete }: AlgorithmQCMProps) {
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleChoiceSelect = (choiceId: string) => {
    if (!showResult) {
      setSelectedChoice(choiceId);
    }
  };

  const handleSubmit = () => {
    if (selectedChoice) {
      const choice = question.choices.find(c => c.id === selectedChoice);
      const correct = choice?.correct || false;
      setIsCorrect(correct);
      setShowResult(true);
    }
  };

  const handleTryAgain = () => {
    setSelectedChoice(null);
    setShowResult(false);
    setIsCorrect(false);
  };

  return (
    <div className="bg-white rounded-2xl p-8 border-2 border-[#E9D4FF]">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Trophy className="w-8 h-8 text-[#9810FA]" />
          <h2 className="text-[#9810FA]">Quiz Challenge</h2>
        </div>
        <div className="bg-[#E9D4FF] px-4 py-2 rounded-full">
          <p className="text-[#6E11B0] text-sm">Question 1 / 3</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-[#E9D4FF] rounded-full h-3 overflow-hidden mb-6">
        <div className="bg-gradient-to-r from-[#9810FA] to-[#7F22FE] h-full w-1/3 shadow-[0px_4px_6px_-4px_rgba(0,0,0,0.1)]" />
      </div>

      {/* Question Box */}
      <div className="bg-gradient-to-r from-[#F3E8FF] to-[#EDE9FE] p-6 rounded-2xl border-l-4 border-[#9810FA] mb-6">
        <p className="text-[#1E2939] text-lg">{question.question}</p>
      </div>

      {/* Choices */}
      <div className="space-y-3 mb-6">
        {question.choices.map((choice) => {
          const isSelected = selectedChoice === choice.id;
          const showCorrect = showResult && choice.correct;
          const showWrong = showResult && isSelected && !choice.correct;

          return (
            <button
              key={choice.id}
              onClick={() => handleChoiceSelect(choice.id)}
              disabled={showResult}
              className={`w-full text-left p-4 rounded-2xl transition-all duration-200 border-2 ${
                showCorrect
                  ? "bg-[#E8F5E9] border-[#81C784]"
                  : showWrong
                  ? "bg-[#FFEBEE] border-[#E57373]"
                  : isSelected
                  ? "bg-[#F3E8FF] border-[#9810FA]"
                  : "bg-white border-[#E9D4FF] hover:border-[#DAB2FF]"
              } ${showResult ? "cursor-default" : "cursor-pointer"}`}
            >
              <div className="flex items-center gap-3">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  showCorrect
                    ? "bg-[#81C784] border-[#81C784]"
                    : showWrong
                    ? "bg-[#E57373] border-[#E57373]"
                    : isSelected
                    ? "bg-white border-[#DAB2FF]"
                    : "bg-white border-[#DAB2FF]"
                }`}>
                  {showCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  ) : showWrong ? (
                    <XCircle className="w-5 h-5 text-white" />
                  ) : (
                    <span className={`text-sm ${isSelected ? "text-[#9810FA]" : "text-[#9810FA]"}`}>
                      {choice.id}
                    </span>
                  )}
                </div>
                
                <p className={`flex-1 text-[#364153] ${
                  showCorrect || showWrong ? "" : ""
                }`}>
                  {choice.text}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Result Message */}
      {showResult && (
        <div className={`p-5 rounded-xl mb-6 border-2 ${
          isCorrect
            ? "bg-[#E8F5E9] border-[#81C784]"
            : "bg-[#FFEBEE] border-[#E57373]"
        }`}>
          <div className="flex items-center gap-3">
            {isCorrect ? (
              <>
                <CheckCircle2 className="w-6 h-6 text-[#388E3C]" />
                <div>
                  <p className="text-[#1E2939]">Excellent! That's correct! 🎉</p>
                  <p className="text-[#364153] text-sm">
                    An algorithm is indeed a step-by-step recipe to solve a problem - just like the mhajeb recipe!
                  </p>
                </div>
              </>
            ) : (
              <>
                <XCircle className="w-6 h-6 text-[#D32F2F]" />
                <div>
                  <p className="text-[#1E2939]">Not quite right. Try again!</p>
                  <p className="text-[#364153] text-sm">
                    Think about what we learned with the mhajeb recipe...
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      {!showResult ? (
        <Button 
          onClick={handleSubmit}
          disabled={!selectedChoice}
          className="w-full bg-gradient-to-r from-[#9810FA] to-[#7F22FE] hover:opacity-90 disabled:opacity-50"
        >
          Submit Answer
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      ) : isCorrect ? (
        <Button 
          onClick={onComplete}
          className="w-full bg-gradient-to-r from-[#9810FA] to-[#7F22FE] hover:opacity-90"
        >
          Complete Level 0
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      ) : (
        <Button 
          onClick={handleTryAgain}
          variant="outline"
          className="w-full border-2 border-[#DAB2FF] text-[#8200DB] hover:bg-[#F3E8FF]"
        >
          Try Again
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      )}

      {/* Hint */}
      <div className="mt-6 bg-[#E3F2FD] border-2 border-[#90CAF9] rounded-xl p-4">
        <p className="text-sm text-[#1E2939]">
          <span className="text-[#1976D2]">💡 Hint:</span> Remember the three key characteristics we discussed: step-by-step, clear and precise, produces a result.
        </p>
      </div>
    </div>
  );
}
