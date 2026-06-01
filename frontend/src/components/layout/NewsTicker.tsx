"use client";
import React from 'react';
import { useLanguage } from '@/context/LanguageContext';

const NewsTicker = ({ news }: { news: string[] }) => {
  const { t } = useLanguage();

  return (
    <div className="bg-news-accent text-white py-2 overflow-hidden border-b border-white/10">
      <div className="editorial-container flex items-center">
        <div className="bg-white text-news-accent text-[9px] font-black px-2 py-0.5 mr-4 shrink-0 uppercase tracking-tighter">
          {t('breakingNews')}
        </div>
        <div className="relative overflow-hidden w-full whitespace-nowrap">
          <div className="inline-block animate-marquee hover:pause whitespace-nowrap">
            {news.map((item, index) => (
              <span key={index} className="mx-8 text-[11px] font-bold uppercase tracking-wider">
                • {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsTicker;
