'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Trophy, Lock, Star, ArrowRight, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function LearningDashboard() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const learningPath = [
    {
      id: 0,
      title: 'Intro to Algorithms',
      description: 'Discover what algorithms are and why they matter',
      icon: '🎯',
      stars: 0,
      completed: false,
      locked: false,
      level: 'Beginner'
    },
    {
      id: 1,
      title: 'Variables & Types',
      description: 'Learn about storing and managing data',
      icon: '🔐',
      stars: 0,
      completed: false,
      locked: true,
      level: 'Beginner'
    },
    {
      id: 2,
      title: 'Conditions (if/else)',
      description: 'Make decisions in your code',
      icon: '🔐',
      stars: 0,
      completed: false,
      locked: true,
      level: 'Beginner'
    },
    {
      id: 3,
      title: 'Loops (for & while)',
      description: 'Repeat actions efficiently',
      icon: '🔐',
      stars: 0,
      completed: false,
      locked: true,
      level: 'Beginner'
    },
    {
      id: 4,
      title: 'Arrays (Tables)',
      description: 'Store collections of data',
      icon: '🔐',
      stars: 0,
      completed: false,
      locked: true,
      level: 'Intermediate'
    },
    {
      id: 5,
      title: 'Structs / Structures',
      description: 'Group related data together',
      icon: '🔐',
      stars: 0,
      completed: false,
      locked: true,
      level: 'Intermediate'
    },
    {
      id: 6,
      title: 'Stacks & Queues',
      description: 'Master special data structures',
      icon: '🔐',
      stars: 0,
      completed: false,
      locked: true,
      level: 'Advanced'
    }
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 to-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-linear-to-br from-[#9810FA] to-[#7F22FE] rounded-lg p-2">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <div>
                <h1 className="font-bold text-gray-900">Structura</h1>
                <p className="text-xs text-gray-500">Algorithm Adventure</p>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <Link href="/" className="text-sm text-gray-600 hover:text-[#9810FA] transition-colors">
                Home
              </Link>
              <Link href="/#about" className="text-sm text-gray-600 hover:text-[#9810FA] transition-colors">
                About
              </Link>
              <Link href="/#faq" className="text-sm text-gray-600 hover:text-[#9810FA] transition-colors">
                FAQ
              </Link>
              <Link href="/#contact" className="text-sm text-gray-600 hover:text-[#9810FA] transition-colors">
                Contact Us
              </Link>
              <Button size="sm" className="bg-linear-to-r from-[#9810FA] to-[#7F22FE] text-white">
                Continue Learning
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-600"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 space-y-3 pb-4 border-t pt-4">
              <Link href="/" className="block text-sm text-gray-600 hover:text-[#9810FA]">
                Home
              </Link>
              <Link href="/#about" className="block text-sm text-gray-600 hover:text-[#9810FA]">
                About
              </Link>
              <Link href="/#faq" className="block text-sm text-gray-600 hover:text-[#9810FA]">
                FAQ
              </Link>
              <Link href="/#contact" className="block text-sm text-gray-600 hover:text-[#9810FA]">
                Contact Us
              </Link>
              <Button size="sm" className="w-full bg-linear-to-r from-[#9810FA] to-[#7F22FE]">
                Continue Learning
              </Button>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Quick Access Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          <Link href="/learning/lessons">
            <Card className="bg-linear-to-r from-purple-100 to-purple-50 border-2 border-purple-300 cursor-pointer hover:shadow-lg transition-shadow h-full">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">📚 Learn Algorithms</h3>
                <p className="text-gray-700 text-sm">Comprehensive lessons on searching, sorting, and more</p>
              </CardContent>
            </Card>
          </Link>
          <Link href="/interactive">
            <Card className="bg-linear-to-r from-yellow-100 to-yellow-50 border-2 border-yellow-300 cursor-pointer hover:shadow-lg transition-shadow h-full">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">🎮 Interactive Challenges</h3>
                <p className="text-gray-700 text-sm">Test your skills with drag-drop, MCQ, and more</p>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Page Header */}
        <div className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-2">
            Learning Dashboard
          </h1>
          <p className="text-gray-600 text-lg">
            Continue your algorithm adventure
          </p>
        </div>

        {/* Current Progress Card */}
        <Card className="mb-12 bg-linear-to-r from-purple-50 to-blue-50 border-2 border-purple-200 shadow-lg">
          <CardContent className="p-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="bg-linear-to-br from-[#9810FA] to-[#7F22FE] rounded-2xl p-4">
                  <Trophy className="w-12 h-12 text-white" />
                </div>
                <div>
                  <p className="text-gray-600 text-sm font-medium">Current Title</p>
                  <h2 className="text-3xl font-bold text-gray-900">Beginner</h2>
                  <p className="text-gray-500 text-sm mt-1">0 %</p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2">
                  <Star className="w-8 h-8 text-yellow-400 fill-yellow-400" />
                  <div>
                    <p className="text-gray-600 text-sm">Total Stars</p>
                    <p className="text-4xl font-bold text-gray-900">0</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Your Learning Path */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-gray-900">Your Learning Path</h2>
            <p className="text-gray-600">0 / 7 Completed</p>
          </div>

          {/* Learning Path Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
            {/* Vertical Line Connector */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-linear-to-b from-purple-300 to-gray-300 transform -translate-x-1/2"></div>

            {learningPath.map((lesson, index) => (
              <div key={lesson.id} className="relative">
                {/* Level Badge */}
                <div className="absolute -left-8 top-6 z-10">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white text-lg ${
                    index <= 2 
                      ? 'bg-linear-to-br from-[#9810FA] to-[#7F22FE]' 
                      : index <= 5
                      ? 'bg-linear-to-br from-[#7F22FE] to-[#6B1B8F]'
                      : 'bg-gray-500'
                  }`}>
                    {lesson.id}
                  </div>
                </div>

                {/* Lesson Card */}
                <Card className={`h-full transition-all hover:shadow-lg ${
                  lesson.locked 
                    ? 'bg-gray-50 border-gray-200 opacity-75' 
                    : 'bg-white border-purple-200 hover:border-purple-400'
                }`}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="text-4xl">{lesson.icon}</div>
                      {lesson.locked && (
                        <Lock className="w-5 h-5 text-gray-400" />
                      )}
                      {!lesson.locked && !lesson.completed && (
                        <div className="text-right">
                          <p className="text-xs text-gray-500 mb-1">Not Started</p>
                        </div>
                      )}
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {lesson.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      {lesson.description}
                    </p>

                    {/* Stars Display */}
                    <div className="flex gap-1 mb-4">
                      {[0, 1, 2].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star < lesson.stars
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>

                    {/* Action Button */}
                    {!lesson.locked ? (
                      <Link href={`/learning/${lesson.id}`} className="block">
                        <Button
                          size="sm"
                          className="w-full bg-linear-to-r from-[#9810FA] to-[#7F22FE] text-white gap-2"
                        >
                          <ArrowRight className="w-4 h-4" />
                          Start Learning
                        </Button>
                      </Link>
                    ) : (
                      <button
                        disabled
                        className="w-full px-4 py-2 bg-gray-300 text-gray-500 rounded-md font-medium disabled:opacity-50 cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        <Lock className="w-4 h-4" />
                        Locked
                      </button>
                    )}
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Keep Going Section */}
        <Card className="bg-linear-to-r from-[#9810FA] to-[#7F22FE] border-0 text-white mb-12 shadow-xl">
          <CardContent className="p-8 sm:p-12">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-3xl sm:text-4xl font-bold mb-2">
                  Keep Going! 🚀
                </h3>
                <p className="text-purple-100 text-lg">
                  You&apos;re 0 levels into your journey. 7 more to go!
                </p>
              </div>
              <div className="text-6xl hidden sm:block">🌱</div>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Footer */}
      <footer className="bg-linear-to-r from-[#9810FA] to-[#7F22FE] text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-white bg-opacity-20 rounded-lg p-2">
                  <span className="text-white font-bold text-lg">S</span>
                </div>
                <h3 className="font-bold text-lg">Structura</h3>
              </div>
              <p className="text-sm text-purple-100">Algorithm Adventure</p>
              <p className="text-xs text-purple-200 mt-4 leading-relaxed">
                Master algorithms and data structures through interactive games and challenges. Learn by doing, progress through levels, and become an Algorithm Professional!
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4 text-lg">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/" className="text-purple-100 hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/#about" className="text-purple-100 hover:text-white transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/#faq" className="text-purple-100 hover:text-white transition-colors">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/#contact" className="text-purple-100 hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h4 className="font-semibold mb-4 text-lg">Connect</h4>
              <div className="flex gap-4">
                <button className="bg-white bg-opacity-20 p-2 rounded-lg hover:opacity-80 transition-opacity hover:bg-opacity-30">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
                  </svg>
                </button>
                <button className="bg-white bg-opacity-20 p-2 rounded-lg hover:opacity-80 transition-opacity hover:bg-opacity-30">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M19 0h-1v2h1V0zm0 4h-1v2h1V4zm0 4h-1v2h1V8zm0 4h-1v2h1v-2zm0 4h-1v2h1v-2zM3 0H2v2h1V0zm0 4H2v2h1V4zm0 4H2v2h1V8zm0 4H2v2h1v-2zm0 4H2v2h1v-2zm6.146-10H3v2h6.146v-2zm0 4H3v2h6.146v-2zm0 4H3v2h6.146v-2zM17 10h-6v2h6v-2zm0 4h-6v2h6v-2z" />
                  </svg>
                </button>
                <button className="bg-white bg-opacity-20 p-2 rounded-lg hover:opacity-80 transition-opacity hover:bg-opacity-30">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M6.29 18.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0020 3.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 01.8 7.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 010 16.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                </button>
              </div>
              <p className="text-xs text-purple-200 mt-4">
                📧 contact@techlearning.com
              </p>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="border-t border-purple-400 border-opacity-30 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-purple-100">
            <p>© 2024 Structura. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
