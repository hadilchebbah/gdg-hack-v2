'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, Play, Pause, SkipBack, SkipForward, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface Lesson {
  id: number;
  title: string;
  description: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  content: string;
  pseudoCode: string;
  visualization: string;
  challenges: Challenge[];
}

interface Challenge {
  id: number;
  type: 'trace' | 'predict' | 'code' | 'complexity';
  question: string;
  options?: string[];
  correctAnswer?: string | number;
}

const lessons: Lesson[] = [
  {
    id: 1,
    title: 'Linear Search',
    description: 'Search for an element by checking each item one by one',
    category: 'Searching',
    difficulty: 'Beginner',
    content: `Linear Search is the simplest searching algorithm. It works by comparing the target element with each element in the array until it finds a match or reaches the end.
    
How it works:
1. Start from the first element
2. Compare with the target value
3. If match found, return the index
4. If not, move to the next element
5. Repeat until found or end of array

Real-world example: Looking for a specific name in an unsorted list by checking each one`,
    pseudoCode: `function linearSearch(arr, target):
  for i = 0 to length(arr) - 1:
    if arr[i] == target:
      return i
  return -1`,
    visualization: `[1] [3] [5] [7] [9]
  ↓
  Target: 7
  Check 1? No
  Check 3? No
  Check 5? No
  Check 7? YES! Found at index 3`,
    challenges: [
      {
        id: 1,
        type: 'trace',
        question: 'Trace linear search for [2, 4, 6, 8] searching for 6. How many comparisons?',
        options: ['1', '2', '3', '4'],
        correctAnswer: 2
      },
      {
        id: 2,
        type: 'complexity',
        question: 'What is the time complexity of Linear Search?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
        correctAnswer: 2
      }
    ]
  },
  {
    id: 2,
    title: 'Binary Search',
    description: 'Efficiently search sorted data by dividing the search space in half',
    category: 'Searching',
    difficulty: 'Intermediate',
    content: `Binary Search is a much faster searching algorithm that works on SORTED arrays. It works by repeatedly dividing the search interval in half.

How it works:
1. Compare target with middle element
2. If equal, return the middle index
3. If target is smaller, search left half
4. If target is larger, search right half
5. Repeat until found or array is empty

Key requirement: Array MUST be sorted!

Real-world example: Finding a word in a dictionary (words are alphabetically sorted)`,
    pseudoCode: `function binarySearch(arr, target):
  left = 0, right = length(arr) - 1
  while left <= right:
    mid = (left + right) / 2
    if arr[mid] == target:
      return mid
    else if arr[mid] < target:
      left = mid + 1
    else:
      right = mid - 1
  return -1`,
    visualization: `[1] [3] [5] [7] [9] [11] [13]
         ↓ (mid)
  Target: 11
  Check 7? Too small, search right half
  
  [9] [11] [13]
       ↓ (mid)
  Check 11? FOUND!`,
    challenges: [
      {
        id: 1,
        type: 'trace',
        question: 'Using binary search on [1,3,5,7,9,11,13], finding 11. How many comparisons?',
        options: ['1', '2', '3', '4'],
        correctAnswer: 1
      },
      {
        id: 2,
        type: 'complexity',
        question: 'What is the time complexity of Binary Search?',
        options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
        correctAnswer: 1
      }
    ]
  },
  {
    id: 3,
    title: 'Bubble Sort',
    description: 'Sort array by repeatedly swapping adjacent elements',
    category: 'Sorting',
    difficulty: 'Beginner',
    content: `Bubble Sort is a simple sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.

How it works:
1. Compare first two elements
2. Swap if first > second
3. Move to next pair
4. Repeat steps 1-3 until end of array
5. After each pass, largest element "bubbles" to the end
6. Repeat for remaining unsorted portion

Why "Bubble"? Large elements bubble up to the end like bubbles in water!

Real-world example: Simple but slow way to sort playing cards`,
    pseudoCode: `function bubbleSort(arr):
  n = length(arr)
  for i = 0 to n - 1:
    for j = 0 to n - i - 2:
      if arr[j] > arr[j + 1]:
        swap(arr[j], arr[j + 1])
  return arr`,
    visualization: `Initial: [5] [2] [8] [1]

Pass 1:
[2] [5] [8] [1]  (swap 5,2)
[2] [5] [1] [8]  (swap 8,1)
            ↑ Largest element in place

Pass 2:
[2] [1] [5] [8]  (swap 5,1)
        ↑ Second largest in place

Pass 3:
[1] [2] [5] [8]  Sorted!`,
    challenges: [
      {
        id: 1,
        type: 'trace',
        question: 'How many swaps needed to bubble sort [3,1,2] to [1,2,3]?',
        options: ['2', '3', '4', '5'],
        correctAnswer: 1
      },
      {
        id: 2,
        type: 'complexity',
        question: 'What is the worst-case time complexity of Bubble Sort?',
        options: ['O(n)', 'O(log n)', 'O(n²)', 'O(n log n)'],
        correctAnswer: 2
      }
    ]
  },
  {
    id: 4,
    title: 'Quick Sort',
    description: 'Fast sorting using divide-and-conquer with pivot element',
    category: 'Sorting',
    difficulty: 'Advanced',
    content: `Quick Sort is a highly efficient sorting algorithm that uses the divide-and-conquer approach. It selects a pivot element and partitions the array around it.

How it works:
1. Select a pivot element
2. Partition: move smaller elements left, larger right
3. Recursively sort left partition
4. Recursively sort right partition
5. Combine (already sorted in place!)

Advantages:
- Very fast on average
- Space efficient (sorts in place)
- Used in many real systems

Why it's fast: Reduces problem size by 2 each time = O(n log n)`,
    pseudoCode: `function quickSort(arr, low, high):
  if low < high:
    pivotIndex = partition(arr, low, high)
    quickSort(arr, low, pivotIndex - 1)
    quickSort(arr, pivotIndex + 1, high)
  return arr

function partition(arr, low, high):
  pivot = arr[high]
  i = low - 1
  for j = low to high - 1:
    if arr[j] < pivot:
      i = i + 1
      swap(arr[i], arr[j])
  swap(arr[i + 1], arr[high])
  return i + 1`,
    visualization: `Initial: [5] [2] [8] [1] [9]
         
Pivot = 9
After partition: [5] [2] [8] [1] | [9]
                 ↑ smaller    ↑ larger

Continue recursively on left side...
[1] [2] [5] [8] [9]  Final sorted array`,
    challenges: [
      {
        id: 1,
        type: 'trace',
        question: 'In Quick Sort with pivot 5, which numbers go to the left of pivot?',
        options: ['All numbers', 'Numbers < 5', 'Numbers > 5', 'Only 1'],
        correctAnswer: 1
      },
      {
        id: 2,
        type: 'complexity',
        question: 'What is the average-case time complexity of Quick Sort?',
        options: ['O(n²)', 'O(n log n)', 'O(n)', 'O(log n)'],
        correctAnswer: 1
      }
    ]
  },
  {
    id: 5,
    title: 'Fibonacci Sequence',
    description: 'Generate sequence where each number is sum of previous two',
    category: 'Dynamic Programming',
    difficulty: 'Intermediate',
    content: `Fibonacci is a famous sequence where each number is the sum of the two previous numbers. It appears in nature (flower petals, spiral shells) and computing.

Sequence: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34...

Three approaches:
1. Recursive (slow) - recalculates same values many times
2. Dynamic Programming (fast) - stores computed values
3. Iterative (simple) - builds sequence step by step

Why DP is better:
- Recursive fib(5) calls fib(3) three times - waste!
- DP remembers fib(3) result and reuses it`,
    pseudoCode: `// Recursive (slow)
function fib(n):
  if n <= 1:
    return n
  return fib(n-1) + fib(n-2)

// Dynamic Programming (fast)
function fibDP(n):
  dp = array of size n+1
  dp[0] = 0, dp[1] = 1
  for i = 2 to n:
    dp[i] = dp[i-1] + dp[i-2]
  return dp[n]`,
    visualization: `Recursive Tree for fib(5):
        fib(5)
       /      \\
    fib(4)    fib(3)
    /   \\      /   \\
fib(3) fib(2) fib(2) fib(1)
  ↑                    ↑
Notice fib(3) calculated twice!

DP Approach:
dp[0]=0, dp[1]=1
dp[2]=1, dp[3]=2, dp[4]=3, dp[5]=5
Each calculated only once!`,
    challenges: [
      {
        id: 1,
        type: 'predict',
        question: 'What is the 7th Fibonacci number? (starting with 0,1)',
        options: ['8', '10', '13', '21'],
        correctAnswer: 2
      },
      {
        id: 2,
        type: 'complexity',
        question: 'Time complexity of recursive Fibonacci fib(n)?',
        options: ['O(n)', 'O(2^n)', 'O(log n)', 'O(n²)'],
        correctAnswer: 1
      }
    ]
  }
];

