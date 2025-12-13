'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface Step {
  id: number;
  title: string;
  emoji: string;
  order: number;
}

export default function LessonDetail({ params }: { params: { lessonId: string } }) {
  const [steps, setSteps] = useState<Step[]>([
    { id: 1, title: 'Make the dough', emoji: '🥯', order: 1 },
    { id: 2, title: 'Prepare the chachouka', emoji: '🍅', order: 2 },
    { id: 3, title: 'Add filling to center', emoji: '🥄', order: 3 },
    { id: 4, title: 'Fold and seal the edges', emoji: '😋', order: 4 },
    { id: 5, title: 'Fry on griddle until golden', emoji: '🔍', order: 5 },
    { id: 6, title: 'Serve and eat', emoji: '🍽️', order: 6 },
  ]);

  const [draggedStep, setDraggedStep] = useState<Step | null>(null);
  const [completed, setCompleted] = useState(false);
  const [correctOrder, setCorrectOrder] = useState([1, 2, 3, 4, 5, 6]);

  const handleDragStart = (step: Step) => {
    setDraggedStep(step);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (targetStep: Step) => {
    if (!draggedStep) return;

    const draggedIndex = steps.findIndex(s => s.id === draggedStep.id);
    const targetIndex = steps.findIndex(s => s.id === targetStep.id);

    const newSteps = [...steps];
    [newSteps[draggedIndex], newSteps[targetIndex]] = [newSteps[targetIndex], newSteps[draggedIndex]];

    setSteps(newSteps);
    setDraggedStep(null);

    // Check if the order is correct
    const currentOrder = newSteps.map(s => s.id);
    if (JSON.stringify(currentOrder) === JSON.stringify(correctOrder)) {
      setCompleted(true);
    } else {
      setCompleted(false);
    }
  };

  const isCorrectOrder = JSON.stringify(steps.map(s => s.id)) === JSON.stringify(correctOrder);

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 to-white">
      {/* Header */}
      <div className="bg-white border-b shadow-sm sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link
            href="/learning"
            className="flex items-center gap-2 text-gray-600 hover:text-[#9810FA] transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Back to Learning Path</span>
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Lesson Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-linear-to-br from-[#9810FA] to-[#7F22FE] rounded-lg p-3">
              <span className="text-2xl">🎯</span>
            </div>
            <div>
              <p className="text-sm text-gray-600">Level 0</p>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Intro to Algorithms
              </h1>
            </div>
          </div>

          {/* Star Rating */}
          <div className="flex gap-2">
            {[0, 1, 2].map((star) => (
              <span key={star} className="text-2xl">
                ☆
              </span>
            ))}
          </div>

          {/* Progress Bar */}
          <div className="mt-4 w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-[#9810FA] to-[#7F22FE] h-3 rounded-full transition-all duration-500"
              style={{ width: isCorrectOrder ? '100%' : '0%' }}
            ></div>
          </div>
        </div>

        {/* Challenge Card */}
        <Card className="mb-8 border-2 border-purple-200 shadow-lg">
          <CardContent className="p-8">
            {/* Challenge Title */}
            <div className="flex items-start gap-4 mb-6">
              <div className="bg-linear-to-br from-[#9810FA] to-[#7F22FE] rounded-lg p-3 flex-shrink-0">
                <span className="text-2xl">🍳</span>
              </div>
              <div className="flex-grow">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Recipe: How to Make Mhajeb
                </h2>
                <p className="text-gray-600">
                  Drag and drop to arrange the steps in the correct order
                </p>
              </div>
            </div>

            {/* Instructions Box */}
            <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-4 mb-6">
              <div className="flex items-start gap-3">
                <span className="text-lg flex-shrink-0">✓</span>
                <div>
                  <p className="font-semibold text-gray-900">Instructions:</p>
                  <p className="text-gray-700 text-sm">
                    Click and hold on a step, then drag it to reorder. Arrange the recipe steps in the correct sequence!
                  </p>
                </div>
              </div>
            </div>

            {/* Draggable Steps */}
            <div className="space-y-3 mb-6">
              {steps.map((step) => (
                <div
                  key={step.id}
                  draggable
                  onDragStart={() => handleDragStart(step)}
                  onDragOver={handleDragOver}
                  onDrop={() => handleDrop(step)}
                  className="bg-linear-to-r from-purple-100 to-purple-50 border-2 border-purple-300 rounded-lg p-4 cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-linear-to-br from-[#9810FA] to-[#7F22FE] rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs text-white font-bold">
                          {steps.findIndex(s => s.id === step.id) + 1}
                        </span>
                      </div>
                      <span className="text-gray-800 font-medium">{step.title}</span>
                    </div>
                    <span className="text-2xl">{step.emoji}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Success Message */}
            {isCorrectOrder && (
              <div className="bg-green-50 border-2 border-green-400 rounded-lg p-4 mb-6">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-green-900">Perfect! You&apos;ve arranged the steps correctly! 🎉</p>
                    <p className="text-green-700 text-sm">The recipe is now in the right order</p>
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button
                onClick={() => setSteps([
                  { id: 1, title: 'Make the dough', emoji: '🥯', order: 1 },
                  { id: 2, title: 'Prepare the chachouka', emoji: '🍅', order: 2 },
                  { id: 3, title: 'Add filling to center', emoji: '🥄', order: 3 },
                  { id: 4, title: 'Fold and seal the edges', emoji: '😋', order: 4 },
                  { id: 5, title: 'Fry on griddle until golden', emoji: '🔍', order: 5 },
                  { id: 6, title: 'Serve and eat', emoji: '🍽️', order: 6 },
                ])}
                variant="outline"
                className="flex-1"
              >
                Reset
              </Button>
              {isCorrectOrder && (
                <Button className="flex-1 bg-linear-to-r from-[#9810FA] to-[#7F22FE] text-white">
                  Continue to Next Lesson
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Additional Tips */}
        <Card className="bg-blue-50 border-2 border-blue-200">
          <CardContent className="p-6">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-blue-600" />
              Learning Tips
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>• Think about the logical order of steps in a recipe</li>
              <li>• Some steps must be done before others</li>
              <li>• Preparation usually comes before cooking</li>
              <li>• Serving is always the last step</li>
            </ul>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
