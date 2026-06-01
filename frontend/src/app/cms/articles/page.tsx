"use client";
import React, { useEffect, useState } from 'react';
import StatusBadge from '@/components/cms/StatusBadge';
import Link from 'next/link';

interface Article {
    id: string;
    title: string;
    status: string;
    contentType: string;
    author: { name: string };
    updatedAt: string;
}

const ArticlesWorkspace = () => {
    const [articles, setArticles] = useState<Article[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:3001/articles?limit=50&status=ALL')
            .then(res => res.json())
            .then(data => {
                setArticles(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    return (
        <div>
            <div className="flex justify-between items-end mb-12">
                <div>
                    <h1 className="text-3xl font-black tracking-tight">Articles Workspace</h1>
                    <p className="text-slate-400 mt-2">Manage the lifecycle of Maalmo News content.</p>
                </div>
                <button className="bg-news-accent text-white px-6 py-3 rounded-lg text-sm font-black uppercase tracking-widest hover:opacity-90 transition-all">
                    New Story Pitch
                </button>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-slate-800 bg-slate-900/50">
                            <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500">Headline</th>
                            <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500">Type</th>
                            <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500">Status</th>
                            <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500">Author</th>
                            <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500">Last Update</th>
                            <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                        {loading ? (
                            <tr><td colSpan={6} className="px-8 py-12 text-center text-slate-500">Loading editorial data...</td></tr>
                        ) : articles.map((article) => (
                            <tr key={article.id} className="hover:bg-slate-800/30 transition-colors group">
                                <td className="px-8 py-5">
                                    <Link href={`/cms/articles/${article.id}`} className="font-bold text-white group-hover:text-news-accent transition-colors">
                                        {article.title}
                                    </Link>
                                </td>
                                <td className="px-8 py-5 text-xs font-medium text-slate-400 uppercase tracking-tighter">{article.contentType}</td>
                                <td className="px-8 py-5">
                                    <StatusBadge status={article.status} />
                                </td>
                                <td className="px-8 py-5">
                                    <div className="flex items-center gap-2">
                                        <div className="w-5 h-5 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[8px] font-black text-slate-400">
                                            {article.author.name[0]}
                                        </div>
                                        <span className="text-xs font-bold">{article.author.name}</span>
                                    </div>
                                </td>
                                <td className="px-8 py-5 text-xs text-slate-500">
                                    {new Date(article.updatedAt).toLocaleDateString()}
                                </td>
                                <td className="px-8 py-5 text-right">
                                    <button className="text-slate-400 hover:text-white transition-colors">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                                        </svg>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ArticlesWorkspace;
