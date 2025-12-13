'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ChevronLeft, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface Step {
  id: number;
  text: string;
  emoji: string;
}

interface LessonData {
  id: number;
  title: string;
  description: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  content: string;
  pseudoCode: string;
  visualization: string;
  steps: Step[];
  correctOrder: number[];
}

const allLessons: LessonData[] = [
  {
    id: 1,
    title: 'Linear Search',
    description: 'Search for an element by checking each item one by one',
    category: 'Searching',
    difficulty: 'Beginner',
    content: 'Linear Search checks each element sequentially until finding the target.',
    pseudoCode: `for i = 0 to length(arr) - 1:
  if arr[i] == target:
    return i
return -1`,
    visualization: '[1] [3] [5] [7] [9]\nCheck each: 1? No, 3? No, 5? No, 7? YES!',
    steps: [
      { id: 1, text: 'Start from first element', emoji: '📍' },
      { id: 2, text: 'Compare with target', emoji: '🔍' },
      { id: 3, text: 'Move to next element', emoji: '➡️' },
      { id: 4, text: 'Return index if found', emoji: '✅' },
    ],
    correctOrder: [1, 2, 3, 4],
  },
  {
    id: 2,
    title: 'Binary Search',
    description: 'Efficiently search sorted data by dividing the search space in half',
    category: 'Searching',
    difficulty: 'Intermediate',
    content: 'Binary Search works on sorted arrays by repeatedly dividing the search space.',
    pseudoCode: `left = 0, right = length(arr) - 1
while left <= right:
  mid = (left + right) / 2
  if arr[mid] == target:
    return mid`,
    visualization: '[1] [3] [5] [7] [9] [11] [13]\nCheck middle, eliminate half, repeat',
    steps: [
      { id: 1, text: 'Set left and right pointers', emoji: '◀️▶️' },
      { id: 2, text: 'Find middle element', emoji: '🎯' },
      { id: 3, text: 'Compare with target', emoji: '⚖️' },
      { id: 4, text: 'Eliminate half of search space', emoji: '❌' },
      { id: 5, text: 'Return index if found', emoji: '✅' },
    ],
    correctOrder: [1, 2, 3, 4, 5],
  },
  {
    id: 3,
    title: 'Bubble Sort',
    description: 'Sort array by repeatedly swapping adjacent elements',
    category: 'Sorting',
    difficulty: 'Beginner',
    content: 'Bubble Sort repeatedly steps through the list and swaps adjacent elements if they are in wrong order.',
    pseudoCode: `for i = 0 to n - 1:
  for j = 0 to n - i - 2:
    if arr[j] > arr[j + 1]:
      swap(arr[j], arr[j + 1])`,
    visualization: '[5] [2] [8] [1]\n[2] [5] [1] [8] (after first pass)',
    steps: [
      { id: 1, text: 'Compare adjacent elements', emoji: '🔄' },
      { id: 2, text: 'Swap if in wrong order', emoji: '🔀' },
      { id: 3, text: 'Move to next pair', emoji: '➡️' },
      { id: 4, text: 'Repeat until sorted', emoji: '🔁' },
    ],
    correctOrder: [1, 2, 3, 4],
  },
  {
    id: 4,
    title: 'Quick Sort',
    description: 'Fast sorting using divide-and-conquer with pivot element',
    category: 'Sorting',
    difficulty: 'Advanced',
    content: 'Quick Sort selects a pivot and partitions array around it, then recursively sorts.',
    pseudoCode: `function quickSort(arr, low, high):
  if low < high:
    pivotIndex = partition(arr, low, high)
    quickSort(arr, low, pivotIndex - 1)
    quickSort(arr, pivotIndex + 1, high)`,
    visualization: '[5] [2] [8] [1] [9]\nPivot 8: [5,2,1] [8] [9]',
    steps: [
      { id: 1, text: 'Select pivot element', emoji: '🎯' },
      { id: 2, text: 'Partition array', emoji: '📊' },
      { id: 3, text: 'Recursively sort left', emoji: '⬅️' },
      { id: 4, text: 'Recursively sort right', emoji: '➡️' },
    ],
    correctOrder: [1, 2, 3, 4],
  },
  {
    id: 5,
    title: 'Merge Sort',
    description: 'Divide array in half, sort each half, then merge them',
    category: 'Sorting',
    difficulty: 'Intermediate',
    content: 'Merge Sort uses divide-and-conquer to efficiently sort by splitting and merging.',
    pseudoCode: `function mergeSort(arr):
  if length(arr) <= 1:
    return arr
  mid = length(arr) / 2
  left = mergeSort(arr[0:mid])
  right = mergeSort(arr[mid:])
  return merge(left, right)`,
    visualization: '[5] [2] [8] [1]\n[2] [5] [1] [8] → [1] [2] [5] [8]',
    steps: [
      { id: 1, text: 'Divide array into halves', emoji: '✂️' },
      { id: 2, text: 'Recursively sort left half', emoji: '⬅️' },
      { id: 3, text: 'Recursively sort right half', emoji: '➡️' },
      { id: 4, text: 'Merge sorted halves', emoji: '🔗' },
    ],
    correctOrder: [1, 2, 3, 4],
  },
  {
    id: 6,
    title: 'Fibonacci Sequence',
    description: 'Generate sequence where each number is sum of previous two',
    category: 'Dynamic Programming',
    difficulty: 'Intermediate',
    content: 'Fibonacci uses memoization to avoid recalculating the same values.',
    pseudoCode: `function fib(n, memo={}):
  if n in memo:
    return memo[n]
  if n <= 1:
    return n
  memo[n] = fib(n-1, memo) + fib(n-2, memo)
  return memo[n]`,
    visualization: 'fib(5) = 5\nfib(6) = 8\nfib(7) = 13\nSequence: 0,1,1,2,3,5,8,13...',
    steps: [
      { id: 1, text: 'Check if value cached', emoji: '💾' },
      { id: 2, text: 'Handle base case (n<=1)', emoji: '🏁' },
      { id: 3, text: 'Calculate fib(n-1)', emoji: '➖' },
      { id: 4, text: 'Calculate fib(n-2)', emoji: '➖' },
      { id: 5, text: 'Cache and return sum', emoji: '✅' },
    ],
    correctOrder: [1, 2, 3, 4, 5],
  },
  {
    id: 7,
    title: 'Depth-First Search (DFS)',
    description: 'Explore graph by going deep before going wide',
    category: 'Graph Algorithms',
    difficulty: 'Intermediate',
    content: 'DFS uses a stack to explore vertices as far as possible before backtracking.',
    pseudoCode: `function dfs(vertex, visited=set()):
  visited.add(vertex)
  for neighbor in graph[vertex]:
    if neighbor not in visited:
      dfs(neighbor, visited)
  return visited`,
    visualization: 'Start at A → B → D → E → Backtrack to C',
    steps: [
      { id: 1, text: 'Mark vertex as visited', emoji: '✔️' },
      { id: 2, text: 'Explore first unvisited neighbor', emoji: '🔍' },
      { id: 3, text: 'Recursively explore neighbors', emoji: '🔄' },
      { id: 4, text: 'Backtrack when no unvisited neighbors', emoji: '↩️' },
    ],
    correctOrder: [1, 2, 3, 4],
  },
  {
    id: 8,
    title: 'Breadth-First Search (BFS)',
    description: 'Explore graph by visiting neighbors level by level',
    category: 'Graph Algorithms',
    difficulty: 'Intermediate',
    content: 'BFS uses a queue to explore vertices level by level before going deeper.',
    pseudoCode: `function bfs(start, graph):
  queue = [start]
  visited = {start}
  while queue is not empty:
    vertex = queue.dequeue()
    for neighbor in graph[vertex]:
      if neighbor not in visited:
        queue.enqueue(neighbor)
        visited.add(neighbor)`,
    visualization: 'Level 0: A\nLevel 1: B, C\nLevel 2: D, E, F',
    steps: [
      { id: 1, text: 'Enqueue starting vertex', emoji: '⬅️' },
      { id: 2, text: 'Dequeue vertex from queue', emoji: '➡️' },
      { id: 3, text: 'Enqueue unvisited neighbors', emoji: '👥' },
      { id: 4, text: 'Repeat until queue empty', emoji: '🔁' },
    ],
    correctOrder: [1, 2, 3, 4],
  },
  {
    id: 9,
    title: 'Dijkstra Algorithm',
    description: 'Find shortest path in weighted graph',
    category: 'Graph Algorithms',
    difficulty: 'Advanced',
    content: 'Dijkstra finds the shortest path using greedy approach and priority queue.',
    pseudoCode: `function dijkstra(start, graph):
  distances = {v: infinity for v in graph}
  distances[start] = 0
  while unvisited vertices:
    current = vertex with min distance
    for neighbor in graph[current]:
      new_distance = distances[current] + weight
      if new_distance < distances[neighbor]:
        distances[neighbor] = new_distance`,
    visualization: 'Start: A(0) → B(5), C(2) → D(8), E(7)',
    steps: [
      { id: 1, text: 'Initialize distances to infinity', emoji: '∞' },
      { id: 2, text: 'Set start distance to 0', emoji: '0️⃣' },
      { id: 3, text: 'Select unvisited vertex with min distance', emoji: '⭐' },
      { id: 4, text: 'Update neighbor distances', emoji: '📈' },
      { id: 5, text: 'Repeat until all visited', emoji: '🔁' },
    ],
    correctOrder: [1, 2, 3, 4, 5],
  },
  {
    id: 10,
    title: 'Dynamic Programming: Knapsack',
    description: 'Maximize value within weight constraint',
    category: 'Dynamic Programming',
    difficulty: 'Advanced',
    content: 'Knapsack Problem solves the optimization of selecting items with max value.',
    pseudoCode: `function knapsack(weights, values, capacity):
  dp = array of size capacity + 1
  for item in items:
    for w from capacity down to weight[item]:
      dp[w] = max(dp[w], dp[w-weight] + value)
  return dp[capacity]`,
    visualization: 'Items: (w:2,v:3), (w:3,v:4), (w:4,v:5)\nCapacity: 5 → Max value: 7',
    steps: [
      { id: 1, text: 'Create DP array', emoji: '📊' },
      { id: 2, text: 'Iterate through items', emoji: '📦' },
      { id: 3, text: 'For each weight capacity', emoji: '⚖️' },
      { id: 4, text: 'Calculate max value', emoji: '💰' },
      { id: 5, text: 'Return optimal value', emoji: '✅' },
    ],
    correctOrder: [1, 2, 3, 4, 5],
  },
];

