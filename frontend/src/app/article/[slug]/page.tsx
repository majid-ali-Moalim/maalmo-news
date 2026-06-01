"use client";
export const dynamic = 'force-dynamic';
import React, { useEffect, useState, use } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import Link from 'next/link';

const ArticlePage = ({ params: paramsPromise }: { params: Promise<{ slug: string }> }) => {
    const { t } = useLanguage();
    const params = use(paramsPromise);
    const [article, setArticle] = useState<any>(null);

    useEffect(() => {
        fetch(`http://localhost:3001/articles/${params.slug}`)
            .then(res => res.json())
            .then(data => setArticle(data))
            .catch(err => console.error("Failed to fetch article", err));
    }, [params.slug]);

    if (!article) return (
        <div className="min-h-screen bg-white flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-news-accent"></div>
        </div>
    );

    return (
        <article className="bg-white min-h-screen pb-24">
            {/* Editorial Article Header */}
            <header className="pt-16 pb-12 border-b border-news-border">
                <div className="editorial-container max-w-4xl">
                    <div className="flex items-center gap-4 mb-8">
                        <span className="bg-news-accent text-white px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em]">
                            {article.category?.name}
                        </span>
                        <span className="text-gray-400 text-[10px] font-black uppercase tracking-widest">
                            {new Date(article.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-primary leading-[0.95] tracking-tighter mb-10">
                        {article.title}
                    </h1>

                    <p className="text-xl md:text-2xl text-gray-500 font-serif italic border-l-4 border-news-border pl-6 mb-12 leading-relaxed">
                        {article.excerpt}
                    </p>

                    <div className="flex items-center justify-between py-6 border-t border-b border-news-border">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-black text-sm">
                                {article.author?.name ? article.author.name[0] : 'M'}
                            </div>
                            <div>
                                <p className="text-xs font-black uppercase tracking-widest text-primary">{article.author?.name || 'Maalmo Editor'}</p>
                                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">Maalmo News Correspondent</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            {/* Social Icons Placeholder */}
                            <div className="w-8 h-8 rounded-full border border-news-border flex items-center justify-center text-gray-400 hover:text-news-accent cursor-pointer transition-colors">𝕏</div>
                            <div className="w-8 h-8 rounded-full border border-news-border flex items-center justify-center text-gray-400 hover:text-news-accent cursor-pointer transition-colors">f</div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Hero Image Section */}
            <div className="editorial-container max-w-6xl mt-12 mb-16 px-0 md:px-4">
                <div className="aspect-[21/9] bg-news-gray border border-news-border relative overflow-hidden group">
                    <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                        <span className="text-gray-300 font-serif italic text-4xl opacity-50">Feature Media</span>
                    </div>
                    <div className="absolute bottom-4 left-4 bg-black/50 text-white px-3 py-1 text-[9px] font-bold uppercase tracking-widest backdrop-blur-sm">
                        Photo: Maalmo Archives / Staff
                    </div>
                </div>
                <p className="mt-4 text-[10px] text-gray-400 italic text-center uppercase tracking-widest">
                    {article.title} — Visual Representation
                </p>
            </div>

            {/* Article Body */}
            <div className="editorial-container max-w-3xl">
                <div className="prose prose-news max-w-none text-gray-800 leading-relaxed font-inter">
                    <p className="article-first-para">
                        {article.content}
                    </p>

                    <div className="my-16 flex flex-col items-center">
                        <div className="w-12 h-1 bg-news-accent mb-4"></div>
                        <p className="text-center italic font-serif text-gray-400 max-w-lg">
                            Editorial Note: Maalmo News remains committed to impartial, high-quality journalism across all regional and international theaters.
                        </p>
                    </div>

                    <p>
                        In the context of the current global shift, the editorial direction of Maalmo News represents a pivotal moment for regional media.
                        By adhering to high standards of verification and presentational excellence, we aim to bridge the gap between local narratives
                        and global understanding.
                    </p>

                    <blockquote className="my-12 p-8 bg-news-gray border-l-8 border-primary relative overflow-hidden">
                        <span className="absolute -top-4 -right-4 text-primary opacity-5 text-9xl font-serif">"</span>
                        <p className="text-2xl font-serif italic text-primary leading-snug relative z-10">
                            "The true value of a free press is its ability to hold mirrors to society while projecting light towards progress."
                        </p>
                        <footer className="mt-6 text-xs font-black uppercase tracking-widest text-gray-400">
                            — Maalmo Editorial Council
                        </footer>
                    </blockquote>

                    <p>
                        As we continue to expand our coverage, the integration of deep analysis with breaking reports will remain at the core of our
                        mission. Future updates will include multimedia integrations and interactive data journalism pieces.
                    </p>
                </div>

                {/* Footer Meta */}
                <div className="mt-20 pt-10 border-t-4 border-primary">
                    <div className="flex flex-wrap gap-3 mb-12">
                        {['Regional', 'Diplomacy', 'Journalism', 'Innovation'].map(tag => (
                            <span key={tag} className="px-4 py-2 border border-news-border text-[10px] font-black uppercase tracking-widest hover:bg-primary hover:text-white cursor-pointer transition-all">
                                #{tag}
                            </span>
                        ))}
                    </div>

                    <div className="bg-news-gray p-10 rounded-sm flex flex-col md:flex-row gap-8 items-center border border-news-border">
                        <div className="w-24 h-24 rounded-full bg-primary flex-shrink-0 flex items-center justify-center text-white text-3xl font-black italic">MN</div>
                        <div>
                            <h4 className="text-xs font-black uppercase tracking-widest text-primary mb-2">About Maalmo News</h4>
                            <p className="text-xs text-gray-500 leading-relaxed">
                                Maalmo News is a leading independent news agency dedicated to providing accurate, balanced, and insightful reporting from
                                Somalia and across the globe. Our team of experienced journalists and analysts work tirelessly to bring you stories that matter.
                            </p>
                            <Link href="/about" className="mt-4 inline-block text-[10px] font-black uppercase tracking-widest text-news-accent border-b border-news-accent pb-0.5">
                                Learn More About Our Mission
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    );
};

export default ArticlePage;
