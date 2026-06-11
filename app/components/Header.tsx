'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Heart } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/#about-us' },
    { name: 'Our Story', href: '/#our-story' },
    { name: 'Our Team', href: '/#our-team' },
    { name: 'Strengths', href: '/#strengths' },
    { name: 'Gallery', href: '/gallery' },
  ];

  return (
    <header 
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 bg-white/95 backdrop-blur-sm border-b border-slate-200/50 ${
        isScrolled ? 'shadow-sm py-3' : 'py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex-1 flex justify-start">
          <Link href="/" className="flex items-center group">
            <div className="relative w-40 h-20 sm:w-56 sm:h-28 transition-transform duration-300 group-hover:scale-105">
              <Image 
                src="https://i.ibb.co/cSVjwMBx/3.png" 
                alt="Good Shepherd Logo" 
                fill 
                className="object-contain object-left"
              />
            </div>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex flex-none items-center justify-center gap-6 xl:gap-8 whitespace-nowrap">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-sm font-semibold text-slate-600 hover:text-red-800 transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Action Button & Mobile Menu Toggle */}
        <div className="flex-1 flex items-center justify-end gap-4">
          <Link 
            href="/#donate"
            className="hidden sm:flex items-center justify-center gap-2 bg-red-900 hover:bg-red-800 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-sm"
          >
            <Heart className="w-4 h-4" />
            Donate Now
          </Link>

          <button 
            className="lg:hidden p-2 text-slate-600 hover:text-red-800 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 shadow-xl overflow-hidden shadow-slate-900/5">
          <div className="px-6 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium text-slate-800 hover:text-red-800 transition-colors pb-3 border-b border-slate-100 last:border-0"
              >
                {link.name}
              </Link>
            ))}
            <Link 
              href="/#donate"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-4 flex items-center justify-center gap-2 w-full bg-red-900 hover:bg-red-800 text-white text-base font-semibold px-6 py-3.5 rounded-xl transition-all duration-300 shadow-sm"
            >
              <Heart className="w-5 h-5" />
              Donate Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
