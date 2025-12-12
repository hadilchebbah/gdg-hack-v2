import { useState } from "react";
import { Trophy, Sparkles, GripVertical, CheckCircle2 } from "lucide-react";
import { Button } from "../ui/button";

interface SequenceItem {
  id: string;
  text: string;
  order: number; // Correct order position (1, 2, 3, 4...)
}

interface SequenceOrderChallengeProps {
  title: string;
  instruction: string;
  items: SequenceItem[];
  onNext: () => void;
  onPrevious?: () => void;
  questionNumber: number;
  totalQuestions: number;
  hasPrevious?: boolean;
}

export function SequenceOrderChallenge({
  title,
  instruction,
  items,
  onNext,
  onPrevious,
  questionNumber,
  totalQuestions,
  hasPrevious = false
}: SequenceOrderChallengeProps) {
  const [orderedItems, setOrderedItems] = useState<SequenceItem[]>(
    [...items].sort(() => Math.random() - 0.5)
  );
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const progress = (questionNumber / totalQuestions) * 100;

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (dropIndex: number) => {
    if (draggedIndex === null) return;

    const newItems = [...orderedItems];
    const draggedItem = newItems[draggedIndex];
    
    // Remove from old position
    newItems.splice(draggedIndex, 1);
    // Insert at new position
    newItems.splice(dropIndex, 0, draggedItem);
    
    setOrderedItems(newItems);
    setDraggedIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  // Check if order is correct
  const isCorrect = orderedItems.every((item, index) => item.order === index + 1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EEF2FF] via-[#FAF5FF] to-[#FDF2F8] py-8">
      <div className="max-w-3xl mx-auto px-6">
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
          <div className="bg-gradient-to-r from-[#F3E8FF] to-[#EDE9FE] rounded-2xl p-4 mb-6 border-l-4 border-[#9810FA]">
            <p className="text-[#6E11B0]">{instruction}</p>
          </div>

          {/* Sequence Items */}
          <div className="space-y-3 mb-6">
            {orderedItems.map((item, index) => (
              <div
                key={item.id}
                draggable
                onDragStart={() => handleDragStart(index)}
                onDragOver={handleDragOver}
                onDrop={() => handleDrop(index)}
                onDragEnd={handleDragEnd}
                className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all cursor-move ${
                  draggedIndex === index
                    ? 'opacity-50 scale-95'
                    : 'hover:shadow-md'
                } ${
                  isCorrect
                    ? 'bg-green-50 border-green-400'
                    : 'bg-white border-[#E9D4FF] hover:border-[#DAB2FF]'
                }`}
              >
                <GripVertical className="w-5 h-5 text-[#9810FA] flex-shrink-0" />
                
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 flex-shrink-0 ${
                  isCorrect
                    ? 'bg-green-500 border-green-600'
                    : 'bg-white border-[#DAB2FF]'
                }`}>
                  {isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  ) : (
                    <span className="text-sm text-[#9810FA]">{index + 1}</span>
                  )}
                </div>
                
                <div className="flex-1">
                  <p className="text-[#364153]">{item.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Success Message */}
          {isCorrect && (
            <div className="mb-6 bg-green-50 border-2 border-green-300 rounded-xl p-4">
              <p className="text-green-700 text-center">🎉 Perfect! The sequence is in the correct order!</p>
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
  );
}
