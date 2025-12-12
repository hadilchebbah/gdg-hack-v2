import { useState } from "react";
import { Trophy, Sparkles, RefreshCcw, CheckCircle2 } from "lucide-react";
import { Button } from "../ui/button";

interface Pair {
  left: string;
  right: string;
}

interface MatchPairsChallengeProps {
  title: string;
  instruction: string;
  pairs: Pair[];
  onNext: () => void;
  onPrevious?: () => void;
  questionNumber: number;
  totalQuestions: number;
  hasPrevious?: boolean;
}

export function MatchPairsChallenge({
  title,
  instruction,
  pairs,
  onNext,
  onPrevious,
  questionNumber,
  totalQuestions,
  hasPrevious = false
}: MatchPairsChallengeProps) {
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [selectedRight, setSelectedRight] = useState<string | null>(null);
  const [matches, setMatches] = useState<Map<string, string>>(new Map());

  const progress = (questionNumber / totalQuestions) * 100;

  const handleLeftClick = (item: string) => {
    setSelectedLeft(item);
    
    // If right is already selected, try to match
    if (selectedRight) {
      checkMatch(item, selectedRight);
    }
  };

  const handleRightClick = (item: string) => {
    setSelectedRight(item);
    
    // If left is already selected, try to match
    if (selectedLeft) {
      checkMatch(selectedLeft, item);
    }
  };

  const checkMatch = (left: string, right: string) => {
    // Check if this is a correct pair
    const isCorrectPair = pairs.some(pair => pair.left === left && pair.right === right);
    
    if (isCorrectPair) {
      setMatches(new Map(matches.set(left, right)));
      setSelectedLeft(null);
      setSelectedRight(null);
    } else {
      // Flash incorrect - reset after a moment
      setTimeout(() => {
        setSelectedLeft(null);
        setSelectedRight(null);
      }, 500);
    }
  };

  const handleReset = () => {
    setMatches(new Map());
    setSelectedLeft(null);
    setSelectedRight(null);
  };

  const isComplete = matches.size === pairs.length;
  
  // Shuffle right items for display
  const rightItems = [...pairs.map(p => p.right)].sort(() => Math.random() - 0.5);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EEF2FF] via-[#FAF5FF] to-[#FDF2F8] py-8">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-white rounded-2xl p-8 border-4 border-[#E9D4FF] shadow-lg">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Trophy className="w-8 h-8 text-[#9810FA]" />
              <h2 className="text-lg text-[#9810FA]">{title}</h2>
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

          {/* Instruction */}
          <div className="mb-6 flex items-center gap-2 text-[#6E11B0]">
            <span className="text-2xl">⚡</span>
            <p>{instruction}</p>
          </div>

          {/* Matching Grid */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            {/* Left Column */}
            <div className="space-y-3">
              {pairs.map((pair) => {
                const isMatched = matches.has(pair.left);
                const isSelected = selectedLeft === pair.left;
                
                return (
                  <button
                    key={pair.left}
                    onClick={() => !isMatched && handleLeftClick(pair.left)}
                    disabled={isMatched}
                    className={`w-full p-4 rounded-2xl border-2 transition-all ${
                      isMatched
                        ? 'bg-green-50 border-green-400 cursor-not-allowed'
                        : isSelected
                        ? 'bg-purple-100 border-[#9810FA] shadow-lg'
                        : 'bg-white border-[#E9D4FF] hover:border-[#DAB2FF] hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[#364153]">{pair.left}</span>
                      {isMatched && <CheckCircle2 className="w-5 h-5 text-green-600" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Column */}
            <div className="space-y-3">
              {rightItems.map((item) => {
                const isMatched = Array.from(matches.values()).includes(item);
                const isSelected = selectedRight === item;
                
                return (
                  <button
                    key={item}
                    onClick={() => !isMatched && handleRightClick(item)}
                    disabled={isMatched}
                    className={`w-full p-4 rounded-2xl border-2 transition-all ${
                      isMatched
                        ? 'bg-green-50 border-green-400 cursor-not-allowed'
                        : isSelected
                        ? 'bg-purple-100 border-[#9810FA] shadow-lg'
                        : 'bg-white border-[#E9D4FF] hover:border-[#DAB2FF] hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[#364153]">{item}</span>
                      {isMatched && <CheckCircle2 className="w-5 h-5 text-green-600" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Success Message */}
          {isComplete && (
            <div className="mb-6 bg-green-50 border-2 border-green-300 rounded-xl p-4">
              <p className="text-green-700 text-center">🎉 Perfect! All pairs matched correctly!</p>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between">
            <div className="flex gap-3">
              {hasPrevious && (
                <Button
                  onClick={onPrevious}
                  variant="outline"
                  className="border-2 border-[#DAB2FF] text-[#8200DB] hover:bg-[#F3E8FF]"
                >
                  ← Previous
                </Button>
              )}
            </div>

            <div className="flex gap-3">
              <Button
                onClick={handleReset}
                variant="outline"
                className="border-2 border-[#9810FA] text-[#9810FA] hover:bg-purple-50"
              >
                <RefreshCcw className="w-4 h-4 mr-2" />
                Reset Game
              </Button>
              
              <Button
                onClick={onNext}
                disabled={!isComplete}
                className="bg-gradient-to-r from-[#9810FA] to-[#7F22FE] hover:opacity-90 disabled:opacity-50"
              >
                Next →
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
