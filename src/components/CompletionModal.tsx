import { Trophy, Star, ArrowRight, RotateCcw } from "lucide-react";
import { Button } from "./ui/button";

interface CompletionModalProps {
  onRestart: () => void;
  starsEarned: number;
  onContinueToNextLevel?: () => void;
}

export function CompletionModal({ onRestart, starsEarned, onContinueToNextLevel }: CompletionModalProps) {
  return (
    <div className="bg-white rounded-2xl p-8 border-2 border-[#E9D4FF]">
      <div className="text-center space-y-6">
        {/* Trophy Animation */}
        <div className="flex justify-center">
          <div className="bg-gradient-to-br from-[#9810FA] to-[#7F22FE] rounded-full p-8 animate-bounce">
            <Trophy className="w-16 h-16 text-white" />
          </div>
        </div>

        {/* Congratulations Message */}
        <div>
          <h2 className="text-3xl text-[#1E2939] mb-2">Level Complete! 🎉</h2>
          <p className="text-xl text-[#364153]">You've mastered the basics!</p>
        </div>

        {/* Stars Display */}
        <div className="bg-gradient-to-r from-[#F3E8FF] to-[#EDE9FE] p-6 rounded-2xl border-2 border-[#E9D4FF]">
          <p className="text-[#6E11B0] mb-4">Stars Earned</p>
          <div className="flex gap-3 justify-center mb-4">
            {Array.from({ length: starsEarned }).map((_, i) => (
              <div 
                key={i}
                className="animate-pulse"
                style={{ animationDelay: `${i * 0.2}s` }}
              >
                <Star className="w-12 h-12 text-[#FFD700] fill-[#FFD700]" />
              </div>
            ))}
          </div>
          <p className="text-2xl text-[#9810FA]">{starsEarned} / 3 Stars</p>
        </div>

        {/* Achievement Summary */}
        <div className="bg-white p-6 rounded-2xl border-2 border-[#E9D4FF] space-y-3">
          <h3 className="text-[#1E2939] mb-4">What You've Learned:</h3>
          
          <div className="flex items-start gap-3 text-left p-3 bg-[#F3E8FF] rounded-xl">
            <div className="text-2xl">🫓</div>
            <div>
              <p className="text-[#1E2939]">Algorithms are like recipes</p>
              <p className="text-sm text-[#364153]">Step-by-step instructions to solve problems</p>
            </div>
          </div>

          <div className="flex items-start gap-3 text-left p-3 bg-[#F3E8FF] rounded-xl">
            <div className="text-2xl">🔢</div>
            <div>
              <p className="text-[#1E2939]">Sorting is fundamental</p>
              <p className="text-sm text-[#364153]">Understanding how to organize data efficiently</p>
            </div>
          </div>

          <div className="flex items-start gap-3 text-left p-3 bg-[#F3E8FF] rounded-xl">
            <div className="text-2xl">⚡</div>
            <div>
              <p className="text-[#1E2939]">Scale matters</p>
              <p className="text-sm text-[#364153]">Algorithms handle millions of items instantly</p>
            </div>
          </div>
        </div>

        {/* Rank Progress */}
        <div className="bg-gradient-to-r from-[#F3E8FF] to-[#EDE9FE] p-6 rounded-2xl border-2 border-[#E9D4FF]">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm text-[#6E11B0]">Current Rank</p>
              <p className="text-xl text-[#1E2939]">Bronze Beginner 🥉</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-[#6E11B0]">Next Level</p>
              <p className="text-[#1E2939]">Variables & Types</p>
            </div>
          </div>
          
          <div className="bg-[#E9D4FF] rounded-full h-3 overflow-hidden">
            <div className="bg-gradient-to-r from-[#9810FA] to-[#7F22FE] h-full w-1/8 transition-all duration-500" />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 pt-4">
          <Button 
            className="w-full bg-gradient-to-r from-[#9810FA] to-[#7F22FE] hover:opacity-90"
            disabled={!onContinueToNextLevel}
            onClick={onContinueToNextLevel}
          >
            Continue to Level 1
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
          
          <Button 
            onClick={onRestart}
            variant="outline"
            className="w-full border-2 border-[#DAB2FF] text-[#8200DB] hover:bg-[#F3E8FF]"
          >
            <RotateCcw className="mr-2 w-4 h-4" />
            Replay Level 0
          </Button>
        </div>

        <p className="text-sm text-[#364153] italic">
          Keep going! You're on your way to becoming an algorithm master! 🚀
        </p>
      </div>
    </div>
  );
}