"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import SearchOverlay from './SearchOverlay';

const Navbar = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const categories = [
    'local', 'world', 'politics', 'business', 
    'tech', 'health', 'analysis', 'opinion'
  ];

  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-white border-b border-news-border py-2 text-[10px] font-bold uppercase tracking-widest hidden md:block">
        <div className="editorial-container flex justify-between items-center">
          <div className="flex gap-6">
            <span className="text-gray-400">Regional Portals:</span>
            <Link href="#" className="hover:text-news-accent">Africa</Link>
            <Link href="#" className="hover:text-news-accent">Global</Link>
            <Link href="#" className="hover:text-news-accent">Arabic</Link>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setLanguage('SOMALI')}
              className={`${language === 'SOMALI' ? 'text-news-accent' : 'text-gray-400 hover:text-primary'}`}
            >
              SOMALI
            </button>
            <span className="text-news-border">|</span>
            <button 
              onClick={() => setLanguage('ENGLISH')}
              className={`${language === 'ENGLISH' ? 'text-news-accent' : 'text-gray-400 hover:text-primary'}`}
            >
              ENGLISH
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <nav className={`bg-white border-b border-news-border z-50 transition-all duration-300 ${isScrolled ? 'sticky top-0 shadow-sm' : ''}`}>
        <div className="editorial-container">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Hamburger / Search (Mobile) */}
            <div className="flex items-center gap-4 lg:hidden">
              <button className="p-2 text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <button 
                onClick={() => setIsSearchOpen(true)}
                className="p-2 text-primary"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>

            {/* Logo */}
            <Link href="/" className="flex flex-col items-center">
              <span className="text-2xl md:text-3xl font-black text-primary leading-none tracking-tighter">
                MAALMO<span className="text-news-accent">NEWS</span>
              </span>
              <span className="hidden md:block text-[8px] font-black tracking-[0.4em] text-gray-400 mt-1 uppercase">
                International Edition
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex gap-8">
              {categories.map((cat) => (
                <Link 
                  key={cat} 
                  href={`/category/${cat}`}
                  className="nav-link"
                >
                  {t(cat)}
                </Link>
              ))}
            </div>

            {/* Desktop Utils */}
            <div className="hidden lg:flex items-center gap-6">
              <button 
                onClick={() => setIsSearchOpen(true)}
                className="p-2 text-primary hover:text-news-accent transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <Link href="/login" className="text-[10px] font-black uppercase tracking-widest bg-primary text-white px-4 py-2 hover:bg-news-accent transition-colors">
                Login
              </Link>
            </div>

            {/* Language (Mobile) */}
            <div className="flex lg:hidden gap-2">
              <button 
                onClick={() => setLanguage(language === 'SOMALI' ? 'ENGLISH' : 'SOMALI')}
                className="text-[10px] font-bold border border-news-border px-2 py-1 rounded"
              >
                {language === 'SOMALI' ? 'ENG' : 'SOM'}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};

export default Navbar;
