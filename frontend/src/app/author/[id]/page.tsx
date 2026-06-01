"use client";
import React, { useEffect, useState, use } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import Link from 'next/link';

const AuthorPage = ({ params: paramsPromise }: { params: Promise<{ id: string }> }) => {
    const { t } = useLanguage();
    const params = use(paramsPromise);
    const [author, setAuthor] = useState<any>(null);

    useEffect(() => {
        fetch(`http://localhost:3001/authors/${params.id}`)
            .then(res => res.json())
            .then(data => setAuthor(data))
            .catch(err => console.error("Failed to fetch author", err));
    }, [params.id]);

    if (!author) return <div className="min-h-screen bg-white" />;

    return (
        <div className="bg-white min-h-screen">
            <div className="border-b border-news-border py-20 bg-news-gray">
                <div className="editorial-container">
                    <div className="flex flex-col md:flex-row gap-12 items-center md:items-start text-center md:text-left">
                        <div className="w-40 h-40 rounded-full bg-primary flex items-center justify-center text-white text-6xl font-black italic border-4 border-white shadow-xl flex-shrink-0">
                            {author.name ? author.name[0] : 'A'}
                        </div>
                        <div className="max-w-2xl">
                            <span className="text-news-accent font-black text-xs uppercase tracking-[0.3em] mb-4 inline-block">
                                Maalmo Correspondent
                            </span>
                            <h1 className="text-5xl md:text-7xl font-black text-primary uppercase tracking-tighter mb-6">
                                {author.name}
                            </h1>
                            <p className="text-xl text-gray-600 font-serif italic leading-relaxed">
                                {author.bio || "No biography available."}
                            </p>
                            <div className="mt-8 flex gap-6 justify-center md:justify-start">
                                <div className="text-center">
                                    <span className="block text-2xl font-black text-primary">{author.articles?.length || 0}</span>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Published Works</span>
                                </div>
                                <div className="w-px bg-news-border h-10"></div>
                                <div className="text-center">
                                    <span className="block text-2xl font-black text-primary">Dec 2025</span>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Joined Maalmo</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="editorial-container py-16">
                <h2 className="text-xs font-black uppercase tracking-[0.4em] text-gray-400 mb-12 flex items-center gap-6">
                    <span className="shrink-0">Recent Contributions</span>
                    <span className="h-px bg-news-border w-full"></span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {author.articles?.map((article: any) => (
                        <Link key={article.id} href={`/article/${article.slug}`} className="group border-b border-news-border pb-12 hover:bg-news-gray/30 transition-colors p-4 -m-4 rounded-sm">
                            <span className="text-[10px] font-black text-news-accent uppercase mb-3 block tracking-widest">Archive</span>
                            <h3 className="text-3xl font-serif font-bold leading-tight text-primary group-hover:text-news-accent transition-colors mb-4">
                                {article.title}
                            </h3>
                            <p className="text-sm text-gray-500 line-clamp-2 mb-6 leading-relaxed">
                                {article.excerpt}
                            </p>
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                                Published: {new Date(article.createdAt).toLocaleDateString()}
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AuthorPage;
