"use client";
export const dynamic = 'force-dynamic';
import React, { useEffect, useState } from 'react';
import Link from "next/link";
import { useLanguage } from '@/context/LanguageContext';

interface Article {
  id: string;
  title: string;
  excerpt: string;
  slug: string;
  author: { name: string };
  category: { name: string };
  contentType: 'NEWS' | 'ANALYSIS' | 'OPINION' | 'INVESTIGATION' | 'EXPLAINER' | 'MULTIMEDIA';
}

export default function Home() {
  const { t } = useLanguage();
  const [highlights, setHighlights] = useState<{
    mainFocus: Article | null;
    analysis: Article[];
    opinions: Article[];
  }>({ mainFocus: null, analysis: [], opinions: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchHighlights = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch('http://localhost:3001/articles/highlights', {
          // Add timeout
          signal: AbortSignal.timeout(5000),
        });
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        const data = await response.json();
        setHighlights(data);
      } catch (err: any) {
        console.error("Failed to fetch highlights", err);
        
        // Check if it's a network error (backend not running)
        if (err.name === 'TypeError' || err.message.includes('fetch') || err.message.includes('Failed to fetch')) {
          setError('Backend server is not running. Please start the backend server on port 3001.');
        } else if (err.name === 'AbortError') {
          setError('Request timed out. Please check if the backend server is running.');
        } else {
          setError(err.message || 'Failed to load content. Please try again later.');
        }
        
        // Set empty state on error to prevent UI crashes
        setHighlights({ mainFocus: null, analysis: [], opinions: [] });
      } finally {
        setLoading(false);
      }
    };
    fetchHighlights();
  }, []);

  return (
    <div className="bg-white">
      {/* Editorial Header / Ticker Space */}
      <div className="border-b border-news-border py-4">
        <div className="editorial-container text-center text-primary">
          <span className="text-news-accent font-black text-xs uppercase tracking-[0.25em]">
            {t('breakingNews')}
          </span>
          <h1 className="mt-4 text-primary text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-none mb-2">
            MAALMO NEWS<span className="text-news-accent">.</span>
          </h1>
          <div className="flex justify-center items-center gap-4 text-gray-400 font-bold text-[10px] uppercase tracking-[0.4em]">
            <span>Mogadishu</span>
            <span className="w-1.5 h-1.5 bg-news-border rounded-full"></span>
            <span>London</span>
            <span className="w-1.5 h-1.5 bg-news-border rounded-full"></span>
            <span> {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
          </div>
        </div>
      </div>

      {error && (
        <div className="editorial-container py-8">
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-yellow-700 font-bold">{error}</p>
                <p className="mt-2 text-xs text-yellow-600">
                  To start the backend: <code className="bg-yellow-100 px-2 py-1 rounded">cd backend && npm run start:dev</code>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {loading && !error && (
        <div className="editorial-container py-12">
          <div className="text-center text-gray-500">
            <p>Loading content...</p>
          </div>
        </div>
      )}

      <div className="editorial-container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">

          {/* COLUMN 1: LEFT (Analysis) */}
          <div className="lg:col-span-3 border-r border-news-border pr-8 hidden lg:block">
            <h2 className="text-xs font-black uppercase tracking-widest text-news-accent mb-8 border-b-2 border-news-accent pb-2 inline-block">
              Analysis
            </h2>
            <div className="space-y-10">
              {highlights.analysis.map((article) => (
                <div key={article.id} className="group">
                  <span className="text-[10px] font-black text-news-accent uppercase mb-2 block tracking-widest">
                    {article.contentType}
                  </span>
                  <Link href={`/article/${article.slug}`} className="block">
                    <h3 className="text-xl leading-[1.15] font-serif font-bold group-hover:text-news-accent transition-colors cursor-pointer">
                      {article.title}
                    </h3>
                  </Link>
                  <p className="mt-3 text-sm text-gray-500 line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-gray-100 border border-news-border flex items-center justify-center text-[8px] font-black uppercase">
                      {article.author?.name[0]}
                    </div>
                    <span className="text-[10px] font-bold text-gray-900">{article.author?.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* COLUMN 2: CENTER (Main Story / Hero) */}
          <div className="lg:col-span-6">
            {highlights.mainFocus && (
              <article className="group mb-16">
                <div className="relative aspect-[16/10] overflow-hidden mb-8 bg-gray-50 border border-news-border">
                  {/* Image Placeholder with cinematic overlay */}
                  <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                    <span className="text-gray-300 font-serif italic text-4xl">Maalmo News Visual</span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                    <span className="bg-news-accent text-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest inline-block">
                      Lead Story
                    </span>
                  </div>
                </div>
                <Link href={`/article/${highlights.mainFocus.slug}`}>
                  <h2 className="text-4xl md:text-5xl lg:text-7xl leading-[1] font-black tracking-tighter group-hover:text-news-accent transition-colors cursor-pointer mb-6">
                    {highlights.mainFocus.title}
                  </h2>
                </Link>
                <div className="flex items-center gap-4 mb-6 italic text-gray-400 text-sm">
                  <div className="h-px bg-news-border flex-grow"></div>
                  <span>Editorial by Board</span>
                  <div className="h-px bg-news-border flex-grow"></div>
                </div>
                <p className="text-xl text-gray-700 leading-relaxed font-inter font-light">
                  {highlights.mainFocus.excerpt}
                </p>
                <Link href={`/article/${highlights.mainFocus.slug}`} className="mt-8 inline-block border-2 border-primary text-primary px-8 py-3 text-xs font-black uppercase tracking-widest hover:bg-primary hover:text-white transition-all">
                  Read Full Editorial
                </Link>
              </article>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-news-border pt-12">
              <div className="col-span-full">
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-8 flex items-center gap-4">
                  <span className="shrink-0">More in Focus</span>
                  <span className="h-px bg-news-border w-full"></span>
                </h4>
              </div>
              {[1, 2].map((i) => (
                <div key={i} className="group">
                  <div className="aspect-[3/2] bg-gray-50 border border-news-border mb-4 grayscale hover:grayscale-0 transition-all duration-500"></div>
                  <span className="text-[10px] font-black text-news-accent uppercase mb-2 block tracking-widest">Global Economy</span>
                  <h3 className="text-2xl leading-tight font-serif font-bold group-hover:text-news-accent transition-colors cursor-pointer">
                    Resilient Markets: How local businesses are adapting.
                  </h3>
                </div>
              ))}
            </div>
          </div>

          {/* COLUMN 3: RIGHT (Opinion) */}
          <div className="lg:col-span-3 lg:pl-8 lg:border-l lg:border-news-border">
            <h2 className="text-xs font-black uppercase tracking-widest text-primary mb-8 border-b-2 border-primary pb-2 inline-block">
              The Opinion Column
            </h2>
            <div className="space-y-12">
              {highlights.opinions.map((article) => (
                <div key={article.id} className="relative pb-10 border-b border-news-border last:border-0 group">
                  <div className="flex flex-col">
                    <span className="italic text-news-accent/20 text-6xl font-serif absolute -top-4 -left-2 select-none">"</span>
                    <Link href={`/article/${article.slug}`}>
                      <h3 className="text-2xl font-serif italic font-medium leading-snug pl-6 text-gray-800 group-hover:text-news-accent transition-colors">
                        {article.title}
                      </h3>
                    </Link>
                    <div className="mt-6 flex items-center gap-4 pl-6">
                      <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-[10px] font-bold text-white shadow-lg overflow-hidden">
                        {article.author?.name[0]}
                      </div>
                      <div>
                        <span className="text-xs font-black block text-primary">{article.author?.name}</span>
                        <span className="text-[9px] text-gray-400 block uppercase tracking-widest">Maalmo Contributor</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Newsletter Callout */}
            <div className="mt-16 bg-primary text-white p-8 rounded-sm">
              <h4 className="text-lg font-serif italic mb-4">The Morning Briefing</h4>
              <p className="text-xs text-gray-300 leading-relaxed mb-6">
                Get the stories that matter delivered to your inbox every single morning.
              </p>
              <input type="text" placeholder="Email Address" className="w-full bg-white/10 border border-white/20 p-3 text-xs mb-4 rounded focus:outline-none focus:bg-white/20" />
              <button className="w-full bg-news-accent py-3 text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-news-accent transition-colors">
                Subscribe
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
