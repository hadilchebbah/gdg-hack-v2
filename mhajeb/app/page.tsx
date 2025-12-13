'use client';

import { Sparkles, Trophy, ArrowRight, Menu, X, MessageCircle, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import Link from "next/link";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const faqs = [
    {
      id: "what-is",
      question: "What is Structura?",
      answer: "Structura is a gamified learning platform that helps you master algorithms and data structures through interactive games, challenges, and real-world scenarios. It's designed to make complex programming concepts fun and easy to understand."
    },
    {
      id: "levels",
      question: "How does the leveling system work?",
      answer: "Progress through 7+ levels, from Beginner to Algorithm Professional. Each level contains multiple challenges and mini-games. Earn stars by completing challenges, and unlock new levels as you advance. The more stars you earn, the higher your rank!"
    },
    {
      id: "challenges",
      question: "What types of challenges are available?",
      answer: "We offer various challenge types including Multiple Choice Questions (QCM), Fill-in-the-Blank, Drag and Drop, Sequence Ordering, Match Pairs/Flashcards, Typing-Based Coding Missions, and Fix-the-Mistake challenges."
    },
    {
      id: "beginners",
      question: "Do I need programming experience?",
      answer: "Absolutely not! Structura starts with Level 0: Intro to Algorithms, which uses everyday examples like recipes to explain algorithmic thinking. The platform progressively introduces more complex concepts, making it perfect for complete beginners."
    },
    {
      id: "progress",
      question: "Can I track my progress?",
      answer: "Yes! Track your stars earned, levels completed, and overall rank. You can see detailed analytics of your learning journey and identify areas where you excel or need more practice."
    },
    {
      id: "certificate",
      question: "Will I get a certificate?",
      answer: "Upon completing levels and reaching milestones, you'll earn certificates that showcase your expertise in algorithms and data structures. These can be shared on your professional profiles."
    }
  ];

  const features = [
    {
      icon: "🎮",
      title: "Interactive Learning",
      description: "Learn by doing with hands-on mini-games and interactive challenges"
    },
    {
      icon: "🏆",
      title: "Gamified Progress",
      description: "Earn stars, unlock levels, and climb the ranks from Beginner to Professional"
    },
    {
      icon: "🎯",
      title: "Real-World Examples",
      description: "Understand algorithms through everyday analogies and practical scenarios"
    }
  ];

  const aboutItems = [
    {
      icon: "💡",
      title: "Interactive Learning",
      description: "Our platform uses game mechanics to make complex concepts accessible and engaging for learners of all levels."
    },
    {
      icon: "📊",
      title: "Gamified Progression",
      description: "Track your growth with detailed analytics, achievements, and level progression."
    },
    {
      icon: "📜",
      title: "Get Certified",
      description: "Complete levels and earn certificates to showcase your algorithmic expertise."
    },
    {
      icon: "⚡",
      title: "Real Applications",
      description: "Apply algorithms to real-world scenarios through diverse challenges and projects."
    }
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-[#EEF2FF] via-[#FAF5FF] to-[#FDF2F8]">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="bg-linear-to-br from-[#9810FA] to-[#7F22FE] rounded-lg p-2">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div className="hidden sm:block">
                <h2 className="text-base sm:text-lg font-semibold text-[#1E2939]">Structura</h2>
                <p className="text-xs text-[#6E11B0]">Algorithm Adventure</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-sm text-[#364153] hover:text-[#9810FA] transition-colors">Home</a>
              <a href="#features" className="text-sm text-[#364153] hover:text-[#9810FA] transition-colors">Features</a>
              <a href="#about" className="text-sm text-[#364153] hover:text-[#9810FA] transition-colors">About</a>
              <a href="#faq" className="text-sm text-[#364153] hover:text-[#9810FA] transition-colors">FAQ</a>
              <a href="#contact" className="text-sm text-[#364153] hover:text-[#9810FA] transition-colors">Contact</a>
              <Button size="sm" className="bg-linear-to-r from-[#9810FA] to-[#7F22FE] hover:opacity-90">
                Start Now
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-[#1E2939] p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pt-4 pb-2 flex flex-col gap-2 border-t border-gray-200 mt-4">
              <a href="#home" className="text-sm text-[#364153] hover:text-[#9810FA] py-2 px-2">Home</a>
              <a href="#features" className="text-sm text-[#364153] hover:text-[#9810FA] py-2 px-2">Features</a>
              <a href="#about" className="text-sm text-[#364153] hover:text-[#9810FA] py-2 px-2">About</a>
              <a href="#faq" className="text-sm text-[#364153] hover:text-[#9810FA] py-2 px-2">FAQ</a>
              <a href="#contact" className="text-sm text-[#364153] hover:text-[#9810FA] py-2 px-2">Contact</a>
              <Button size="sm" className="bg-linear-to-r from-[#9810FA] to-[#7F22FE] hover:opacity-90 w-full mt-2">    
                Start Now
              </Button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative overflow-hidden bg-linear-to-br from-[#9810FA] via-[#8B15F0] to-[#7F22FE] pt-12 pb-20 sm:pt-20 sm:pb-28">
        <div className="absolute top-10 left-0 w-64 h-64 bg-purple-400 rounded-full blur-3xl opacity-20 animate-pulse" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-500 rounded-full blur-3xl opacity-20" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
            {/* Left Content */}
            <div className="text-white space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2">
                <Sparkles className="w-4 h-4 text-[#FFDF20]" />
                <span className="text-xs sm:text-sm">Interactive Learning Platform</span>
              </div>

              <div className="space-y-3">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
                  Master Algorithms Through
                </h1>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#FFDF20]">
                  Gaming Experience
                </h2>
              </div>

              <p className="text-purple-100 text-sm sm:text-base leading-relaxed max-w-md">
                Transform your coding journey with gamified lessons, interactive challenges, and real-world scenarios. Learn algorithms and data structures the fun way!
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button 
                  size="lg"
                  className="bg-white text-[#8200DB] hover:bg-gray-50 font-semibold" 
                >
                  <Link href="/learning">Start Learning Now</Link>
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10"
                >
                  <Link href="/learning"> Watch Demo</Link>
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-4 sm:pt-8 border-t border-white/20">
                <div>
                  <p className="text-2xl sm:text-3xl font-bold">7+</p>
                  <p className="text-purple-200 text-xs sm:text-sm">Levels</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-bold">20+</p>
                  <p className="text-purple-200 text-xs sm:text-sm">Mini-games</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-bold">100+</p>
                  <p className="text-purple-200 text-xs sm:text-sm">Challenges</p>
                </div>
              </div>
            </div>

            {/* Right Content - Level Card Preview */}
            <div className="hidden md:block relative">
              <div className="absolute -top-8 -right-8 w-20 h-20 bg-yellow-400 rounded-full opacity-20 blur-2xl" />
              <Card className="bg-white/10 backdrop-blur-xl border-white/20 shadow-2xl">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-white text-lg font-semibold">Your Journey</h3>
                    <Trophy className="w-7 h-7 text-[#FFDF20]" />
                  </div>

                  <div className="space-y-3">
                    {/* Active Level Card */}
                    <div className="bg-white/95 rounded-xl p-4 shadow-lg">
                      <div className="flex items-center gap-3">
                        <div className="bg-linear-to-br from-[#9810FA] to-[#7F22FE] rounded-lg p-3 flex items-center justify-center">
                          <span className="text-xl">🎯</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-[#1E2939] text-sm font-semibold">Intro to Algorithms</p>
                          <div className="flex gap-1 mt-2">
                            <span>⭐</span>
                            <span>⭐</span>
                            <span>⭐</span>
                          </div>
                        </div>
                        <Button size="sm" className="bg-[#00C950] hover:bg-[#00B048] text-white">
                          <Link href="/learning"> Start</Link>
                        </Button>
                      </div>
                    </div>

                    {/* Locked Level Cards */}
                    <div className="bg-white/30 rounded-xl p-4 backdrop-blur">
                      <div className="flex items-center gap-3">
                        <div className="bg-gray-300 rounded-lg p-3 flex items-center justify-center">
                          <span className="text-xl">📦</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-white/70 text-sm font-semibold">Variables & Types</p>
                          <div className="flex gap-1 mt-2 text-white/50">
                            <span>☆</span>
                            <span>☆</span>
                            <span>☆</span>
                          </div>
                        </div>
                        <div className="bg-gray-400 rounded-lg px-3 py-1 text-white text-sm">
                          🔒
                        </div>
                      </div>
                    </div>

                    <div className="bg-white/30 rounded-xl p-4 backdrop-blur">
                      <div className="flex items-center gap-3">
                        <div className="bg-gray-300 rounded-lg p-3 flex items-center justify-center">
                          <span className="text-xl">🔀</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-white/70 text-sm font-semibold">Conditions</p>
                          <div className="flex gap-1 mt-2 text-white/50">
                            <span>☆</span>
                            <span>☆</span>
                            <span>☆</span>
                          </div>
                        </div>
                        <div className="bg-gray-400 rounded-lg px-3 py-1 text-white text-sm">
                          🔒
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1E2939] mb-4">Why Choose Structura?</h2>
            <p className="text-[#364153] max-w-2xl mx-auto">Interactive, gamified learning that makes mastering algorithms fun and engaging</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-lg sm:text-xl font-semibold text-[#1E2939] mb-3">{feature.title}</h3>
                  <p className="text-sm sm:text-base text-[#4A5565]">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 sm:py-20 bg-linear-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1E2939] mb-3">About Structura</h2>
            <p className="text-[#364153] max-w-2xl mx-auto">A comprehensive gamified learning platform designed to make algorithms and data structures engaging and intuitive</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            {aboutItems.map((item, index) => (
              <Card key={index} className="border-2 border-purple-100 shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <h3 className="text-lg sm:text-xl font-semibold text-[#1E2939] mb-2">{item.title}</h3>
                  <p className="text-sm sm:text-base text-[#4A5565]">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1E2939] mb-3">Frequently Asked Questions</h2>
            <p className="text-[#364153]">Everything you need to know about Structura</p>
          </div>
          
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id} className="border border-gray-200 rounded-lg px-6">
                <AccordionTrigger className="text-lg text-[#1E2939] font-semibold py-4 hover:text-[#9810FA]">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-[#4A5565] pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 sm:py-20 bg-linear-to-br from-[#9810FA] via-[#8B15F0] to-[#7F22FE] overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">Ready to Start Your Journey?</h2>
          <p className="text-purple-100 text-base sm:text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of learners mastering algorithms through interactive gaming experiences
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              className="bg-white text-[#8200DB] hover:bg-gray-50 font-semibold"
            >
              <Link href="/learning"> Start learning now</Link>
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              size="lg"
              className="bg-[#FFDF20] text-gray-900 hover:bg-yellow-300 font-semibold"
            >
              <Link href="/interactive"> Try Interactive Demo</Link>
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10"
            >
              <Link href="/learning"> Learn More</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1E2939] mb-4">Get in Touch</h2>
            <p className="text-[#364153] max-w-2xl mx-auto">Have questions or feedback? We&apos;d love to hear from you!</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Contact Info Cards */}
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-linear-to-br from-[#9810FA] to-[#7F22FE] rounded-lg p-3">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#1E2939]">Email</h3>
                </div>
                <p className="text-[#364153] mb-2">contact@structura.com</p>
                <p className="text-sm text-[#6E11B0]">support@structura.com</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-linear-to-br from-orange-400 to-orange-600 rounded-lg p-3">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#1E2939]">Support</h3>
                </div>
                <p className="text-[#364153] mb-2">Our support team typically responds within 24 hours</p>
                <p className="text-sm text-[#6E11B0]">Available 24/7</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-linear-to-br from-green-500 to-emerald-600 rounded-lg p-3">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#1E2939]">Quick Tips</h3>
                </div>
                <ul className="text-sm text-[#364153] space-y-1">
                  <li>• Check our FAQ section for common questions</li>
                  <li>• Include specific details about your question</li>
                  <li>• We welcome feedback and suggestions!</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="max-w-2xl mx-auto">
            <Card className="border-2 border-purple-100">
              <CardContent className="p-6 sm:p-8">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#1E2939] mb-2">Name</label>
                      <Input 
                        type="text" 
                        placeholder="Your name"
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#9810FA] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#1E2939] mb-2">Email</label>
                      <Input 
                        type="email" 
                        placeholder="your@email.com"
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#9810FA] focus:border-transparent"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-[#1E2939] mb-2">Subject</label>
                    <Input 
                      type="text" 
                      placeholder="What is this about?"
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#9810FA] focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#1E2939] mb-2">Message</label>
                    <Textarea 
                      placeholder="Your message..."
                      rows={5}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#9810FA] focus:border-transparent resize-none"
                    />
                  </div>

                  <Button 
                    className="w-full bg-linear-to-r from-[#9810FA] to-[#7F22FE] hover:opacity-90 font-semibold text-white py-6"
                  >
                    <MessageCircle className="mr-2 w-5 h-5" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#6B1B8F] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-linear-to-br from-[#9810FA] to-[#7F22FE] rounded-lg p-2">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm sm:text-base">Structura</h3>
                  <p className="text-xs text-purple-200">Algorithm Adventure</p>
                </div>
              </div>
              <p className="text-purple-100 text-sm">
                Master algorithms through interactive games and challenges.
              </p>
            </div>

            {/* Product */}
            <div>
              <h4 className="font-semibold mb-4 text-sm sm:text-base">Product</h4>
              <div className="space-y-2 text-sm">
                <a href="#home" className="text-purple-100 hover:text-white transition-colors block">Features</a>
                <a href="#about" className="text-purple-100 hover:text-white transition-colors block">About Us</a>
                <a href="#faq" className="text-purple-100 hover:text-white transition-colors block">FAQ</a>
                <Link href={"/"} className="text-purple-100 hover:text-white transition-colors block">Pricing</Link>
              </div>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-semibold mb-4 text-sm sm:text-base">Resources</h4>
              <div className="space-y-2 text-sm">
                <Link href={"/"} className="text-purple-100 hover:text-white transition-colors block">Documentation</Link>
                <Link href={"/"} className="text-purple-100 hover:text-white transition-colors block">Blog</Link>
                <Link href={"/"} className="text-purple-100 hover:text-white transition-colors block">Community</Link>
                <a href="#contact" className="text-purple-100 hover:text-white transition-colors block">Support</a>
              </div>
            </div>

            {/* Connect */}
            <div>
              <h4 className="font-semibold mb-4 text-sm sm:text-base">Connect</h4>
              <p className="text-purple-100 text-sm mb-4">contact@structura.com</p>
              <div className="flex gap-3">
                <button className="bg-[#9810FA] p-2 rounded-lg hover:opacity-80 transition-opacity hover:bg-[#8200DB]">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.868-.013-1.703-2.782.603-3.369-1.343-3.369-1.343-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.544 2.914 1.19.092-.926.35-1.556.636-1.913-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.270.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0110 4.817c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C17.138 18.194 20 14.44 20 10.017 20 4.484 15.522 0 10 0z" clipRule="evenodd" />
                  </svg>
                </button>
                <button className="bg-[#9810FA] p-2 rounded-lg hover:opacity-80 transition-opacity hover:bg-[#8200DB]">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.5 4a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0zM2 8.5h3v8H2v-8zm5.5-2h3v10h-3V6.5zm4 2h3v10h-3v-2.5c0-1.5.5-2.5 1.5-2.5s1.5 1 1.5 2.5v2.5h3V11c0-3-1.5-5-3.5-5-1.5 0-2.5 1-3 2V6.5z" />
                  </svg>
                </button>
                <button className="bg-[#9810FA] p-2 rounded-lg hover:opacity-80 transition-opacity hover:bg-[#8200DB]">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8.29 20v-7.21H5.413V9.885h2.877V7.12c0-2.889 1.776-4.461 4.334-4.461 1.231 0 2.291.092 2.597.133v3.01h-1.781c-1.396 0-1.667.662-1.667 1.633v2.14h3.333l-.434 3.044h-2.899V20h-3.551z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-purple-700 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-purple-200 text-sm">
              © 2024 Structura. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Link href={"/"} className="text-purple-200 hover:text-white transition-colors">Privacy Policy</Link>
              <Link href={"/"} className="text-purple-200 hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
