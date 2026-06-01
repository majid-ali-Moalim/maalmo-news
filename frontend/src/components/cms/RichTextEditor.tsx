"use client";
import React, { useEffect, useState } from 'react';

interface Props {
    initialContent: string;
    onSave: (content: string) => void;
    articleId: string;
}

const RichTextEditor = ({ initialContent, onSave, articleId }: Props) => {
    const [content, setContent] = useState(initialContent);
    const [saving, setSaving] = useState(false);

    // Auto-save to LocalStorage
    useEffect(() => {
        const saved = localStorage.getItem(`draft_${articleId}`);
        if (saved) {
            setContent(saved);
        }
    }, [articleId]);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const newContent = e.target.value;
        setContent(newContent);
        localStorage.setItem(`draft_${articleId}`, newContent);
    };

    const handleFinalSave = async () => {
        setSaving(true);
        await onSave(content);
        localStorage.removeItem(`draft_${articleId}`);
        setSaving(false);
    };

    return (
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl overflow-hidden p-8 shadow-2xl">
            <div className="flex justify-between items-center mb-8 pb-4 border-b border-slate-800">
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-500">Editorial Workspace</h3>
                <div className="flex items-center gap-4">
                    <span className="text-[10px] text-slate-600 font-bold uppercase italic">Draft Auto-saved</span>
                    <button
                        onClick={handleFinalSave}
                        disabled={saving}
                        className="bg-news-accent text-white px-5 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest hover:opacity-90 transition-all flex items-center gap-2"
                    >
                        {saving ? 'Synchronizing...' : 'Save & Sync'}
                    </button>
                </div>
            </div>

            <textarea
                value={content}
                onChange={handleChange}
                placeholder="Begin writing your narrative... Use high-impact headlines and verified storytelling."
                className="w-full min-h-[500px] bg-transparent text-slate-200 font-inter text-lg leading-relaxed outline-none resize-none border-none placeholder:text-slate-700"
            />

            <div className="mt-8 pt-6 border-t border-slate-800 flex justify-between items-center">
                <div className="flex gap-4">
                    {['BOLD', 'ITALIC', 'LINK', 'IMAGE', 'QUOTE'].map(tool => (
                        <button key={tool} className="text-[10px] font-black text-slate-500 hover:text-news-accent transition-colors uppercase tracking-widest">
                            {tool}
                        </button>
                    ))}
                </div>
                <p className="text-[10px] font-bold text-slate-600 uppercase">
                    {content.split(/\s+/).filter(Boolean).length} Words
                </p>
            </div>
        </div>
    );
};

export default RichTextEditor;
