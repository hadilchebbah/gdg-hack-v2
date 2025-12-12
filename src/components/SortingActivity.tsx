import { useState } from "react";
import { ArrowRight, RefreshCw, Shuffle, Sparkles } from "lucide-react";
import { Button } from "./ui/button";

interface SortingActivityProps {
  onComplete: () => void;
}

export function SortingActivity({ onComplete }: SortingActivityProps) {
  const initialNumbers = [7, 3, 9, 1, 5];
  const [numbers, setNumbers] = useState([...initialNumbers]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isSorted, setIsSorted] = useState(false);
  const [showScaleMessage, setShowScaleMessage] = useState(false);
  const [swapCount, setSwapCount] = useState(0);

  const handleNumberClick = (index: number) => {
    if (selectedIndex === null) {
      setSelectedIndex(index);
    } else {
      // Swap the numbers
      const newNumbers = [...numbers];
      [newNumbers[selectedIndex], newNumbers[index]] = [newNumbers[index], newNumbers[selectedIndex]];
      setNumbers(newNumbers);
      setSelectedIndex(null);
      setSwapCount(swapCount + 1);

      // Check if sorted
      const sorted = newNumbers.every((num, i) => i === 0 || num >= newNumbers[i - 1]);
      setIsSorted(sorted);
    }
  };

  const reset = () => {
    setNumbers([...initialNumbers]);
    setSelectedIndex(null);
    setIsSorted(false);
    setShowScaleMessage(false);
    setSwapCount(0);
  };

  const handleContinue = () => {
    if (!showScaleMessage) {
      setShowScaleMessage(true);
    } else {
      onComplete();
    }
  };

  return (
    <div className="bg-white rounded-2xl p-8 border-2 border-[#E9D4FF]">
      {!showScaleMessage ? (
        <>
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-gradient-to-br from-[#9810FA] to-[#7F22FE] rounded-xl p-3">
              <Shuffle className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl text-[#1E2939]">Sorting Challenge</h2>
              <p className="text-[#364153] text-sm">Order the numbers from smallest to largest</p>
            </div>
            <Button 
              onClick={reset}
              variant="outline"
              size="sm"
              className="gap-2 border-2 border-[#DAB2FF] text-[#8200DB] hover:bg-[#F3E8FF]"
            >
              <RefreshCw className="w-4 h-4" />
              Reset
            </Button>
          </div>

          <div className="bg-gradient-to-r from-[#F3E8FF] to-[#EDE9FE] p-6 rounded-2xl border-2 border-[#E9D4FF] mb-6">
            <p className="text-[#364153] mb-4">
              <span className="text-[#1E2939]">Instructions:</span> Click on two numbers to swap their positions. Arrange them in ascending order.
            </p>
            
            <div className="flex gap-4 justify-center mb-6">
              {numbers.map((num, index) => (
                <button
                  key={index}
                  onClick={() => handleNumberClick(index)}
                  className={`w-16 h-16 rounded-xl text-2xl transition-all duration-200 border-2 ${
                    selectedIndex === index
                      ? "bg-gradient-to-br from-[#9810FA] to-[#7F22FE] text-white scale-110 shadow-lg border-[#9810FA]"
                      : "bg-white text-[#1E2939] hover:scale-105 shadow-md border-[#DAB2FF]"
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>

            <div className="text-center text-sm text-[#364153]">
              {selectedIndex !== null ? (
                <p className="text-[#6E11B0]">Click another number to swap</p>
              ) : (
                <p>Swaps made: {swapCount}</p>
              )}
            </div>
          </div>

          {isSorted && (
            <div className="bg-[#E8F5E9] border-2 border-[#81C784] rounded-xl p-5 mb-6">
              <div className="flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-[#388E3C]" />
                <div>
                  <p className="text-[#1E2939]">Perfect! You sorted the numbers!</p>
                  <p className="text-[#364153] text-sm">You completed it in {swapCount} swaps</p>
                </div>
              </div>
            </div>
          )}

          <div className="bg-[#FFF8E1] border-2 border-[#FFD54F] rounded-xl p-5">
            <p className="text-[#1E2939] mb-3">
              That was pretty easy, wasn't it?
            </p>
            <p className="text-[#364153]">
              But what if there were <span className="text-[#F57C00]">100 elements</span> or even{" "}
              <span className="text-[#F57C00]">10,000 elements</span>? Wouldn't it be nice if there was a way to do it automatically in a matter of seconds?
            </p>
          </div>

          <Button 
            onClick={handleContinue}
            disabled={!isSorted}
            className="w-full mt-6 bg-gradient-to-r from-[#9810FA] to-[#7F22FE] hover:opacity-90 disabled:opacity-50"
          >
            {isSorted ? "Continue" : "Sort the numbers to continue"}
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-gradient-to-br from-[#9810FA] to-[#7F22FE] rounded-xl p-3">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl text-[#1E2939]">The Power of Algorithms</h2>
              <p className="text-[#364153] text-sm">Solving problems at scale</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#F3E8FF] to-[#EDE9FE] p-6 rounded-2xl border-4 border-l-[#9810FA] border-t-0 border-r-0 border-b-0">
            <p className="text-[#1E2939] leading-relaxed mb-4">
              Fortunately, <span className="text-[#6E11B0]">algorithms exist to solve that problem exactly!</span>
            </p>
            
            <div className="space-y-3">
              <div className="bg-white p-4 rounded-xl border-2 border-[#E9D4FF]">
                <p className="text-[#364153]">
                  <span className="text-[#9810FA]">Sorting Algorithms</span> like Bubble Sort, Quick Sort, and Merge Sort can organize thousands of items instantly.
                </p>
              </div>
              
              <div className="bg-white p-4 rounded-xl border-2 border-[#E9D4FF]">
                <p className="text-[#364153]">
                  <span className="text-[#9810FA]">Search Algorithms</span> help find specific items in massive datasets in milliseconds.
                </p>
              </div>
              
              <div className="bg-white p-4 rounded-xl border-2 border-[#E9D4FF]">
                <p className="text-[#364153]">
                  <span className="text-[#9810FA]">Data Structure Algorithms</span> organize information efficiently for faster processing.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#FFF8E1] border-2 border-[#FFD54F] rounded-xl p-5">
            <p className="text-[#1E2939] leading-relaxed">
              <span className="text-[#F57C00]">💡 Remember:</span> What took you several manual swaps for just 5 numbers, a computer can do for millions of numbers in seconds using the right algorithm!
            </p>
          </div>

          <Button 
            onClick={handleContinue}
            className="w-full bg-gradient-to-r from-[#9810FA] to-[#7F22FE] hover:opacity-90"
          >
            Continue to Quiz
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
