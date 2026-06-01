"use client";
import React, { useEffect, useState, use } from 'react';
import WorkflowController from '@/components/cms/WorkflowController';
import HistoryTimeline from '@/components/cms/HistoryTimeline';
import RichTextEditor from '@/components/cms/RichTextEditor';
import MediaLibrary from '@/components/cms/MediaLibrary';
import Link from 'next/link';

interface Article {
    id: string;
    title: string;
    content: string;
    status: string;
    contentType: string;
    author: { name: string };
    excerpt: string;
}

export default function ArticleDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const [article, setArticle] = useState<Article | null>(null);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        fetch(`http://localhost:3001/articles/${id}`)
            .then(res => res.json())
            .then(data => {
                setArticle(data);
                setLoading(false);
            });
    }, [id]);

    const handleSaveContent = async (newContent: string) => {
        const res = await fetch(`http://localhost:3001/articles/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer <token>' },
            body: JSON.stringify({ content: newContent })
        });
        if (res.ok) {
            setArticle(prev => prev ? { ...prev, content: newContent } : null);
            setIsEditing(false);
        }
    };

    if (loading) return <div className="p-10 text-slate-500">Retrieving story from vault...</div>;
    if (!article) return <div className="p-10 text-red-500">Story not found.</div>;

    return (
        <div>
            <div className="mb-8 flex items-center gap-4">
                <Link href="/cms/articles" className="text-slate-500 hover:text-white transition-colors flex items-center gap-2 text-sm font-bold">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Back to Workspace
                </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="lg:col-span-8">
                    <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-12 rounded-3xl shadow-2xl">
                        <span className="text-news-accent text-[10px] font-black tracking-[0.3em] uppercase mb-4 block">
                            {article.contentType}
                        </span>
                        <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-8">
                            {article.title}
                        </h1>

                        <div className="flex items-center gap-6 mb-12 py-6 border-y border-slate-800">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-slate-400">
                                    {article.author.name[0]}
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-white">{article.author.name}</p>
                                    <p className="text-[10px] text-slate-500">Staff Writer</p>
                                </div>
                            </div>
                        </div>

                        <div className="prose prose-invert max-w-none text-slate-300 leading-relaxed font-inter">
                            <p className="text-xl font-medium text-slate-200 mb-8 border-l-2 border-news-accent pl-6 italic">
                                {article.excerpt}
                            </p>

                            {isEditing ? (
                                <div className="space-y-12">
                                    <RichTextEditor
                                        articleId={article.id}
                                        initialContent={article.content}
                                        onSave={handleSaveContent}
                                    />
                                    <MediaLibrary onSelect={(media) => console.log('Selected media:', media)} />
                                </div>
                            ) : (
                                <div dangerouslySetInnerHTML={{ __html: article.content.replace(/\n/g, '<br/>') }} />
                            )}
                        </div>

                        {!isEditing && (
                            <div className="mt-16 pt-8 border-t border-slate-800 flex justify-end">
                                <button
                                    onClick={() => setIsEditing(true)}
                                    className="bg-slate-800 text-slate-300 px-6 py-2 rounded-lg text-xs font-bold hover:bg-slate-700 transition-all"
                                >
                                    Edit Content
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                <div className="lg:col-span-4 space-y-8">
                    <WorkflowController
                        articleId={article.id}
                        currentStatus={article.status}
                        onStatusChange={(status) => setArticle({ ...article, status })}
                    />
                    <HistoryTimeline articleId={article.id} />
                </div>
            </div>
        </div>
    );
}
