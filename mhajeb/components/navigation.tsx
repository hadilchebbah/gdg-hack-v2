'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';
import { translations } from '@/lib/translations';
import { LanguageSwitcher } from './language-switcher';

export function Navigation() {
  const { language } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = translations[language];
  const isRTL = language === 'ar';

  const navItems = [
    { href: '/', label: t.nav.home },
    { href: '/learning', label: t.nav.learning },
    { href: '/interactive', label: t.nav.interactive },
  ];

  return (
    <nav className={`sticky top-0 z-50 bg-white shadow-md ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-2xl">
          <div className="w-10 h-10 bg-linear-to-br from-[#9810FA] to-[#7F22FE] rounded-lg flex items-center justify-center text-white">
            Σ
          </div>
          <span className="bg-linear-to-r from-[#9810FA] to-[#7F22FE] bg-clip-text text-transparent">
            Structura
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-gray-600 hover:text-[#9810FA] font-medium transition-colors">
              {item.label}
            </Link>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <LanguageSwitcher />
          
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className={`md:hidden bg-gray-50 border-t ${isRTL ? 'rtl' : 'ltr'}`}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block px-4 py-3 text-gray-600 hover:bg-purple-50 border-b"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