export default function AlgorithmLessons() {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentChallengeIndex, setCurrentChallengeIndex] = useState(0);
  const [answeredChallenges, setAnsweredChallenges] = useState<Record<number, number | string>>({});
  const [lessonProgress, setLessonProgress] = useState<Record<number, number>>({});

  const handleLessonSelect = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setIsPlaying(true);
    setCurrentChallengeIndex(0);
    setAnsweredChallenges({});
  };

  const handleAnswer = (challengeId: number, answer: number | string) => {
    setAnsweredChallenges({ ...answeredChallenges, [challengeId]: answer });
  };

  const handleNextChallenge = () => {
    if (selectedLesson && currentChallengeIndex < selectedLesson.challenges.length - 1) {
      setCurrentChallengeIndex(currentChallengeIndex + 1);
    } else {
      setLessonProgress({
        ...lessonProgress,
        [selectedLesson?.id || 0]: 100
      });
      setSelectedLesson(null);
      setIsPlaying(false);
    }
  };

  const currentLesson = selectedLesson;
  const currentChallenge = currentLesson?.challenges[currentChallengeIndex];

  if (selectedLesson && isPlaying) {
    return (
      <div className="min-h-screen bg-linear-to-br from-purple-50 to-blue-50">
        {/* Header */}
        <div className="bg-white border-b shadow-md sticky top-0 z-40">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() => {
                  setSelectedLesson(null);
                  setIsPlaying(false);
                }}
                className="flex items-center gap-2 text-gray-600 hover:text-[#9810FA] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
                <span className="text-sm font-medium">Back to Lessons</span>
              </button>
              <h1 className="text-2xl font-bold text-gray-900">{currentLesson.title}</h1>
              <div className="w-20"></div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-[#9810FA] to-[#7F22FE] h-2 rounded-full transition-all"
                style={{
                  width: `${((currentChallengeIndex + 1) / currentLesson.challenges.length) * 100}%`
                }}
              ></div>
            </div>
          </div>
        </div>

        {/* Content */}
        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
          {/* Lesson Content Tabs */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Left Column - Content */}
            <div className="lg:col-span-2">
              <div className="grid grid-cols-3 gap-2 mb-6">
                <button className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium">
                  Content
                </button>
                <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-300">
                  Code
                </button>
                <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-300">
                  Visualize
                </button>
              </div>

              <Card className="mb-6 border-2 border-purple-200">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">How it works</h3>
                  <div className="prose prose-sm max-w-none">
                    {currentLesson.content.split('\n\n').map((paragraph, idx) => (
                      <p key={idx} className="text-gray-700 mb-4 whitespace-pre-line">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Pseudo Code */}
              <Card className="border-2 border-blue-200 bg-gray-900 text-white">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <span>💻</span> Pseudo Code
                  </h3>
                  <pre className="text-sm overflow-x-auto font-mono bg-black/30 p-4 rounded">
                    {currentLesson.pseudoCode}
                  </pre>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Visualization */}
            <div>
              <Card className="border-2 border-green-200 sticky top-24">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Visual Example</h3>
                  <pre className="text-xs whitespace-pre-wrap font-mono bg-gray-100 p-3 rounded mb-4">
                    {currentLesson.visualization}
                  </pre>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="flex-1 bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-purple-700"
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      {isPlaying ? 'Pause' : 'Play'}
                    </button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Challenge Section */}
          {currentChallenge && (
            <Card className="border-2 border-orange-200 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">
                    Challenge {currentChallengeIndex + 1} / {currentLesson.challenges.length}
                  </h3>
                  <span className="text-sm text-gray-600">
                    {currentChallenge.type === 'trace' && '🔍 Trace Execution'}
                    {currentChallenge.type === 'predict' && '🎯 Predict Output'}
                    {currentChallenge.type === 'complexity' && '⚡ Complexity Analysis'}
                  </span>
                </div>

                <p className="text-lg text-gray-900 mb-6 font-medium">{currentChallenge.question}</p>

                {currentChallenge.options && (
                  <div className="space-y-3 mb-6">
                    {currentChallenge.options.map((option, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleAnswer(currentChallenge.id, idx)}
                        className={`w-full p-4 text-left rounded-lg font-medium transition-all transform hover:scale-105 ${
                          answeredChallenges[currentChallenge.id] === idx
                            ? idx === currentChallenge.correctAnswer
                              ? 'bg-green-100 border-2 border-green-500 text-green-900'
                              : 'bg-red-100 border-2 border-red-500 text-red-900'
                            : 'bg-gray-100 border-2 border-gray-300 hover:bg-purple-50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-6 h-6 rounded-full border-2 flex items-center justify-center text-sm font-bold">
                            {String.fromCharCode(65 + idx)}
                          </div>
                          {option}
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {answeredChallenges[currentChallenge.id] !== undefined && (
                  <div
                    className={`mb-6 border-2 rounded-lg p-4 flex items-start gap-3 ${
                      answeredChallenges[currentChallenge.id] === currentChallenge.correctAnswer
                        ? 'bg-green-50 border-green-400'
                        : 'bg-red-50 border-red-400'
                    }`}
                  >
                    {answeredChallenges[currentChallenge.id] === currentChallenge.correctAnswer ? (
                      <>
                        <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-green-900">Correct! 🎉</p>
                          <p className="text-sm text-green-700 mt-1">Great understanding! Continue to the next challenge.</p>
                        </div>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-red-900">Not quite right</p>
                          <p className="text-sm text-red-700 mt-1">The correct answer is option {String.fromCharCode(65 + (currentChallenge.correctAnswer as number))}. Try the next one!</p>
                        </div>
                      </>
                    )}
                  </div>
                )}

                <div className="flex gap-4">
                  <Button
                    onClick={handleNextChallenge}
                    disabled={answeredChallenges[currentChallenge.id] === undefined}
                    className="flex-1 bg-linear-to-r from-[#9810FA] to-[#7F22FE] text-white"
                  >
                    {currentChallengeIndex === currentLesson.challenges.length - 1
                      ? 'Finish Lesson'
                      : 'Next Challenge'}
                    <SkipForward className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 to-white">
      {/* Header */}
      <div className="bg-white border-b shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <Link href="/learning" className="flex items-center gap-2 text-gray-600 hover:text-[#9810FA] mb-4">
            <ChevronLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Back to Learning</span>
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Algorithm Lessons</h1>
          <p className="text-gray-600 mt-2">Master fundamental algorithms with interactive lessons</p>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {/* Filter Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {['All', 'Searching', 'Sorting', 'Dynamic Programming'].map((filter) => (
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
          {lessons.map((lesson) => (
            <Card
              key={lesson.id}
              className="border-2 border-purple-200 hover:shadow-lg transition-all cursor-pointer hover:border-purple-400 hover:scale-105"
              onClick={() => handleLessonSelect(lesson)}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold mb-2">
                      {lesson.category}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900">{lesson.title}</h3>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${
                    lesson.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                    lesson.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {lesson.difficulty}
                  </span>
                </div>

                <p className="text-gray-600 text-sm mb-4">{lesson.description}</p>

                <div className="mb-4">
                  <div className="text-sm text-gray-600 mb-2">Progress</div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-[#9810FA] to-[#7F22FE] h-2 rounded-full"
                      style={{ width: `${lessonProgress[lesson.id] || 0}%` }}
                    ></div>
                  </div>
                </div>

                <Button className="w-full bg-linear-to-r from-[#9810FA] to-[#7F22FE] text-white gap-2">
                  <Play className="w-4 h-4" />
                  Start Lesson
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Coming Soon */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">More Algorithms Coming Soon!</h3>
          <div className="grid md:grid-cols-4 gap-4 mt-8">
            {['Merge Sort', 'Dijkstra', 'DFS/BFS', 'Dynamic Programming'].map((algo) => (
              <Card key={algo} className="bg-gray-50 border-2 border-dashed border-gray-300">
                <CardContent className="p-6 text-center">
                  <p className="font-semibold text-gray-700">{algo}</p>
                  <p className="text-xs text-gray-500 mt-2">Coming Soon</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
