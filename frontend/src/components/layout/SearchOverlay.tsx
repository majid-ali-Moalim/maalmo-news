"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

const SearchOverlay = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const { t, language } = useLanguage();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;

    setIsSearching(true);
    try {
      const res = await fetch(`http://localhost:3001/articles/search?q=${query}&lang=${language}`);
      const data = await res.json();
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSearching(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-white/95 backdrop-blur-md z-[100] p-6 md:p-12 overflow-y-auto">
      <div className="editorial-container max-w-4xl relative">
        <button
          onClick={onClose}
          className="absolute -top-4 -right-4 md:top-0 md:right-0 p-4 text-primary hover:text-news-accent transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="mt-12 md:mt-24">
          <form onSubmit={handleSearch} className="relative group">
            <input
              autoFocus
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Maalmo Archives..."
              className="w-full bg-transparent border-b-4 border-news-border text-4xl md:text-6xl font-black text-primary placeholder:text-gray-100 focus:outline-none focus:border-primary transition-all pb-8"
            />
            <button type="submit" className="absolute right-0 bottom-8 text-primary group-hover:text-news-accent transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 md:h-12 md:w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </form>

          <div className="mt-16">
            {isSearching ? (
              <div className="flex items-center gap-4 text-xs font-black uppercase tracking-[0.3em] text-gray-300">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-news-accent"></div>
                Searching the newsroom...
              </div>
            ) : results.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {results.map((article) => (
                  <Link
                    key={article.id}
                    href={`/article/${article.slug}`}
                    onClick={onClose}
                    className="group border-b border-news-border pb-8 block"
                  >
                    <span className="text-[10px] font-black text-news-accent uppercase mb-2 block tracking-widest">Verified Result</span>
                    <h3 className="text-2xl font-serif font-bold text-primary group-hover:text-news-accent transition-colors leading-tight">
                      {article.title}
                    </h3>
                    <p className="mt-4 text-xs text-gray-500 line-clamp-2 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            ) : query && !isSearching ? (
              <div className="text-center py-24">
                <p className="text-2xl font-serif italic text-gray-300">"We couldn't find any archival matches for your query."</p>
              </div>
            ) : (
              <div>
                <h4 className="text-xs font-black uppercase tracking-[0.3em] text-gray-400 mb-8">Trending Topics</h4>
                <div className="flex flex-wrap gap-4">
                  {['Somalia Election', 'East Africa Trade', 'Tech Innovation', 'Health Reform'].map(tag => (
                    <button
                      key={tag}
                      onClick={() => setQuery(tag)}
                      className="px-6 py-2 border border-news-border text-[10px] font-black uppercase tracking-widest hover:bg-primary hover:text-white transition-all"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchOverlay;
