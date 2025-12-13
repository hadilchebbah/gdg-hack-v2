# Algorithm Lessons - Visual Guide

## Lesson Grid (Main View)

```
┌─────────────────────────────────────────────────────────────────┐
│                     Algorithm Lessons                           │
│  Master 10 essential algorithms with interactive drag-and-drop  │
│                         ordering                                │
└─────────────────────────────────────────────────────────────────┘

Filter: [All] [Searching] [Sorting] [Graph Algorithms] [Dynamic Programming]

┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│ 1. Linear Search│  │ 2. Binary Search│  │ 3. Bubble Sort  │
│ Searching       │  │ Searching       │  │ Sorting         │
│ Beginner        │  │ Intermediate    │  │ Beginner        │
│                 │  │                 │  │                 │
│ [Start Lesson]  │  │ [Start Lesson]  │  │ [Start Lesson]  │
└─────────────────┘  └─────────────────┘  └─────────────────┘

┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│ 4. Quick Sort   │  │ 5. Merge Sort   │  │ 6. Fibonacci    │
│ Sorting         │  │ Sorting         │  │ Dynamic Prog.   │
│ Advanced        │  │ Intermediate    │  │ Intermediate    │
│                 │  │                 │  │                 │
│ [Start Lesson]  │  │ [Start Lesson]  │  │ [Start Lesson]  │
└─────────────────┘  └─────────────────┘  └─────────────────┘

┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│ 7. DFS          │  │ 8. BFS          │  │ 9. Dijkstra     │
│ Graph Algo.     │  │ Graph Algo.     │  │ Graph Algo.     │
│ Intermediate    │  │ Intermediate    │  │ Advanced        │
│                 │  │                 │  │                 │
│ [Start Lesson]  │  │ [Start Lesson]  │  │ [Start Lesson]  │
└─────────────────┘  └─────────────────┘  └─────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ 10. Knapsack Problem                                            │
│ Dynamic Programming    Advanced                                 │
│ [Start Lesson]                                                  │
└─────────────────────────────────────────────────────────────────┘

Progress: ████░░░░░░░░░░░░░░░░░░░░░░  5/10 lessons complete
Status: 5 lessons remaining
```

## Lesson Detail View (When Lesson Selected)

```
┌─────────────────────────────────────────────────────────────────┐
│ ← Back to Lessons                   Linear Search               │
│ Linear Search algorithm explanation                             │
├─────────────────────────────────────────────────────────────────┤
│ [Content] [Code] [Visualize]                                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ ┌──────────────────────────────┐  ┌──────────────────────────┐ │
│ │ CONTENT TAB                  │  │ VISUALIZATION ALWAYS     │ │
│ │                              │  │ VISIBLE ON RIGHT         │ │
│ │ Linear Search is the simplest│  │                          │ │
│ │ searching algorithm. It works │ │ [1] [3] [5] [7] [9]     │ │
│ │ by comparing the target...   │  │ Check each: 1? No        │ │
│ │                              │  │ 3? No, 5? No             │ │
│ │ ← Back to Lessons            │  │ 7? YES! Found at index 3 │ │
│ │                              │  │                          │ │
│ │ (Pseudo code view:)          │  └──────────────────────────┘ │
│ │                              │                               │
│ │ function linearSearch(...) { │                               │
│ │   for i = 0 to length - 1:   │                               │
│ │     if arr[i] == target:     │                               │
│ │       return i               │                               │
│ │     return -1                │                               │
│ │ }                            │                               │
│ │                              │                               │
│ │ (Visualize view:)            │                               │
│ │ Shows ASCII diagrams         │                               │
│ └──────────────────────────────┘                               │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│ ARRANGE THE STEPS                                               │
│ Drag and drop to arrange the algorithm steps in correct order   │
│                                                                 │
│ ┌────────────────────────────────────────────────────────────┐  │
│ │ 1 | 📍 Start from first element        [↕ draggable]     │ │
│ └────────────────────────────────────────────────────────────┘  │
│ ┌────────────────────────────────────────────────────────────┐  │
│ │ 2 | 🔍 Compare with target             [↕ draggable]     │ │
│ └────────────────────────────────────────────────────────────┘  │
│ ┌────────────────────────────────────────────────────────────┐  │
│ │ 3 | ➡️ Move to next element             [↕ draggable]     │ │
│ └────────────────────────────────────────────────────────────┘  │
│ ┌────────────────────────────────────────────────────────────┐  │
│ │ 4 | ✅ Return index if found           [↕ draggable]     │ │
│ └────────────────────────────────────────────────────────────┘  │
│                                                                 │
│                    [   SUBMIT ANSWER   ]                       │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## Result Screen (After Submission)

### Correct Answer
```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│                          🎉                                     │
│                                                                 │
│                      Correct!                                   │
│                                                                 │
│           You've arranged the steps in the                      │
│               correct order!                                    │
│                                                                 │
│  ┌────────────────┐  ┌──────────────────────┐                 │
│  │   Try Again    │  │  Next Lesson →       │                 │
│  └────────────────┘  └──────────────────────┘                 │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Incorrect Answer
```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│                          ❌                                     │
│                                                                 │
│                    Not Quite Right                              │
│                                                                 │
│           The steps aren't in the correct                       │
│               order yet. Try again!                             │
│                                                                 │
│          ┌──────────────────────────┐                          │
│          │      Try Again           │                          │
│          └──────────────────────────┘                          │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## Lesson Completion Flow

```
START LESSON
    ↓
