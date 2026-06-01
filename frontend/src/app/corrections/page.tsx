import React from 'react';

const CorrectionsPolicy = () => {
    return (
        <div className="bg-white min-h-screen pb-24">
            <header className="py-20 bg-primary text-white border-b border-news-border">
                <div className="editorial-container max-w-4xl text-center">
                    <span className="text-news-accent font-black text-xs uppercase tracking-[0.3em] mb-4 inline-block">
                        Journalistic Integrity
                    </span>
                    <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">
                        Corrections & Clarifications
                    </h1>
                </div>
            </header>

            <div className="editorial-container max-w-3xl py-16">
                <div className="prose prose-news max-w-none text-gray-800 leading-relaxed font-inter">
                    <h2 className="text-3xl font-black text-primary mb-8 tracking-tight">Our Commitment to Accuracy</h2>
                    <p className="text-xl font-serif italic text-gray-600 mb-12 border-l-4 border-news-accent pl-6">
                        While we strive for perfection, we prioritize honesty when errors occur. Maalmo News is dedicated to correcting factual inaccuracies promptly and transparently.
                    </p>

                    <h3 className="text-xl font-black uppercase tracking-widest text-primary mb-4">How we handle errors</h3>
                    <p className="mb-8">
                        When a significant factual error is identified, we will update the article with the correct information and append a
                        clear, dated "Correction" note at the bottom or top of the story.
                    </p>

                    <h3 className="text-xl font-black uppercase tracking-widest text-primary mb-4">Retractions</h3>
                    <p className="mb-8">
                        In rare cases where a story fails to meet our fundamental editorial standards or contains pervasive errors, it may be
                        formally retracted. A notice of retraction will replace the content to maintain the historical record.
                    </p>

                    <div className="mt-20 pt-10 border-t border-news-border">
                        <h3 className="text-xs font-black uppercase tracking-[0.3em] text-gray-400 mb-8">Recent Corrections Archive</h3>
                        <div className="space-y-6">
                            {[1, 2].map(i => (
                                <div key={i} className="bg-news-gray p-6 border-l-4 border-news-accent">
                                    <span className="text-[10px] font-black text-news-accent uppercase block mb-2">Dec 24, 2025 • Correction</span>
                                    <p className="text-sm font-bold text-primary mb-2">Regarding: "Regional Economic Analysis"</p>
                                    <p className="text-xs text-gray-600 leading-relaxed">
                                        A previous version of this article incorrectly stated the growth percentage for Q3. The correct figure is 4.2%, not 4.8%. The text has been updated.
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-16 bg-news-gray p-10 border border-news-border rounded-sm">
                        <h4 className="text-xs font-black uppercase tracking-widest text-primary mb-4">Report an Error</h4>
                        <p className="text-xs text-gray-500 leading-relaxed mb-6">
                            If you spot a factual error, please let us know immediately.
                        </p>
                        <span className="text-xs font-black text-news-accent">integrity@maalmo.news</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CorrectionsPolicy;
