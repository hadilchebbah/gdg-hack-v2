import { Trophy, Sparkles, BookOpen, ArrowRight } from "lucide-react";
import { Button } from "../ui/button";

interface LessonPoint {
  icon: string;
  title: string;
  description: string;
  example?: string;
}

interface LessonScreenProps {
  title: string;
  description: string;
  points: LessonPoint[];
  onNext: () => void;
  onPrevious?: () => void;
  questionNumber: number;
  totalQuestions: number;
  hasPrevious?: boolean;
}

export function LessonScreen({
  title,
  description,
  points,
  onNext,
  onPrevious,
  questionNumber,
  totalQuestions,
  hasPrevious = false
}: LessonScreenProps) {
  const progress = (questionNumber / totalQuestions) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EEF2FF] via-[#FAF5FF] to-[#FDF2F8] py-8">
      <div className="max-w-3xl mx-auto px-6">
        <div className="bg-white rounded-2xl p-8 border-4 border-[#E9D4FF] shadow-lg">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Trophy className="w-8 h-8 text-[#9810FA]" />
              <h2 className="text-lg text-[#9810FA]">Learn: {title}</h2>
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

          {/* Title Section */}
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-gradient-to-br from-[#9810FA] to-[#7F22FE] rounded-xl p-3">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl text-[#1E2939]">{title}</h3>
              <p className="text-[#6E11B0] text-sm">{description}</p>
            </div>
          </div>

          {/* Lesson Points */}
          <div className="space-y-4 mb-6">
            {points.map((point, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-[#F3E8FF] to-[#EDE9FE] rounded-2xl p-5 border-l-4 border-[#9810FA]"
              >
                <div className="flex items-start gap-4">
                  <div className="text-3xl flex-shrink-0">{point.icon}</div>
                  <div className="flex-1">
                    <h4 className="text-[#1E2939] mb-2">{point.title}</h4>
                    <p className="text-[#364153] text-sm mb-2">{point.description}</p>
                    {point.example && (
                      <div className="bg-gray-900 rounded-lg p-3 mt-3">
                        <pre className="text-green-400 text-sm">
                          <code>{point.example}</code>
                        </pre>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Key Takeaway */}
          <div className="bg-[#FFF8E1] border-2 border-[#FFD54F] rounded-xl p-5 mb-6">
            <p className="text-[#1E2939]">
              <span className="text-[#F57C00]">💡 Remember:</span> Variables are like labeled containers that hold different types of data. Each type has its own purpose and rules!
            </p>
          </div>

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
              className="bg-gradient-to-r from-[#9810FA] to-[#7F22FE] hover:opacity-90"
            >
              Continue
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