┌───────────────────────────────────────┐
│ View Explanation / Code / Visualization│
└───────────────────────────────────────┘
    ↓
┌───────────────────────────────────────┐
│ DRAG & DROP: Arrange algorithm steps   │
│ (Main interactive challenge)            │
└───────────────────────────────────────┘
    ↓
    Submit Answer
    ↓
   /─────────────────\
  /  Order Correct?   \
  \___________________/
      /            \
    YES             NO
    ↓               ↓
[Correct!]    [Try Again]
    ↓               ↓
Next → ←────────────→ Retry
    ↓
More Lessons? 
  /            \
YES             NO
 ↓               ↓
Next         Back to
Lesson       Lesson
 ↓           List
 ↓           ↓
[Progress tracking updates]
```

## 10 Lessons Overview

| # | Name | Category | Difficulty | Steps | Flow |
|---|------|----------|-----------|-------|------|
| 1 | Linear Search | Searching | Beginner | 4 | Start → Arrange → Correct ✅ |
| 2 | Binary Search | Searching | Intermediate | 5 | Start → Arrange → Correct ✅ |
| 3 | Bubble Sort | Sorting | Beginner | 4 | Start → Arrange → Correct ✅ |
| 4 | Quick Sort | Sorting | Advanced | 4 | Start → Arrange → Correct ✅ |
| 5 | Merge Sort | Sorting | Intermediate | 4 | Start → Arrange → Correct ✅ |
| 6 | Fibonacci | Dynamic Prog. | Intermediate | 5 | Start → Arrange → Correct ✅ |
| 7 | DFS | Graph Algo. | Intermediate | 4 | Start → Arrange → Correct ✅ |
| 8 | BFS | Graph Algo. | Intermediate | 4 | Start → Arrange → Correct ✅ |
| 9 | Dijkstra | Graph Algo. | Advanced | 5 | Start → Arrange → Correct ✅ |
| 10 | Knapsack | Dynamic Prog. | Advanced | 5 | Start → Arrange → Correct ✅ |

## User Journey Example

```
User Action                    System Response
───────────────────────────────────────────────────────
1. Visit /learning/lessons     Shows 10 lesson cards with grid layout
                               All lessons available (not locked)
                               Progress: 0/10

2. Click "Linear Search"       Opens lesson detail view
                               Shows explanation, code, visualization
                               Displays 4 draggable steps

3. Reviews tabs                Reads content explanation
                               Checks pseudo code
                               Studies visualization

4. Drags steps                 User reorders steps as needed
   (already in correct order)  Visual feedback with hover effects
                               Numbers update as they move

5. Clicks "Submit Answer"      System validates order
                               ✅ Correct! (steps match correctOrder)
                               Shows success screen

6. Clicks "Next Lesson →"      Moves to Binary Search (lesson #2)
                               Same flow repeats

7. After 10 lessons complete   Progress shows 10/10
                               All lesson cards show ✅ checkmark
                               Completion message: "🏆 You completed all lessons!"
```

## Key Design Features

### Visual Hierarchy
- **Headers**: Large, bold, purple gradient
- **Cards**: Clear borders, shadows for depth
- **Buttons**: Purple gradient, clear action states
- **Progress**: Visual bar with fraction indicator
- **Feedback**: Color-coded (✅ Green, ❌ Red)

### Interactive Elements
- **Draggable Steps**: Cursor changes (grab → grabbing)
- **Hover Effects**: Scale transform, shadow increase
- **Buttons**: Disabled state for incomplete actions
- **Tabs**: Active state highlighted in gradient

### Responsive Design
- **Mobile**: Full-width, stacked layout
- **Tablet**: 2-column grid
- **Desktop**: 3-column grid, sidebar visualization

### Color Scheme
- **Primary**: #9810FA to #7F22FE (purple gradient)
- **Success**: Green-400, Green-600 (#00C950)
- **Error**: Red-400, Red-600
- **Neutral**: Gray-100 to Gray-900
- **Accent**: #FFDF20 (yellow, for tips)
