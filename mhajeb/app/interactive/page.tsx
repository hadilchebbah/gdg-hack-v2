'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, CheckCircle, AlertCircle, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

type ChallengeType = 'drag-drop' | 'mcq' | 'fill-blank' | 'matching';

interface DragStep {
  id: number;
  title: string;
  emoji: string;
}

interface MCQQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

interface MatchingPair {
  id: number;
  left: string;
  right: string;
  matched: boolean;
}

export default function InteractiveLessonSimulation() {
  const [currentChallenge, setCurrentChallenge] = useState<ChallengeType>('drag-drop');
  const [xp, setXp] = useState(0);
  const [streakPoints, setStreakPoints] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);

  // Drag & Drop State
  const [steps, setSteps] = useState<DragStep[]>([
    { id: 1, title: 'Initialize variable', emoji: '📦' },
    { id: 2, title: 'Read input', emoji: '📥' },
    { id: 3, title: 'Process data', emoji: '⚙️' },
    { id: 4, title: 'Output result', emoji: '📤' },
  ]);
  const [draggedStep, setDraggedStep] = useState<DragStep | null>(null);

  // MCQ State
  const [mcqQuestion] = useState<MCQQuestion>({
    id: 1,
    question: 'What is the time complexity of binary search?',
    options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
    correctAnswer: 1,
  });
  const [mcqSelected, setMcqSelected] = useState<number | null>(null);
  const [mcqAnswered, setMcqAnswered] = useState(false);

  // Fill in the Blank State
  const [fillBlankAnswer, setFillBlankAnswer] = useState('');
  const [fillBlankAnswered, setFillBlankAnswered] = useState(false);

  // Matching State
  const [matchingPairs, setMatchingPairs] = useState<MatchingPair[]>([
    { id: 1, left: 'Loop', right: 'Repeat actions', matched: false },
    { id: 2, left: 'Condition', right: 'Make decisions', matched: false },
    { id: 3, left: 'Variable', right: 'Store data', matched: false },
  ]);
  const [selectedLeft, setSelectedLeft] = useState<number | null>(null);

  // Drag & Drop Handlers
  const handleDragStart = (step: DragStep) => {
    setDraggedStep(step);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (targetStep: DragStep) => {
    if (!draggedStep) return;
    const draggedIndex = steps.findIndex(s => s.id === draggedStep.id);
    const targetIndex = steps.findIndex(s => s.id === targetStep.id);
    const newSteps = [...steps];
    [newSteps[draggedIndex], newSteps[targetIndex]] = [newSteps[targetIndex], newSteps[draggedIndex]];
    setSteps(newSteps);
    setDraggedStep(null);

    // Check if correct order
    const correctOrder = [1, 2, 3, 4];
    const currentOrder = newSteps.map(s => s.id);
    if (JSON.stringify(currentOrder) === JSON.stringify(correctOrder)) {
      completeChallenge('Drag & Drop Mastery!', 100);
    }
  };

  // MCQ Handler
  const handleMCQSelect = (optionIndex: number) => {
    setMcqSelected(optionIndex);
    setMcqAnswered(true);
    if (optionIndex === mcqQuestion.correctAnswer) {
      completeChallenge('Correct Answer!', 150);
    } else {
      setStreakPoints(0);
      setTimeout(() => {
        alert('Incorrect. Try again!');
        setMcqAnswered(false);
        setMcqSelected(null);
      }, 500);
    }
  };

  // Fill Blank Handler
  const handleFillBlankSubmit = () => {
    if (fillBlankAnswer.toLowerCase() === 'log n' || fillBlankAnswer.toLowerCase() === 'o(log n)') {
      setFillBlankAnswered(true);
      completeChallenge('Correct Definition!', 120);
    } else {
      setStreakPoints(0);
      alert('Incorrect. The answer is O(log n)');
      setFillBlankAnswer('');
    }
  };

  // Matching Handler
  const handleMatch = (rightId: number) => {
    if (selectedLeft === null) return;
    
    const newPairs = matchingPairs.map(pair => 
      pair.id === selectedLeft 
        ? { ...pair, matched: pair.id === rightId }
        : pair
    );
    
    setMatchingPairs(newPairs);
    setSelectedLeft(null);

    if (newPairs.every(p => p.matched)) {
      completeChallenge('Perfect Matches!', 130);
    }
  };

  // Complete Challenge Handler
  const completeChallenge = (message: string, points: number) => {
    setXp(xp + points);
    setStreakPoints(streakPoints + 1);
    setShowSuccess(true);
    
    setTimeout(() => {
      setShowSuccess(false);
      // Move to next challenge
      const challenges: ChallengeType[] = ['drag-drop', 'mcq', 'fill-blank', 'matching'];
      const nextIndex = (challenges.indexOf(currentChallenge) + 1) % challenges.length;
      setCurrentChallenge(challenges[nextIndex]);
      resetChallenges();
    }, 2000);
  };

  const resetChallenges = () => {
    setSteps([
      { id: 1, title: 'Initialize variable', emoji: '📦' },
      { id: 2, title: 'Read input', emoji: '📥' },
      { id: 3, title: 'Process data', emoji: '⚙️' },
      { id: 4, title: 'Output result', emoji: '📤' },
    ]);
    setMcqSelected(null);
    setMcqAnswered(false);
    setFillBlankAnswer('');
    setFillBlankAnswered(false);
    setMatchingPairs([
      { id: 1, left: 'Loop', right: 'Repeat actions', matched: false },
      { id: 2, left: 'Condition', right: 'Make decisions', matched: false },
      { id: 3, left: 'Variable', right: 'Store data', matched: false },
    ]);
    setSelectedLeft(null);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 to-blue-50">
      {/* Header with Stats */}
      <div className="bg-white border-b shadow-md sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <Link
              href="/learning"
              className="flex items-center gap-2 text-gray-600 hover:text-[#9810FA] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Back</span>
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">Algorithm Challenges</h1>
            <div></div>
          </div>

          {/* Stats Bar */}
          <div className="flex gap-4 flex-wrap">
            <div className="flex items-center gap-2 bg-yellow-50 px-4 py-2 rounded-lg border border-yellow-200">
              <span className="text-2xl">⭐</span>
              <div>
                <p className="text-xs text-gray-600">Total XP</p>
                <p className="text-xl font-bold text-yellow-600">{xp}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-red-50 px-4 py-2 rounded-lg border border-red-200">
              <span className="text-2xl">🔥</span>
              <div>
                <p className="text-xs text-gray-600">Streak</p>
                <p className="text-xl font-bold text-red-600">{streakPoints}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-purple-50 px-4 py-2 rounded-lg border border-purple-200">
              <span className="text-2xl">📊</span>
              <div>
                <p className="text-xs text-gray-600">Level</p>
                <p className="text-xl font-bold text-[#9810FA]">
                  {Math.floor(xp / 100) + 1}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Success Popup */}
        {showSuccess && (
          <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
            <div className="bg-green-500 text-white px-8 py-6 rounded-full text-2xl font-bold shadow-2xl animate-bounce">
              🎉 Correct! +100 XP
            </div>
          </div>
        )}

        {/* Challenge Title */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {currentChallenge === 'drag-drop' && '🎯 Sequence the Algorithm'}
            {currentChallenge === 'mcq' && '❓ Multiple Choice Question'}
            {currentChallenge === 'fill-blank' && '✏️ Fill in the Blank'}
            {currentChallenge === 'matching' && '🔗 Match the Concepts'}
          </h2>
          <p className="text-gray-600">Master algorithms through interactive challenges</p>
        </div>

        {/* Challenge 1: Drag & Drop */}
        {currentChallenge === 'drag-drop' && (
          <Card className="mb-8 border-2 border-purple-200 shadow-lg">
            <CardContent className="p-8">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Drag & Drop Challenge</h3>
                <p className="text-gray-600">Arrange the algorithm steps in the correct order</p>
              </div>

              <div className="space-y-3">
                {steps.map((step) => (
                  <div
                    key={step.id}
                    draggable
                    onDragStart={() => handleDragStart(step)}
                    onDragOver={handleDragOver}
                    onDrop={() => handleDrop(step)}
                    className="bg-linear-to-r from-purple-100 to-purple-50 border-2 border-purple-300 rounded-lg p-4 cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow transform hover:scale-105"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="bg-linear-to-br from-[#9810FA] to-[#7F22FE] rounded-full w-10 h-10 flex items-center justify-center text-white font-bold">
                          {steps.indexOf(step) + 1}
                        </div>
                        <span className="text-gray-800 font-medium">{step.title}</span>
                      </div>
                      <span className="text-2xl">{step.emoji}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Challenge 2: MCQ */}
        {currentChallenge === 'mcq' && (
          <Card className="mb-8 border-2 border-blue-200 shadow-lg">
            <CardContent className="p-8">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">❓ {mcqQuestion.question}</h3>
                <button className="flex items-center gap-2 text-blue-600 hover:text-blue-700">
                  <Volume2 className="w-5 h-5" />
                  <span className="text-sm">Listen</span>
                </button>
              </div>

              <div className="space-y-3">
                {mcqQuestion.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => !mcqAnswered && handleMCQSelect(index)}
                    disabled={mcqAnswered}
                    className={`w-full p-4 text-left rounded-lg font-medium transition-all transform hover:scale-105 ${
                      mcqAnswered && index === mcqQuestion.correctAnswer
                        ? 'bg-green-100 border-2 border-green-500 text-green-900'
                        : mcqAnswered && index === mcqSelected && index !== mcqQuestion.correctAnswer
                        ? 'bg-red-100 border-2 border-red-500 text-red-900'
                        : mcqSelected === index
                        ? 'bg-purple-200 border-2 border-purple-500'
                        : 'bg-gray-100 border-2 border-gray-300 hover:bg-purple-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full border-2 flex items-center justify-center">
                        {String.fromCharCode(65 + index)}
                      </div>
                      {option}
                    </div>
                  </button>
                ))}
              </div>

              {mcqAnswered && mcqSelected === mcqQuestion.correctAnswer && (
                <div className="mt-6 bg-green-50 border-2 border-green-400 rounded-lg p-4 flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-green-900">Correct!</p>
                    <p className="text-sm text-green-700">Binary search is optimal for sorted data</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Challenge 3: Fill in the Blank */}
        {currentChallenge === 'fill-blank' && (
          <Card className="mb-8 border-2 border-green-200 shadow-lg">
            <CardContent className="p-8">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Complete the sentence:
                </h3>
                <p className="text-lg text-gray-700 mb-4">
                  Binary search has a time complexity of <span className="font-bold text-purple-600">_________</span>
                </p>
              </div>

              <div className="flex gap-3 mb-6">
                <input
                  type="text"
                  value={fillBlankAnswer}
                  onChange={(e) => setFillBlankAnswer(e.target.value)}
                  placeholder="Type your answer..."
                  disabled={fillBlankAnswered}
                  className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none disabled:bg-gray-100"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && !fillBlankAnswered) {
                      handleFillBlankSubmit();
                    }
                  }}
                />
                <Button
                  onClick={handleFillBlankSubmit}
                  disabled={fillBlankAnswered || !fillBlankAnswer}
                  className="bg-linear-to-r from-[#9810FA] to-[#7F22FE] text-white"
                >
                  Submit
                </Button>
              </div>

              {fillBlankAnswered && (
                <div className="bg-green-50 border-2 border-green-400 rounded-lg p-4 flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-green-900">Perfect!</p>
                    <p className="text-sm text-green-700">O(log n) is the logarithmic time complexity</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Challenge 4: Matching */}
        {currentChallenge === 'matching' && (
          <Card className="mb-8 border-2 border-orange-200 shadow-lg">
            <CardContent className="p-8">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Matching Challenge</h3>
                <p className="text-gray-600">Click on a concept, then click on its definition</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left Column - Concepts */}
                <div>
                  <p className="text-sm font-semibold text-gray-600 mb-3">Concepts</p>
                  <div className="space-y-3">
                    {matchingPairs.map((pair) => (
                      <button
                        key={pair.id}
                        onClick={() => !pair.matched && setSelectedLeft(selectedLeft === pair.id ? null : pair.id)}
                        className={`w-full p-4 text-left rounded-lg font-medium transition-all ${
                          pair.matched
                            ? 'bg-green-100 border-2 border-green-500 text-green-900 cursor-default'
                            : selectedLeft === pair.id
                            ? 'bg-purple-200 border-2 border-purple-500'
                            : 'bg-gray-100 border-2 border-gray-300 hover:bg-purple-50 cursor-pointer'
                        }`}
                      >
                        {pair.left}
                        {pair.matched && ' ✓'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Right Column - Definitions */}
                <div>
                  <p className="text-sm font-semibold text-gray-600 mb-3">Definitions</p>
                  <div className="space-y-3">
                    {matchingPairs.map((pair) => (
                      <button
                        key={`def-${pair.id}`}
                        onClick={() => selectedLeft !== null && handleMatch(pair.id)}
                        disabled={selectedLeft === null || pair.matched}
                        className={`w-full p-4 text-left rounded-lg font-medium transition-all ${
                          pair.matched
                            ? 'bg-green-100 border-2 border-green-500 text-green-900 cursor-default'
                            : selectedLeft !== null && !pair.matched
                            ? 'bg-blue-100 border-2 border-blue-500 hover:bg-blue-200 cursor-pointer'
                            : 'bg-gray-100 border-2 border-gray-300 cursor-not-allowed'
                        }`}
                      >
                        {pair.right}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {matchingPairs.every(p => p.matched) && (
                <div className="mt-6 bg-green-50 border-2 border-green-400 rounded-lg p-4 flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-green-900">Excellent!</p>
                    <p className="text-sm text-green-700">You&apos;ve matched all the concepts correctly</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Challenge Navigation */}
        <div className="flex items-center justify-between mb-8">
          <p className="text-sm text-gray-600">
            Challenge {['drag-drop', 'mcq', 'fill-blank', 'matching'].indexOf(currentChallenge) + 1} / 4
          </p>
          <div className="flex gap-2">
            {['drag-drop', 'mcq', 'fill-blank', 'matching'].map((challenge, idx) => (
              <div
                key={challenge}
                className={`w-3 h-3 rounded-full ${
                  challenge === currentChallenge ? 'bg-[#9810FA]' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
