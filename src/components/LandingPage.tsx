import { Sparkles, Trophy, Target, ArrowRight, Menu, X, ChevronDown } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";
import svgPaths from "../imports/svg-e8uskheqvk";

interface LandingPageProps {
  onStartLearning: () => void;
}

export function LandingPage({ onStartLearning }: LandingPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "What is Structura?",
      answer: "Structura is a gamified learning platform that helps you master algorithms and data structures through interactive games, challenges, and real-world scenarios. It's designed to make complex programming concepts fun and easy to understand."
    },
    {
      question: "How does the leveling system work?",
      answer: "Progress through 7+ levels, from Beginner to Algorithm Professional. Each level contains multiple challenges and mini-games. Earn stars by completing challenges, and unlock new levels as you advance. The more stars you earn, the higher your rank!"
    },
    {
      question: "What types of challenges are available?",
      answer: "We offer various challenge types including Multiple Choice Questions (QCM), Fill-in-the-Blank, Drag and Drop, Sequence Ordering, Match Pairs/Flashcards, Typing-Based Coding Missions, and Fix-the-Mistake challenges. Each type is designed to reinforce different learning styles."
    },
    {
      question: "Is Structura suitable for beginners?",
      answer: "Absolutely! Structura starts with Level 0: Intro to Algorithms, which uses everyday examples like recipes to explain algorithmic thinking. The platform progressively introduces more complex concepts, making it perfect for complete beginners."
    },
    {
      question: "Can I track my progress?",
      answer: "Yes! Track your stars earned, levels completed, and overall rank. You can see detailed analytics of your learning journey and identify areas where you excel or need more practice."
    },
    {
      question: "Will I get a certificate?",
      answer: "Upon completing levels and reaching milestones, you'll earn certificates that showcase your expertise in algorithms and data structures. These can be shared on your professional profiles."
    }
  ];

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EEF2FF] via-[#FAF5FF] to-[#FDF2F8]">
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
                <h2 className="text-lg text-[#1E2939]">Structura</h2>
                <p className="text-xs text-[#6E11B0]">Algorithm Adventure</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-[#364153] hover:text-[#9810FA] transition-colors">Home</a>
              <a href="#about" className="text-[#364153] hover:text-[#9810FA] transition-colors">About</a>
              <a href="#faq" className="text-[#364153] hover:text-[#9810FA] transition-colors">FAQ</a>
              <a href="#contact" className="text-[#364153] hover:text-[#9810FA] transition-colors">Contact</a>
              <Button className="bg-gradient-to-r from-[#9810FA] to-[#7F22FE] hover:opacity-90">
                Get Started
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-[#1E2939]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pt-4 pb-2 flex flex-col gap-3">
              <a href="#home" className="text-[#364153] hover:text-[#9810FA] py-2">Home</a>
              <a href="#about" className="text-[#364153] hover:text-[#9810FA] py-2">About</a>
              <a href="#faq" className="text-[#364153] hover:text-[#9810FA] py-2">FAQ</a>
              <a href="#contact" className="text-[#364153] hover:text-[#9810FA] py-2">Contact</a>
              <Button className="bg-gradient-to-r from-[#9810FA] to-[#7F22FE] hover:opacity-90 w-full mt-2">
                Get Started
              </Button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#9810FA] via-[#8B15F0] to-[#7F22FE] py-20">
        {/* Background decorative blobs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-400 rounded-full blur-3xl opacity-30 animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-500 rounded-full blur-3xl opacity-40 animate-pulse" style={{ animationDelay: "1s" }} />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-white space-y-6">
              <div className="inline-block bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#FFDF20]" />
                  <span className="text-sm">Interactive Learning Platform</span>
                </div>
              </div>

              <div>
                <h1 className="text-4xl md:text-5xl leading-tight mb-4">
                  Master Algorithms Through
                </h1>
                <h1 className="text-4xl md:text-5xl text-[#FFDF20]">
                  Gaming Experience
                </h1>
              </div>

              <p className="text-purple-100 text-lg leading-relaxed max-w-md">
                Transform your coding journey with gamified lessons, interactive challenges, and real-world scenarios. Learn algorithms and data structures the fun way!
              </p>

              <Button className="bg-white text-[#8200DB] hover:bg-gray-50 px-8 py-6 text-lg" onClick={onStartLearning}>
                Start Learning Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div>
                  <p className="text-3xl">7+</p>
                  <p className="text-purple-200 text-sm">Levels</p>
                </div>
                <div>
                  <p className="text-3xl">20+</p>
                  <p className="text-purple-200 text-sm">Mini-games</p>
                </div>
                <div>
                  <p className="text-3xl">100+</p>
                  <p className="text-purple-200 text-sm">Challenges</p>
                </div>
              </div>
            </div>

            {/* Right Content - Level Card Preview */}
            <div className="hidden md:block">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-white text-lg">Your Journey</h3>
                  <Trophy className="w-7 h-7 text-[#FFDF20]" />
                </div>

                <div className="space-y-4">
                  {/* Active Level Card */}
                  <div className="bg-white/90 backdrop-blur rounded-2xl p-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-gradient-to-br from-[#9810FA] to-[#7F22FE] rounded-xl p-3">
                        <span className="text-2xl">🎯</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-[#1E2939] text-sm">Intro to Algorithms</p>
                        <div className="flex gap-1 mt-1">
                          <span>⭐</span>
                          <span>⭐</span>
                          <span>⭐</span>
                        </div>
                      </div>
                      <Button size="sm" className="bg-[#00C950] hover:bg-[#00B048]">
                        Start
                      </Button>
                    </div>
                  </div>

                  {/* Locked Level Cards */}
                  <div className="bg-white/40 backdrop-blur rounded-2xl p-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-gray-300 rounded-xl p-3">
                        <span className="text-2xl">📦</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-[#364153] text-sm">Variables & Types</p>
                        <div className="flex gap-1 mt-1 text-gray-400">
                          <span>☆</span>
                          <span>☆</span>
                          <span>☆</span>
                        </div>
                      </div>
                      <div className="bg-gray-400 rounded-lg px-3 py-1">
                        <span className="text-white">🔒</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/40 backdrop-blur rounded-2xl p-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-gray-300 rounded-xl p-3">
                        <span className="text-2xl">🔀</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-[#364153] text-sm">Conditions</p>
                        <div className="flex gap-1 mt-1 text-gray-400">
                          <span>☆</span>
                          <span>☆</span>
                          <span>☆</span>
                        </div>
                      </div>
                      <div className="bg-gray-400 rounded-lg px-3 py-1">
                        <span className="text-white">🔒</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl text-[#1E2939] text-center mb-12">Why Choose Our Platform?</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-gradient-to-br from-purple-50 to-white border border-purple-100 rounded-2xl p-6 shadow-lg">
              <div className="bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl p-4 w-14 h-14 flex items-center justify-center mb-6">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl text-[#1E2939] mb-3">Interactive Learning</h3>
              <p className="text-[#4A5565]">
                Learn by doing with hands-on mini-games and interactive challenges
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-gradient-to-br from-indigo-50 to-white border border-indigo-100 rounded-2xl p-6 shadow-lg">
              <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl p-4 w-14 h-14 flex items-center justify-center mb-6">
                <Trophy className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl text-[#1E2939] mb-3">Gamified Progress</h3>
              <p className="text-[#4A5565]">
                Earn stars, unlock levels, and climb the ranks from Beginner to Professional
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-gradient-to-br from-green-50 to-white border border-green-100 rounded-2xl p-6 shadow-lg">
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl p-4 w-14 h-14 flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl text-[#1E2939] mb-3">Real-World Examples</h3>
              <p className="text-[#4A5565]">
                Understand algorithms through everyday analogies and practical scenarios
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Structura Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl text-[#1E2939] text-center mb-4">About Structura</h2>
          <p className="text-[#364153] text-center mb-12 max-w-2xl mx-auto">
            Structura is a gamified learning platform that makes mastering algorithms and data structures engaging and intuitive through interactive challenges.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-6 border-2 border-purple-100">
              <div className="text-pink-500 text-4xl mb-4">💡</div>
              <h3 className="text-xl text-[#1E2939] mb-2">Interactive Learning</h3>
              <p className="text-[#4A5565]">
                Our platform uses game mechanics to make complex concepts accessible and engaging for learners of all levels.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border-2 border-yellow-100">
              <div className="text-yellow-500 text-4xl mb-4">📊</div>
              <h3 className="text-xl text-[#1E2939] mb-2">Track Your Progress</h3>
              <p className="text-[#4A5565]">
                Monitor your growth with detailed analytics, achievements, and level progression.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border-2 border-blue-100">
              <div className="text-blue-500 text-4xl mb-4">📜</div>
              <h3 className="text-xl text-[#1E2939] mb-2">Get Your Certificate</h3>
              <p className="text-[#4A5565]">
                Complete levels and earn certificates to showcase your algorithmic expertise.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border-2 border-purple-100">
              <div className="text-purple-500 text-4xl mb-4">⚡</div>
              <h3 className="text-xl text-[#1E2939] mb-2">Try Many Applications</h3>
              <p className="text-[#4A5565]">
                Apply algorithms to real-world scenarios through diverse challenges and projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl text-[#1E2939] text-center mb-12">Frequently Asked Questions</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-100 rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between cursor-pointer" onClick={() => toggleFaq(index)}>
                  <h3 className="text-xl text-[#1E2939] mb-3">{faq.question}</h3>
                  <ChevronDown className={`w-5 h-5 ${openFaqIndex === index ? 'rotate-180' : ''}`} />
                </div>
                {openFaqIndex === index && (
                  <p className="text-[#4A5565]">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#9810FA] to-[#7F22FE]">
        <div className="max-w-4xl mx-auto px-6 text-center text-white">
          <h2 className="text-4xl mb-6">Ready to Start Your Journey?</h2>
          <p className="text-purple-100 text-lg mb-8">
            Join thousands of learners mastering algorithms through interactive gaming experiences
          </p>
          <Button className="bg-white text-[#8200DB] hover:bg-gray-50 px-8 py-6 text-lg" onClick={onStartLearning}>
            Get Started Now
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#9212EC] text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-gradient-to-br from-[#9810FA] to-[#7F22FE] rounded-xl p-2">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg">Structura</h3>
                  <p className="text-sm text-purple-200">Algorithm Adventure</p>
                </div>
              </div>
              <p className="text-purple-100 text-sm">
                Master algorithms and data structures through interactive games and challenges.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg mb-4">Quick Links</h4>
              <div className="space-y-2">
                <a href="#home" className="block text-purple-100 hover:text-white transition-colors">Home</a>
                <a href="#about" className="block text-purple-100 hover:text-white transition-colors">About</a>
                <a href="#faq" className="block text-purple-100 hover:text-white transition-colors">FAQ</a>
                <a href="#contact" className="block text-purple-100 hover:text-white transition-colors">Contact Us</a>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-lg mb-4">Connect</h4>
              <p className="text-purple-100 text-sm mb-4">contact@structura.com</p>
              <div className="flex gap-3">
                <div className="bg-[#9810FA] p-2 rounded-lg cursor-pointer hover:opacity-80">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 20 20">
                    <path stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.67" d="M18.333 5.833a4.167 4.167 0 01-4.166 4.167H10V15h3.333A5.833 5.833 0 0019.167 9.167V5.833a5 5 0 10-10 0V15a1.667 1.667 0 003.333 0v-5"/>
                  </svg>
                </div>
                <div className="bg-[#9810FA] p-2 rounded-lg cursor-pointer hover:opacity-80">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 20 20">
                    <path stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.67" d="M15.833 1.667H4.167A2.5 2.5 0 001.667 4.167v11.666a2.5 2.5 0 002.5 2.5h11.666a2.5 2.5 0 002.5-2.5V4.167a2.5 2.5 0 00-2.5-2.5z"/>
                    <path stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.67" d="M13.333 9.475a3.333 3.333 0 11-6.45 1.192 3.333 3.333 0 016.45-1.192zM16.25 3.75h.008"/>
                  </svg>
                </div>
                <div className="bg-[#9810FA] p-2 rounded-lg cursor-pointer hover:opacity-80">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 20 20">
                    <path stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.67" d="M13.333 6.667H15A1.667 1.667 0 0116.667 8.333v8.334A1.667 1.667 0 0115 18.333H5a1.667 1.667 0 01-1.667-1.666V8.333A1.667 1.667 0 015 6.667h1.667m6.666 0V5a3.333 3.333 0 10-6.666 0v1.667m6.666 0H6.667"/>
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