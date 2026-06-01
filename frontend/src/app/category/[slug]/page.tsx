"use client";
export const dynamic = 'force-dynamic';
import React, { useEffect, useState, use } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

const CategoryPage = ({ params: paramsPromise }: { params: Promise<{ slug: string }> }) => {
    const { t } = useLanguage();
    const params = use(paramsPromise);
    const [articles, setArticles] = useState<any[]>([]);
    const categoryName = params.slug.charAt(0).toUpperCase() + params.slug.slice(1).replace('-', ' ');

    useEffect(() => {
        fetch(`http://localhost:3001/articles?cat=${params.slug}&limit=12`)
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) setArticles(data);
            })
            .catch(err => console.error("Failed to fetch category articles", err));
    }, [params.slug]);

    return (
        <div className="bg-white min-h-screen">
            {/* Editorial Category Header */}
            <div className="border-b border-news-border py-12 bg-news-gray">
                <div className="editorial-container">
                    <div className="flex flex-col items-center md:items-start">
                        <span className="text-news-accent font-black text-xs uppercase tracking-[0.3em] mb-4">
                            Category Archive
                        </span>
                        <h1 className="text-5xl md:text-7xl font-black text-primary uppercase tracking-tighter">
                            {categoryName}
                        </h1>
                        <div className="mt-6 flex items-center gap-4 text-gray-400 font-bold text-[10px] uppercase tracking-widest">
                            <span>{articles.length} Published Stories</span>
                            <span className="w-1.5 h-1.5 bg-news-border rounded-full"></span>
                            <span>Sorted by Latest</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="editorial-container py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-12">
                    {articles.length > 0 ? (
                        articles.map((article) => (
                            <Link href={`/article/${article.slug}`} key={article.id} className="group flex flex-col">
                                <div className="aspect-[16/10] bg-gray-50 border border-news-border overflow-hidden mb-6 relative">
                                    <div className="w-full h-full bg-gray-100 flex items-center justify-center grayscale group-hover:grayscale-0 transition-all duration-700">
                                        <span className="text-gray-300 font-serif italic text-2xl uppercase opacity-40">Maalmo News</span>
                                    </div>
                                </div>

                                <h2 className="text-2xl md:text-3xl font-serif font-bold leading-tight text-primary group-hover:text-news-accent transition-colors mb-4">
                                    {article.title}
                                </h2>

                                <p className="text-sm text-gray-500 line-clamp-3 leading-relaxed mb-6 font-inter">
                                    {article.excerpt}
                                </p>

                                <div className="mt-auto pt-6 border-t border-news-border flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="w-6 h-6 rounded-full bg-news-accent/10 flex items-center justify-center text-[8px] font-black text-news-accent">
                                            {article.author?.name ? article.author.name[0] : 'M'}
                                        </div>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-900">
                                            {article.author?.name || 'Maalmo Staff'}
                                        </span>
                                    </div>
                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                                        {new Date(article.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                            </Link>
                        ))
                    ) : (
                        // Placeholder/Skeleton
                        [1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i} className="animate-pulse">
                                <div className="aspect-[16/10] bg-gray-100 mb-6"></div>
                                <div className="h-4 bg-gray-100 w-3/4 mb-4"></div>
                                <div className="h-4 bg-gray-100 w-full mb-2"></div>
                                <div className="h-4 bg-gray-100 w-full"></div>
                            </div>
                        ))
                    )}
                </div>

                {/* Editorial Pagination */}
                <div className="mt-24 pt-12 border-t border-news-border flex justify-between items-center">
                    <button className="text-xs font-black uppercase tracking-widest text-gray-400 hover:text-primary transition-colors flex items-center gap-2 group">
                        <span className="group-hover:-translate-x-1 transition-transform">←</span> Older Stories
                    </button>
                    <div className="flex gap-4 text-xs font-black">
                        <span className="px-3 py-1 border-b-2 border-primary">01</span>
                        <span className="px-3 py-1 text-gray-300 hover:text-primary cursor-pointer">02</span>
                        <span className="px-3 py-1 text-gray-300 hover:text-primary cursor-pointer">03</span>
                    </div>
                    <button className="text-xs font-black uppercase tracking-widest text-gray-400 hover:text-primary transition-colors flex items-center gap-2 group">
                        Newer Stories <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CategoryPage;