export default function LessonsPage() {
  const initialized = useRef(false);
  const [lessonList, setLessonList] = useState(true);
  const [selectedLesson, setSelectedLesson] = useState<LessonData | null>(null);
  const [currentSteps, setCurrentSteps] = useState<Step[]>([]);
  const [draggedStep, setDraggedStep] = useState<Step | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);
  const [currentTabIndex, setCurrentTabIndex] = useState(0);

  // Load completed lessons from localStorage on mount
  useEffect(() => {
    if (!initialized.current) {
      const saved = localStorage.getItem('completedLessons');
      if (saved) {
        try {
          setCompletedLessons(JSON.parse(saved));
        } catch {
          // Silently handle JSON parse errors
        }
      }
      initialized.current = true;
    }
  }, []);

  // Save completed lessons to localStorage whenever they change
  useEffect(() => {
    if (initialized.current) {
      localStorage.setItem('completedLessons', JSON.stringify(completedLessons));
    }
  }, [completedLessons]);

  const handleStartLesson = (lesson: LessonData) => {
    setSelectedLesson(lesson);
    setLessonList(false);
    setCurrentSteps(JSON.parse(JSON.stringify(lesson.steps)));
    setShowResult(false);
    setCurrentTabIndex(0);
  };

  const handleDragStart = (step: Step) => {
    setDraggedStep(step);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (targetStep: Step) => {
    if (!draggedStep || draggedStep.id === targetStep.id) return;

    const draggedIdx = currentSteps.findIndex(s => s.id === draggedStep.id);
    const targetIdx = currentSteps.findIndex(s => s.id === targetStep.id);

    const newSteps = [...currentSteps];
    [newSteps[draggedIdx], newSteps[targetIdx]] = [newSteps[targetIdx], newSteps[draggedIdx]];

    setCurrentSteps(newSteps);
    setDraggedStep(null);
  };

  const handleSubmit = () => {
    const currentOrder = currentSteps.map(s => s.id);
    const correct = JSON.stringify(currentOrder) === JSON.stringify(selectedLesson!.correctOrder);
    setIsCorrect(correct);
    setShowResult(true);

    if (correct) {
      setCompletedLessons([...completedLessons, selectedLesson!.id]);
    }
  };

  const handleNextLesson = () => {
    if (!selectedLesson) return;
    const currentIdx = allLessons.findIndex(l => l.id === selectedLesson.id);
    if (currentIdx < allLessons.length - 1) {
      handleStartLesson(allLessons[currentIdx + 1]);
    } else {
      setLessonList(true);
      setSelectedLesson(null);
    }
  };

  const handleReset = () => {
    if (selectedLesson) {
      setCurrentSteps(JSON.parse(JSON.stringify(selectedLesson.steps)));
      setShowResult(false);
    }
  };

  if (!lessonList && selectedLesson) {
    return (
      <div className="min-h-screen bg-linear-to-br from-purple-50 to-blue-50">
        {/* Header */}
        <div className="bg-white border-b shadow-md sticky top-0 z-40">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
            <button
              onClick={() => {
                setLessonList(true);
                setSelectedLesson(null);
              }}
              className="flex items-center gap-2 text-gray-600 hover:text-[#9810FA] mb-4"
            >
              <ChevronLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Back to Lessons</span>
            </button>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{selectedLesson.title}</h1>
            <p className="text-gray-600">{selectedLesson.description}</p>
          </div>
        </div>

        {/* Main Content */}
        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
          {/* Info Tabs */}
          <div className="grid grid-cols-3 gap-2 mb-8">
            {['Content', 'Code', 'Visualize'].map((tabName, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentTabIndex(idx)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  currentTabIndex === idx
                    ? 'bg-linear-to-r from-[#9810FA] to-[#7F22FE] text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {tabName}
              </button>
            ))}
          </div>

          {/* Info Section */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Left */}
            <div>
              {currentTabIndex === 0 && (
                <Card className="border-2 border-purple-200 mb-6">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-3">Explanation</h3>
                    <p className="text-gray-700 mb-4">{selectedLesson.content}</p>
                  </CardContent>
                </Card>
              )}

              {currentTabIndex === 1 && (
                <Card className="border-2 border-blue-200">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-3">Pseudo Code</h3>
                    <pre className="bg-gray-900 text-white p-4 rounded font-mono text-sm overflow-x-auto">
                      {selectedLesson.pseudoCode}
                    </pre>
                  </CardContent>
                </Card>
              )}

              {currentTabIndex === 2 && (
                <Card className="border-2 border-green-200">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-3">Visualization</h3>
                    <pre className="bg-gray-100 p-4 rounded text-sm whitespace-pre-wrap">
                      {selectedLesson.visualization}
                    </pre>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Right - Always Show Visualization */}
            <Card className="border-2 border-green-200 h-fit">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3">Visual Example</h3>
                <pre className="bg-gray-100 p-4 rounded text-sm whitespace-pre-wrap">
                  {selectedLesson.visualization}
                </pre>
              </CardContent>
            </Card>
          </div>

          {/* Drag & Drop Challenge */}
          {!showResult && (
            <Card className="border-4 border-orange-300 shadow-lg">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Arrange the Steps</h2>
                <p className="text-gray-600 mb-6">Drag and drop to arrange the algorithm steps in correct order</p>

                <div className="space-y-3 mb-6">
                  {currentSteps.map((step) => (
                    <div
                      key={step.id}
                      draggable
                      onDragStart={() => handleDragStart(step)}
                      onDragOver={handleDragOver}
                      onDrop={() => handleDrop(step)}
                      className="bg-linear-to-r from-purple-100 to-purple-50 border-2 border-purple-300 rounded-lg p-4 cursor-grab active:cursor-grabbing hover:shadow-md transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <div className="bg-linear-to-br from-[#9810FA] to-[#7F22FE] rounded-full w-10 h-10 flex items-center justify-center text-white font-bold">
                          {currentSteps.indexOf(step) + 1}
                        </div>
                        <span className="text-gray-800 font-medium flex-1">{step.text}</span>
                        <span className="text-2xl">{step.emoji}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <Button
                  onClick={handleSubmit}
                  className="w-full bg-linear-to-r from-[#9810FA] to-[#7F22FE] text-white font-bold py-3"
                >
                  Submit Answer
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Results Screen */}
          {showResult && (
            <Card className={`border-4 shadow-lg ${isCorrect ? 'border-green-400 bg-green-50' : 'border-red-400 bg-red-50'}`}>
              <CardContent className="p-8 text-center">
                {isCorrect ? (
                  <>
                    <div className="text-6xl mb-4">🎉</div>
                    <h2 className="text-3xl font-bold text-green-900 mb-2">Correct!</h2>
                    <p className="text-green-700 mb-6">You&apos;ve arranged the steps in the correct order!</p>
                    <div className="flex gap-4 justify-center flex-col sm:flex-row">
                      <Button
                        onClick={handleReset}
                        className="bg-gray-500 text-white hover:bg-gray-600 font-bold py-2"
                      >
                        Try Again
                      </Button>
                      <Button
                        onClick={handleNextLesson}
                        className="bg-linear-to-r from-[#9810FA] to-[#7F22FE] text-white font-bold py-2"
                      >
                        {allLessons.findIndex(l => l.id === selectedLesson.id) < allLessons.length - 1
                          ? 'Next Lesson →'
                          : 'Back to Lessons'}
                      </Button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="text-6xl mb-4">❌</div>
                    <h2 className="text-3xl font-bold text-red-900 mb-2">Not Quite Right</h2>
                    <p className="text-red-700 mb-6">The steps aren&apos;t in the correct order yet. Try again!</p>
                    <Button
                      onClick={handleReset}
                      className="bg-red-600 text-white hover:bg-red-700 font-bold py-2 w-full sm:w-auto"
                    >
                      Try Again
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>
          )}
        </main>
      </div>
    );
  }

  // Lesson List View
  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 to-white">
      {/* Header */}
      <div className="bg-white border-b shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <Link href="/learning" className="flex items-center gap-2 text-gray-600 hover:text-[#9810FA] mb-4">
            <ChevronLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Back to Learning</span>
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Algorithm Lessons</h1>
          <p className="text-gray-600">Master 10 essential algorithms with interactive drag-and-drop ordering</p>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {/* Filter Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {['All', 'Searching', 'Sorting', 'Graph Algorithms', 'Dynamic Programming'].map((filter) => (
            <button
              key={filter}
              className="px-4 py-2 rounded-full font-medium whitespace-nowrap transition-colors bg-gray-100 text-gray-700 hover:bg-purple-100 hover:text-purple-700"
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Lessons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allLessons.map((lesson) => {
            const isCompleted = completedLessons.includes(lesson.id);
            return (
              <Card
                key={lesson.id}
                className={`border-2 cursor-pointer transition-all hover:shadow-lg hover:scale-105 ${
                  isCompleted
                    ? 'border-green-400 bg-green-50'
                    : 'border-purple-200 hover:border-purple-400'
                }`}
                onClick={() => handleStartLesson(lesson)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold mb-2">
                        {lesson.category}
                      </span>
                      <h3 className="text-xl font-bold text-gray-900">{lesson.title}</h3>
                    </div>
                    {isCompleted && (
                      <CheckCircle className="w-6 h-6 text-green-600 shrink-0" />
                    )}
                  </div>

                  <p className="text-gray-600 text-sm mb-4">{lesson.description}</p>

                  <div className="flex items-center justify-between">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${
                      lesson.difficulty === 'Beginner'
                        ? 'bg-green-100 text-green-700'
                        : lesson.difficulty === 'Intermediate'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {lesson.difficulty}
                    </span>
                    <span className="text-sm text-gray-600">{lesson.steps.length} steps</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Progress Section */}
        <Card className="mt-12 border-2 border-purple-200 bg-purple-50">
          <CardContent className="p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Your Progress</h3>
            <div className="flex items-center gap-4">
              <div className="flex-1 bg-gray-200 rounded-full h-4">
                <div
                  className="bg-linear-to-r from-[#9810FA] to-[#7F22FE] h-4 rounded-full transition-all"
                  style={{ width: `${(completedLessons.length / allLessons.length) * 100}%` }}
                ></div>
              </div>
              <span className="font-bold text-gray-900">{completedLessons.length}/{allLessons.length}</span>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              {completedLessons.length === 0
                ? 'Start your first lesson!'
                : completedLessons.length === allLessons.length
                ? '🏆 You completed all lessons!'
                : `${allLessons.length - completedLessons.length} lessons remaining`}
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
