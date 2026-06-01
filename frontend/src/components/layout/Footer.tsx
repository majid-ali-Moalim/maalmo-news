"use client";
import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-primary-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-2xl font-bold mb-6">MAALMO<span className="text-secondary-light">.</span></h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              Leading the digital news frontier in Somalia and beyond. Professional, unbiased, and timely reporting on the stories that matter.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-secondary-light pb-2 inline-block capitalize">{t('news')}</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/category/local" className="hover:text-white transition-colors">{t('local')}</Link></li>
              <li><Link href="/category/world" className="hover:text-white transition-colors">{t('world')}</Link></li>
              <li><Link href="/category/politics" className="hover:text-white transition-colors">{t('politics')}</Link></li>
              <li><Link href="/category/business" className="hover:text-white transition-colors">{t('business')}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6 border-b-2 border-news-accent pb-2 inline-block">Governance</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/editorial-policy" className="hover:text-news-accent transition-colors">Editorial Policy</Link></li>
              <li><Link href="/corrections" className="hover:text-news-accent transition-colors">Corrections & Clarifications</Link></li>
              <li><Link href="#" className="hover:text-news-accent transition-colors">Author Attribution</Link></li>
              <li><Link href="#" className="hover:text-news-accent transition-colors">Public Trust Desk</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-secondary-light pb-2 inline-block">Newsletter</h3>
            <p className="text-sm text-gray-400 mb-4">Stay updated with our latest news.</p>
            <form className="flex flex-col space-y-2">
              <input
                type="email"
                placeholder="Your email address"
                className="bg-gray-800 border-none px-4 py-2 rounded text-sm focus:ring-2 focus:ring-secondary-light outline-none"
              />
              <button className="bg-secondary hover:bg-secondary-light transition-colors text-white py-2 rounded text-sm font-bold">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Maalmo News Agency. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <span className="hover:text-white cursor-pointer">FB</span>
            <span className="hover:text-white cursor-pointer">TW</span>
            <span className="hover:text-white cursor-pointer">IG</span>
            <span className="hover:text-white cursor-pointer">YT</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
