import { Trophy, Lock, Sparkles } from "lucide-react";
import { Button } from "./ui/button";

interface LearningDashboardProps {
  onStartLevel: (levelIndex: number) => void;
}

export function LearningDashboard({ onStartLevel }: LearningDashboardProps) {
  const levels = [
    {
      id: 0,
      title: "Intro to Algorithms",
      description: "Discover what algorithms are and why they matter",
      icon: "🎯",
      locked: false,
      stars: 0,
      totalStars: 3
    },
    {
      id: 1,
      title: "Variables & Types",
      description: "Learn about storing and managing data",
      icon: "📦",
      locked: true,
      stars: 0,
      totalStars: 3
    },
    {
      id: 2,
      title: "Conditions (if/else)",
      description: "Make decisions in your code",
      icon: "🔀",
      locked: true,
      stars: 0,
      totalStars: 3
    },
    {
      id: 3,
      title: "Loops (for & while)",
      description: "Repeat actions efficiently",
      icon: "🔁",
      locked: true,
      stars: 0,
      totalStars: 3
    },
    {
      id: 4,
      title: "Arrays (Tables)",
      description: "Store collections of data",
      icon: "📊",
      locked: true,
      stars: 0,
      totalStars: 3
    },
    {
      id: 5,
      title: "Structs / Structures",
      description: "Group related data together",
      icon: "🏗️",
      locked: true,
      stars: 0,
      totalStars: 3
    },
    {
      id: 6,
      title: "Stacks & Queues",
      description: "Master special data structures",
      icon: "📚",
      locked: true,
      stars: 0,
      totalStars: 3
    }
  ];

  const completedLevels = 0;
  const totalLevels = 7;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F3F4FF] to-[#FDF2F8]">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-[#9810FA] to-[#7F22FE] rounded-xl p-2">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-base text-[#1E2939]">Structura</h2>
                <p className="text-xs text-[#6E11B0]">Algorithm Adventure</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="flex items-center gap-8">
              <a href="#home" className="text-[#364153] hover:text-[#9810FA] transition-colors">Home</a>
              <a href="#about" className="text-[#364153] hover:text-[#9810FA] transition-colors">About</a>
              <a href="#faq" className="text-[#364153] hover:text-[#9810FA] transition-colors">FAQ</a>
              <a href="#contact" className="text-[#364153] hover:text-[#9810FA] transition-colors">Contact Us</a>
              <Button className="bg-gradient-to-r from-[#9810FA] to-[#7F22FE] hover:opacity-90">
                Start Learning
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl text-[#101828] mb-2">Learning Dashboard</h1>
          <p className="text-[#4A5565]">Continue your algorithm adventure</p>
        </div>

        {/* Current Status Card */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-12">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="bg-gradient-to-br from-gray-400 to-gray-600 rounded-2xl p-5 shadow-lg">
                <Trophy className="w-9 h-9 text-white" />
              </div>
              <div>
                <p className="text-sm text-[#4A5565] mb-1">Current Title</p>
                <h2 className="text-2xl text-[#101828] mb-2">Beginner</h2>
                <div className="flex items-center gap-2">
                  <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-gray-400 to-gray-600" style={{ width: '0%' }} />
                  </div>
                  <span className="text-sm text-[#4A5565]">Level 0</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-[#4A5565] mb-1">Total Stars</p>
              <div className="flex items-center gap-2">
                <span className="text-4xl">⭐</span>
                <span className="text-3xl text-[#101828]">0</span>
              </div>
            </div>
          </div>
        </div>

        {/* Learning Path */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl text-[#101828]">Your Learning Path</h2>
          <p className="text-[#4A5565]">{completedLevels} / {totalLevels} Completed</p>
        </div>

        {/* Level Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {levels.map((level) => (
            <div 
              key={level.id}
              className={`relative bg-white rounded-2xl p-6 shadow-lg border-2 transition-all ${
                level.locked 
                  ? 'border-gray-200 opacity-75' 
                  : 'border-purple-200 hover:shadow-xl'
              }`}
            >
              {/* Level Badge */}
              <div className="absolute -top-3 -left-3 bg-gradient-to-br from-[#9810FA] to-[#7F22FE] text-white w-8 h-8 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-sm">{level.id}</span>
              </div>

              {/* Lock Icon */}
              {level.locked && (
                <div className="absolute -top-3 -right-3 bg-gray-400 text-white w-8 h-8 rounded-full flex items-center justify-center shadow-lg">
                  <Lock className="w-4 h-4" />
                </div>
              )}

              <div className="flex items-start gap-4 mb-4">
                <div className={`rounded-xl p-3 ${level.locked ? 'bg-gray-200' : 'bg-gradient-to-br from-purple-100 to-purple-50'}`}>
                  <span className="text-3xl">{level.icon}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg text-[#101828] mb-1">{level.title}</h3>
                  <div className="flex gap-1">
                    {[...Array(level.totalStars)].map((_, i) => (
                      <span key={i} className={level.locked ? 'text-gray-300' : 'text-gray-300'}>
                        {i < level.stars ? '⭐' : '☆'}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-sm text-[#4A5565] mb-4">{level.description}</p>

              {!level.locked ? (
                <Button 
                  onClick={() => onStartLevel(level.id)}
                  className="w-full bg-gradient-to-r from-[#E8D4FF] to-[#F3E8FF] text-[#6E11B0] hover:from-[#DAB2FF] hover:to-[#E8D4FF] border-2 border-[#DAB2FF]"
                >
                  → Start Learning
                </Button>
              ) : (
                <div className="w-full bg-gray-100 text-gray-400 py-2 px-4 rounded-lg text-center border-2 border-gray-200">
                  🔒 Locked
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Motivational Card */}
        <div className="bg-gradient-to-r from-[#9810FA] to-[#7F22FE] rounded-2xl p-8 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-2xl mb-2 flex items-center gap-2">
              Keep Going! 🚀
            </h3>
            <p className="text-purple-100">
              You're {completedLevels} levels into your journey. {totalLevels - completedLevels} more to go!
            </p>
          </div>
          <div className="absolute right-8 bottom-6 text-8xl opacity-20">
            🎯
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#9212EC] text-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-gradient-to-br from-[#9810FA] to-[#7F22FE] rounded-xl p-2">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-base">Structura</h3>
                  <p className="text-xs text-purple-200">Algorithm Adventure</p>
                </div>
              </div>
              <p className="text-purple-100 text-sm">
                Master algorithms and data structures through interactive games and challenges. Learn by doing, progress through levels, and become an Algorithm Professional!
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="mb-4">Quick Links</h4>
              <div className="space-y-2">
                <a href="#home" className="block text-purple-100 hover:text-white transition-colors text-sm">Home</a>
                <a href="#about" className="block text-purple-100 hover:text-white transition-colors text-sm">About</a>
                <a href="#faq" className="block text-purple-100 hover:text-white transition-colors text-sm">FAQ</a>
                <a href="#contact" className="block text-purple-100 hover:text-white transition-colors text-sm">Contact Us</a>
              </div>
            </div>

            {/* Connect */}
            <div>
              <h4 className="mb-4">Connect</h4>
              <p className="text-purple-100 text-sm mb-4">contact@structura.com</p>
              <div className="flex gap-3">
                <div className="bg-purple-600 p-2 rounded-lg cursor-pointer hover:bg-purple-500 transition-colors">
                  <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </div>
                <div className="bg-purple-600 p-2 rounded-lg cursor-pointer hover:bg-purple-500 transition-colors">
                  <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </div>
                <div className="bg-purple-600 p-2 rounded-lg cursor-pointer hover:bg-purple-500 transition-colors">
                  <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-purple-700 pt-6 flex flex-col md:flex-row justify-between items-center">
            <p className="text-purple-200 text-sm mb-4 md:mb-0">
              © 2024 Structura. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#privacy" className="text-purple-200 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#terms" className="text-purple-200 hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
