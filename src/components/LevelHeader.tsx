import { Trophy } from "lucide-react";

interface LevelHeaderProps {
  level: number;
  title: string;
  starsEarned: number;
  totalStars: number;
}

export function LevelHeader({ level, title, starsEarned, totalStars }: LevelHeaderProps) {
  return (
    <div className="bg-white rounded-2xl p-6 border-2 border-[#E9D4FF]">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-[#9810FA] to-[#7F22FE] rounded-xl p-3">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="text-[#6E11B0] text-sm">Level {level}</div>
            <h1 className="text-[#1E2939] text-xl">{title}</h1>
          </div>
        </div>

        <div className="flex gap-1">
          {Array.from({ length: totalStars }).map((_, i) => (
            <div key={i} className="text-2xl">
              {i < starsEarned ? "⭐" : "☆"}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#E9D4FF] rounded-full h-3 overflow-hidden">
        <div 
          className="bg-gradient-to-r from-[#9810FA] to-[#7F22FE] h-full transition-all duration-500 shadow-[0px_4px_6px_-4px_rgba(0,0,0,0.1)]"
          style={{ width: `${(starsEarned / totalStars) * 100}%` }}
        />
      </div>
    </div>
  );
}