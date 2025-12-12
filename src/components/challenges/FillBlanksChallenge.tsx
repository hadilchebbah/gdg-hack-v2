import { useState } from "react";
import { Trophy, Sparkles, RefreshCcw } from "lucide-react";
import { Button } from "../ui/button";

interface FillBlanksChallengeProps {
  title: string;
  instruction: string;
  words: string[];
  template: string; // e.g., "In the world of ___, skilled ___ compete in an epic ___ to claim ___ and become the ultimate ___!"
  correctOrder: string[]; // The correct order of words
  onNext: () => void;
  onPrevious?: () => void;
  questionNumber: number;
  totalQuestions: number;
  hasPrevious?: boolean;
}

export function FillBlanksChallenge({
  title,
  instruction,
  words,
  template,
  correctOrder,
  onNext,
  onPrevious,
  questionNumber,
  totalQuestions,
  hasPrevious = false
}: FillBlanksChallengeProps) {
  const [availableWords, setAvailableWords] = useState<string[]>(words);
  const [filledBlanks, setFilledBlanks] = useState<(string | null)[]>(
    new Array(correctOrder.length).fill(null)
  );
  const [draggedWord, setDraggedWord] = useState<string | null>(null);

  const progress = (questionNumber / totalQuestions) * 100;

  const handleDragStart = (word: string) => {
    setDraggedWord(word);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDropOnBlank = (blankIndex: number) => {
    if (draggedWord) {
      // Remove word from available words
      setAvailableWords(prev => prev.filter(w => w !== draggedWord));
      
      // If there was already a word in this blank, return it to available words
      if (filledBlanks[blankIndex]) {
        setAvailableWords(prev => [...prev, filledBlanks[blankIndex]!]);
      }
      
      // Fill the blank
      const newFilledBlanks = [...filledBlanks];
      newFilledBlanks[blankIndex] = draggedWord;
      setFilledBlanks(newFilledBlanks);
      
      setDraggedWord(null);
    }
  };

  const handleRemoveFromBlank = (blankIndex: number) => {
    const word = filledBlanks[blankIndex];
    if (word) {
      setAvailableWords(prev => [...prev, word]);
      const newFilledBlanks = [...filledBlanks];
      newFilledBlanks[blankIndex] = null;
      setFilledBlanks(newFilledBlanks);
    }
  };

  const handleReset = () => {
    setAvailableWords(words);
    setFilledBlanks(new Array(correctOrder.length).fill(null));
  };

  const isCorrect = filledBlanks.every((word, index) => word === correctOrder[index]);
  const allFilled = filledBlanks.every(word => word !== null);

  // Split template by blanks
  const renderTemplate = () => {
    const parts = template.split('___');
    return (
      <div className="text-[#364153] text-lg leading-relaxed">
        {parts.map((part, index) => (
          <span key={index}>
            {part}
            {index < parts.length - 1 && (
              <span
                onDragOver={handleDragOver}
                onDrop={() => handleDropOnBlank(index)}
                onClick={() => handleRemoveFromBlank(index)}
                className={`inline-block min-w-[120px] mx-1 px-4 py-1 rounded-lg border-2 border-dashed ${
                  filledBlanks[index]
                    ? 'bg-purple-100 border-[#9810FA] cursor-pointer'
                    : 'bg-white border-[#DAB2FF]'
                } transition-all`}
              >
                {filledBlanks[index] || '________'}
              </span>
            )}
          </span>
        ))}
      </div>
    );
  };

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
            <span className="text-2xl">🎮</span>
            <p>{instruction}</p>
          </div>

          {/* Available Words */}
          <div className="mb-6 flex flex-wrap gap-3">
            {availableWords.map((word, index) => (
              <div
                key={`${word}-${index}`}
                draggable
                onDragStart={() => handleDragStart(word)}
                className="bg-white border-2 border-[#DAB2FF] rounded-xl px-4 py-2 cursor-move hover:shadow-md hover:border-[#9810FA] transition-all"
              >
                <span className="text-[#364153]">{word}</span>
              </div>
            ))}
          </div>

          {/* Template with Blanks */}
          <div className="bg-gradient-to-r from-[#F3E8FF] to-[#EDE9FE] rounded-2xl p-6 mb-6 border-l-4 border-[#9810FA]">
            {renderTemplate()}
          </div>

          {/* Success Message */}
          {allFilled && isCorrect && (
            <div className="mb-6 bg-green-50 border-2 border-green-300 rounded-xl p-4">
              <p className="text-green-700 text-center">🎉 Perfect! You filled all the blanks correctly!</p>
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
                disabled={!isCorrect}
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
