import { useState } from "react";
import { Trophy, Sparkles, Coffee, User, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "../ui/button";

interface CustomerOrderChallengeProps {
  onNext: () => void;
  onPrevious?: () => void;
  questionNumber: number;
  totalQuestions: number;
  hasPrevious?: boolean;
}

export function CustomerOrderChallenge({
  onNext,
  onPrevious,
  questionNumber,
  totalQuestions,
  hasPrevious = false
}: CustomerOrderChallengeProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [customerReturns, setCustomerReturns] = useState(false);

  const progress = (questionNumber / totalQuestions) * 100;

  const handleOptionClick = (option: number) => {
    if (!showResult) {
      setSelectedOption(option);
      setShowResult(true);
      
      // Show customer returning after a brief delay
      setTimeout(() => {
        setCustomerReturns(true);
      }, 1500);
    }
  };

  const isCorrect = selectedOption === 2;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EEF2FF] via-[#FAF5FF] to-[#FDF2F8] py-8">
      <div className="max-w-3xl mx-auto px-6">
        <div className="bg-white rounded-2xl p-8 border-4 border-[#E9D4FF] shadow-lg">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Trophy className="w-8 h-8 text-[#9810FA]" />
              <h2 className="text-lg text-[#9810FA]">Customer Order Challenge</h2>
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

          {/* Scenario */}
          <div className="mb-6">
            {/* Customer Order */}
            <div className="bg-gradient-to-r from-[#F3E8FF] to-[#EDE9FE] rounded-2xl p-6 mb-4 border-l-4 border-[#9810FA]">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-white rounded-full p-3 border-2 border-[#9810FA]">
                  <User className="w-8 h-8 text-[#9810FA]" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-[#6E11B0] mb-1">Customer says:</p>
                  <div className="bg-white rounded-xl p-3 border-2 border-[#DAB2FF]">
                    <p className="text-[#1E2939] flex items-center gap-2">
                      <Coffee className="w-5 h-5 text-[#9810FA]" />
                      "I want coffee"
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Question */}
            <div className="bg-[#FFF8E1] border-2 border-[#FFD54F] rounded-xl p-4 mb-4">
              <p className="text-[#1E2939]">
                <span className="text-[#F57C00]">💡 Question:</span> What's the best way to remember their order?
              </p>
            </div>

            {/* Options */}
            <div className="space-y-3 mb-4">
              <button
                onClick={() => handleOptionClick(1)}
                disabled={showResult}
                className={`w-full p-4 rounded-2xl border-2 transition-all text-left ${
                  selectedOption === 1
                    ? showResult && !isCorrect
                      ? 'bg-red-50 border-red-400'
                      : 'bg-purple-100 border-[#9810FA]'
                    : 'bg-white border-[#E9D4FF] hover:border-[#DAB2FF] hover:shadow-md'
                } ${showResult ? 'cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-white border-2 border-[#DAB2FF] rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
                      <span className="text-[#9810FA]">1</span>
                    </div>
                    <p className="text-[#364153]">Remember in head</p>
                  </div>
                  {selectedOption === 1 && showResult && !isCorrect && (
                    <XCircle className="w-6 h-6 text-red-500" />
                  )}
                </div>
              </button>

              <button
                onClick={() => handleOptionClick(2)}
                disabled={showResult}
                className={`w-full p-4 rounded-2xl border-2 transition-all text-left ${
                  selectedOption === 2
                    ? showResult && isCorrect
                      ? 'bg-green-50 border-green-400'
                      : 'bg-purple-100 border-[#9810FA]'
                    : 'bg-white border-[#E9D4FF] hover:border-[#DAB2FF] hover:shadow-md'
                } ${showResult ? 'cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-white border-2 border-[#DAB2FF] rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
                      <span className="text-[#9810FA]">2</span>
                    </div>
                    <p className="text-[#364153]">Store in variable</p>
                  </div>
                  {selectedOption === 2 && showResult && isCorrect && (
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  )}
                </div>
              </button>
            </div>

            {/* Show code if option 2 selected */}
            {selectedOption === 2 && showResult && (
              <div className="bg-gray-900 rounded-xl p-4 mb-4">
                <pre className="text-green-400 text-sm">
                  <code>drink = "coffee"</code>
                </pre>
              </div>
            )}

            {/* Customer Returns */}
            {customerReturns && (
              <div className={`rounded-2xl p-6 border-l-4 ${
                isCorrect ? 'bg-green-50 border-green-500' : 'bg-red-50 border-red-500'
              }`}>
                <div className="flex items-center gap-4">
                  <div className={`rounded-full p-3 border-2 ${
                    isCorrect ? 'bg-white border-green-500' : 'bg-white border-red-500'
                  }`}>
                    <User className={`w-8 h-8 ${isCorrect ? 'text-green-600' : 'text-red-500'}`} />
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm mb-2 ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                      Customer returns:
                    </p>
                    <div className={`rounded-xl p-3 border-2 ${
                      isCorrect ? 'bg-white border-green-300' : 'bg-white border-red-300'
                    }`}>
                      <p className="text-[#1E2939] mb-2">"What was my order?"</p>
                      {isCorrect ? (
                        <>
                          <div className="flex items-center gap-2 text-green-700">
                            <CheckCircle2 className="w-5 h-5" />
                            <span className="font-medium">drink = "coffee"</span>
                          </div>
                          <p className="text-sm text-green-600 mt-2">✅ You remembered! The variable stored the order.</p>
                        </>
                      ) : (
                        <>
                          <div className="flex items-center gap-2 text-red-700">
                            <XCircle className="w-5 h-5" />
                            <span className="font-medium">You forgot!</span>
                          </div>
                          <p className="text-sm text-red-600 mt-2">❌ Without a variable, the order was lost!</p>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Lesson Box (only show if correct) */}
          {isCorrect && customerReturns && (
            <div className="bg-gradient-to-r from-[#F3E8FF] to-[#EDE9FE] rounded-xl p-5 mb-6 border-l-4 border-[#9810FA]">
              <p className="text-[#1E2939] leading-relaxed">
                <span className="text-[#6E11B0] font-medium">💡 Key Lesson:</span> Variables are like containers that store information. By using <code className="bg-purple-200 px-2 py-1 rounded text-[#6E11B0]">drink = "coffee"</code>, we saved the order and could recall it later!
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

            <Button
              onClick={onNext}
              disabled={!isCorrect || !customerReturns}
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
