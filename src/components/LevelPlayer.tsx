import { useState } from "react";
import { RecipeIntro } from "./RecipeIntro";
import { SortingActivity } from "./SortingActivity";
import { AlgorithmQCM } from "./AlgorithmQCM";
import { QCMChallenge } from "./challenges/QCMChallenge";
import { FillBlanksChallenge } from "./challenges/FillBlanksChallenge";
import { MatchPairsChallenge } from "./challenges/MatchPairsChallenge";
import { SequenceOrderChallenge } from "./challenges/SequenceOrderChallenge";
import { CustomerOrderChallenge } from "./challenges/CustomerOrderChallenge";
import { LessonScreen } from "./challenges/LessonScreen";
import { CompletionModal } from "./CompletionModal";
import { LevelHeader } from "./LevelHeader";
import { ArrowLeft } from "lucide-react";
import { Button } from "./ui/button";

interface LevelPlayerProps {
  levelId: number;
  onBackToDashboard: () => void;
  onContinueToNextLevel?: (nextLevelId: number) => void;
}

export function LevelPlayer({ levelId, onBackToDashboard, onContinueToNextLevel }: LevelPlayerProps) {
  const [currentChallengeIndex, setCurrentChallengeIndex] = useState(0);
  const [starsEarned, setStarsEarned] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  // Level 0: Intro to Algorithms
  const level0Challenges = [
    { type: "recipe", component: RecipeIntro },
    { type: "sorting", component: SortingActivity },
    { type: "qcm", component: AlgorithmQCM }
  ];

  // Level 1: Variables & Types
  const level1Challenges = [
    {
      type: "customer-order",
      props: {
        questionNumber: 1,
        totalQuestions: 5
      }
    },
    {
      type: "match-pairs",
      props: {
        title: "Match Animals with Their Habitat",
        instruction: "Click on items from left and right columns to match pairs:",
        pairs: [
          { left: "🦁 Lion", right: "🌳 Forest" },
          { left: "🐟 Fish", right: "🌊 Sea" },
          { left: "🦅 Bird", right: "☁️ Sky" }
        ],
        questionNumber: 2,
        totalQuestions: 5
      }
    },
    {
      type: "lesson",
      props: {
        title: "Variables & Data Types",
        description: "Understanding how to store and organize data",
        points: [
          {
            icon: "📦",
            title: "Variables are containers",
            description: "Variables are like labeled boxes that hold information. You can store data and use it later!",
            example: 'name = "John Doe"\nage = 25'
          },
          {
            icon: "🔢",
            title: "Integer",
            description: "A number with no decimal part",
            example: "score = 3\nlevel = 10"
          },
          {
            icon: "📊",
            title: "Float",
            description: "A number with a decimal part",
            example: "temperature = 5.5\nprice = 19.99"
          },
          {
            icon: "✅",
            title: "Boolean",
            description: "Can be either True or False",
            example: "is_active = True\nhas_permission = False"
          },
          {
            icon: "📝",
            title: "String",
            description: "Text made up of characters or words",
            example: 'message = "Hello World"\nname = "John Doe"'
          }
        ],
        questionNumber: 3,
        totalQuestions: 5
      }
    },
    {
      type: "match-pairs",
      props: {
        title: "Match Types with Definitions",
        instruction: "Match each data type with its correct definition:",
        pairs: [
          { left: "Integer", right: "Number with no decimal (e.g., 3)" },
          { left: "Float", right: "Number with decimal (e.g., 5.5)" },
          { left: "Boolean", right: "True or False value" },
          { left: "String", right: 'Text characters (e.g., "John")' }
        ],
        questionNumber: 4,
        totalQuestions: 5
      }
    },
    {
      type: "qcm-custom",
      props: {
        question: "Which variable type would you use to store a person's name?",
        choices: [
          { id: "a", text: "Integer" },
          { id: "b", text: "Float" },
          { id: "c", text: "Boolean" },
          { id: "d", text: "String" }
        ],
        correctAnswer: "d",
        questionNumber: 5,
        totalQuestions: 5
      }
    }
  ];

  // Level 2: If/Else
  const level2Challenges = [
    {
      type: "qcm-custom",
      props: {
        question: "It's raining outside. What should you do?",
        choices: [
          { id: "a", text: "Play football outside" },
          { id: "b", text: "Stay at home" },
          { id: "c", text: "Go swimming" },
          { id: "d", text: "Have a picnic" }
        ],
        correctAnswer: "b",
        questionNumber: 1,
        totalQuestions: 3
      }
    },
    {
      type: "qcm-custom",
      props: {
        question: "What will be the output of this code?\n\ntemperature = 25\n\nif temperature > 30:\n    print('Hot day!')\nelse:\n    print('Pleasant day!')",
        choices: [
          { id: "a", text: "'Hot day!'" },
          { id: "b", text: "'Pleasant day!'" },
          { id: "c", text: "No output" },
          { id: "d", text: "Error" }
        ],
        correctAnswer: "b",
        questionNumber: 2,
        totalQuestions: 3
      }
    },
    {
      type: "qcm-custom",
      props: {
        question: "What will this code print?\n\nscore = 75\n\nif score >= 90:\n    grade = 'A'\nelif score >= 80:\n    grade = 'B'\nelif score >= 70:\n    grade = 'C'\nelse:\n    grade = 'D'\n\nprint(grade)",
        choices: [
          { id: "a", text: "'A'" },
          { id: "b", text: "'B'" },
          { id: "c", text: "'C'" },
          { id: "d", text: "'D'" }
        ],
        correctAnswer: "c",
        questionNumber: 3,
        totalQuestions: 3
      }
    }
  ];

  // Level 3: Loops
  const level3Challenges = [
    {
      type: "fill-blanks",
      props: {
        title: "Complete the Loop",
        instruction: "Drag the words into the blank spaces to write a loop 10 times:",
        words: ["for", "i", "in", "range", "10", "print"],
        template: "___ ___ ___ ___(___): ___(i)",
        correctOrder: ["for", "i", "in", "range", "10", "print"],
        questionNumber: 1,
        totalQuestions: 3
      }
    },
    {
      type: "sequence-order",
      props: {
        title: "Order the Gem Collection Code",
        instruction: "Arrange the code lines in the correct order:",
        items: [
          { id: "1", text: "total_gems ← 0", order: 1 },
          { id: "2", text: "FOR room FROM 0 TO 2 DO", order: 2 },
          { id: "3", text: "gems_in_room ← check_room(room)", order: 3 },
          { id: "4", text: "IF gems_in_room > 0 THEN", order: 4 },
          { id: "5", text: "total_gems ← total_gems + gems_in_room", order: 5 },
          { id: "6", text: "ELSE PRINT 'Room is empty'", order: 6 },
          { id: "7", text: "PRINT 'Total gems found: ' + total_gems", order: 7 }
        ],
        questionNumber: 2,
        totalQuestions: 3
      }
    },
    {
      type: "qcm-custom",
      props: {
        question: "How many times will 'Hello' be printed?\n\nfor i in range(5):\n    print('Hello')",
        choices: [
          { id: "a", text: "4 times" },
          { id: "b", text: "5 times" },
          { id: "c", text: "6 times" },
          { id: "d", text: "Infinite times" }
        ],
        correctAnswer: "b",
        questionNumber: 3,
        totalQuestions: 3
      }
    }
  ];

  const levelData: Record<number, any> = {
    0: {
      title: "Intro to Algorithms",
      totalStars: 3,
      challenges: level0Challenges
    },
    1: {
      title: "Variables & Types",
      totalStars: 3,
      challenges: level1Challenges
    },
    2: {
      title: "Conditions (if/else)",
      totalStars: 3,
      challenges: level2Challenges
    },
    3: {
      title: "Loops (for & while)",
      totalStars: 3,
      challenges: level3Challenges
    }
  };

  const currentLevel = levelData[levelId];
  if (!currentLevel) {
    return <div>Level not found</div>;
  }

  const currentChallenge = currentLevel.challenges[currentChallengeIndex];

  const handleNext = () => {
    const newStars = Math.min(starsEarned + 1, currentLevel.totalStars);
    setStarsEarned(newStars);

    if (currentChallengeIndex < currentLevel.challenges.length - 1) {
      setCurrentChallengeIndex(currentChallengeIndex + 1);
    } else {
      setIsComplete(true);
    }
  };

  const handlePrevious = () => {
    if (currentChallengeIndex > 0) {
      setCurrentChallengeIndex(currentChallengeIndex - 1);
    }
  };

  const handleRestart = () => {
    setCurrentChallengeIndex(0);
    setStarsEarned(0);
    setIsComplete(false);
  };

  if (isComplete) {
    return (
      <div className="min-h-screen bg-[#F3F4FF]">
        <div className="container mx-auto px-6 py-8 max-w-4xl">
          <Button
            onClick={onBackToDashboard}
            variant="outline"
            className="mb-4 border-2 border-[#DAB2FF] text-[#8200DB] hover:bg-[#F3E8FF]"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            Back to Dashboard
          </Button>
          <CompletionModal 
            onRestart={handleRestart} 
            starsEarned={starsEarned}
            onContinueToNextLevel={() => {
              // Continue to next level
              const nextLevelId = levelId + 1;
              if (levelData[nextLevelId]) {
                setCurrentChallengeIndex(0);
                setStarsEarned(0);
                setIsComplete(false);
                // Update the parent to navigate to next level
                if (onContinueToNextLevel) {
                  onContinueToNextLevel(nextLevelId);
                } else {
                  window.location.hash = `level-${nextLevelId}`;
                  // Reload with next level (temporary solution)
                  // Better approach would be to lift state up to App
                }
              }
            }}
          />
        </div>
      </div>
    );
  }

  // Render the appropriate challenge component
  const renderChallenge = () => {
    if (currentChallenge.type === "recipe") {
      return <RecipeIntro onComplete={handleNext} />;
    }
    
    if (currentChallenge.type === "sorting") {
      return <SortingActivity onComplete={handleNext} />;
    }
    
    if (currentChallenge.type === "qcm") {
      return <AlgorithmQCM onComplete={handleNext} />;
    }

    if (currentChallenge.type === "qcm-custom") {
      return (
        <QCMChallenge
          {...currentChallenge.props}
          onNext={handleNext}
          onPrevious={currentChallengeIndex > 0 ? handlePrevious : undefined}
          hasPrevious={currentChallengeIndex > 0}
        />
      );
    }

    if (currentChallenge.type === "fill-blanks") {
      return (
        <FillBlanksChallenge
          {...currentChallenge.props}
          onNext={handleNext}
          onPrevious={currentChallengeIndex > 0 ? handlePrevious : undefined}
          hasPrevious={currentChallengeIndex > 0}
        />
      );
    }

    if (currentChallenge.type === "match-pairs") {
      return (
        <MatchPairsChallenge
          {...currentChallenge.props}
          onNext={handleNext}
          onPrevious={currentChallengeIndex > 0 ? handlePrevious : undefined}
          hasPrevious={currentChallengeIndex > 0}
        />
      );
    }

    if (currentChallenge.type === "sequence-order") {
      return (
        <SequenceOrderChallenge
          {...currentChallenge.props}
          onNext={handleNext}
          onPrevious={currentChallengeIndex > 0 ? handlePrevious : undefined}
          hasPrevious={currentChallengeIndex > 0}
        />
      );
    }

    if (currentChallenge.type === "customer-order") {
      return (
        <CustomerOrderChallenge
          {...currentChallenge.props}
          onNext={handleNext}
          onPrevious={currentChallengeIndex > 0 ? handlePrevious : undefined}
          hasPrevious={currentChallengeIndex > 0}
        />
      );
    }

    if (currentChallenge.type === "lesson") {
      return (
        <LessonScreen
          {...currentChallenge.props}
          onNext={handleNext}
          onPrevious={currentChallengeIndex > 0 ? handlePrevious : undefined}
          hasPrevious={currentChallengeIndex > 0}
        />
      );
    }

    return null;
  };

  // For Level 0, show the old layout with header
  if (levelId === 0) {
    return (
      <div className="min-h-screen bg-[#F3F4FF]">
        <div className="container mx-auto px-6 py-8 max-w-4xl">
          <Button
            onClick={onBackToDashboard}
            variant="outline"
            className="mb-4 border-2 border-[#DAB2FF] text-[#8200DB] hover:bg-[#F3E8FF]"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            Back to Dashboard
          </Button>

          <LevelHeader 
            level={levelId} 
            title={currentLevel.title} 
            starsEarned={starsEarned}
            totalStars={currentLevel.totalStars}
          />

          <div className="mt-8">
            {renderChallenge()}
          </div>
        </div>
      </div>
    );
  }

  // For other levels, the challenge components handle their own layout
  return renderChallenge();
}