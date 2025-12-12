import { useState } from "react";
import { Trophy, Sparkles, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "../ui/button";

interface Choice {
  id: string;
  text: string;
}

interface QCMChallengeProps {
  question: string;
  choices: Choice[];
  correctAnswer: string;
  onNext: () => void;
  onPrevious?: () => void;
  questionNumber: number;
  totalQuestions: number;
  hasPrevious?: boolean;
}

export function QCMChallenge({
  question,
  choices,
  correctAnswer,
  onNext,
  onPrevious,
  questionNumber,
  totalQuestions,
  hasPrevious = false
}: QCMChallengeProps) {
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleChoiceClick = (choiceId: string) => {
    if (!showResult) {
      setSelectedChoice(choiceId);
    }
  };

  const handleSubmit = () => {
    if (selectedChoice) {
      setShowResult(true);
    }
  };

  const handleNext = () => {
    if (selectedChoice === correctAnswer) {
      onNext();
    }
  };

  const isCorrect = selectedChoice === correctAnswer;
  const progress = (questionNumber / totalQuestions) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EEF2FF] via-[#FAF5FF] to-[#FDF2F8] py-8">
      <div className="max-w-3xl mx-auto px-6">
        <div className="bg-white rounded-2xl p-8 border-4 border-[#E9D4FF] shadow-lg">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Trophy className="w-8 h-8 text-[#9810FA]" />
              <h2 className="text-lg text-[#9810FA]">Quiz Challenge</h2>
            </div>
            <div className="bg-purple-100 rounded-full px-4 py-2 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#9810FA]" />
              <span className="text-[#6E11B0]">Question {questionNumber} / {totalQuestions}</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="bg-purple-100 h-3 rounded-full overflow-hidden shadow-inner">
              <div 
                className="bg-gradient-to-r from-[#9810FA] to-[#7F22FE] h-full rounded-full transition-all duration-500 shadow-lg"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <div className="bg-gradient-to-r from-[#F3E8FF] to-[#EDE9FE] rounded-2xl p-6 mb-6 border-l-4 border-[#9810FA]">
            <p className="text-[#1E2939] text-xl">{question}</p>
          </div>

          {/* Choices */}
          <div className="space-y-4 mb-6">
            {choices.map((choice, index) => {
              const letter = String.fromCharCode(65 + index); // A, B, C, D
              const isSelected = selectedChoice === choice.id;
              const isCorrectChoice = choice.id === correctAnswer;
              
              let borderClass = "border-2 border-[#E9D4FF]";
              let bgClass = "bg-white";
              
              if (showResult && isSelected) {
                if (isCorrect) {
                  borderClass = "border-4 border-[#00C950]";
                  bgClass = "bg-green-50";
                } else {
                  borderClass = "border-4 border-red-400";
                  bgClass = "bg-red-50";
                }
              } else if (showResult && isCorrectChoice) {
                borderClass = "border-4 border-[#00C950]";
                bgClass = "bg-green-50";
              } else if (isSelected) {
                borderClass = "border-4 border-[#9810FA]";
                bgClass = "bg-gradient-to-r from-[#F3E8FF] to-[#EDE9FE]";
              }

              return (
                <button
                  key={choice.id}
                  onClick={() => handleChoiceClick(choice.id)}
                  disabled={showResult}
                  className={`w-full ${bgClass} ${borderClass} rounded-2xl p-4 transition-all hover:shadow-md disabled:cursor-not-allowed`}
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-white border-2 border-[#DAB2FF] rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
                      <span className="text-[#9810FA] uppercase">{letter}</span>
                    </div>
                    <p className="text-[#364153] text-left flex-1">{choice.text}</p>
                    {showResult && isSelected && (
                      isCorrect ? (
                        <CheckCircle2 className="w-6 h-6 text-green-600" />
                      ) : (
                        <XCircle className="w-6 h-6 text-red-500" />
                      )
                    )}
                    {showResult && !isSelected && isCorrectChoice && (
                      <CheckCircle2 className="w-6 h-6 text-green-600" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Result Message */}
          {showResult && (
            <div className={`mb-6 rounded-xl p-4 ${isCorrect ? 'bg-green-50 border-2 border-green-300' : 'bg-red-50 border-2 border-red-300'}`}>
              <p className={`text-center ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                {isCorrect ? '🎉 Correct! Well done!' : '❌ Not quite right. Try again!'}
              </p>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between">
            {hasPrevious ? (
              <Button
                onClick={onPrevious}
                variant="outline"
                className="border-2 border-[#DAB2FF] text-[#8200DB] hover:bg-[#F3E8FF]"
              >
                ← Previous
              </Button>
            ) : (
              <div></div>
            )}

            {!showResult ? (
              <Button
                onClick={handleSubmit}
                disabled={!selectedChoice}
                className="bg-gradient-to-r from-[#9810FA] to-[#7F22FE] hover:opacity-90 disabled:opacity-50"
              >
                Submit Answer
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                disabled={!isCorrect}
                className="bg-gradient-to-r from-[#9810FA] to-[#7F22FE] hover:opacity-90 disabled:opacity-50"
              >
                Next →
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
