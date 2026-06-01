import React from 'react';

const EditorialPolicy = () => {
    return (
        <div className="bg-white min-h-screen pb-24">
            <header className="py-20 bg-news-gray border-b border-news-border">
                <div className="editorial-container max-w-4xl text-center">
                    <span className="text-news-accent font-black text-xs uppercase tracking-[0.3em] mb-4 inline-block">
                        Governance & Ethics
                    </span>
                    <h1 className="text-5xl md:text-7xl font-black text-primary uppercase tracking-tighter">
                        Editorial Policy
                    </h1>
                </div>
            </header>

            <div className="editorial-container max-w-3xl py-16">
                <div className="prose prose-news max-w-none text-gray-800 leading-relaxed font-inter">
                    <h2 className="text-3xl font-black text-primary mb-8 tracking-tight">Our Mission</h2>
                    <p className="text-xl font-serif italic text-gray-600 mb-12 border-l-4 border-news-border pl-6">
                        Maalmo News is committed to the pursuit of truth, serving as a beacon of impartial journalism in Somalia and the wider international theater.
                    </p>

                    <h3 className="text-xl font-black uppercase tracking-widest text-primary mb-4">1. Independence and Impartiality</h3>
                    <p className="mb-8">
                        Our journalists operate with complete editorial independence. We are not beholden to political interests, corporate donors, or external pressure groups.
                        All reports are subjected to multi-stage editorial review to ensure balance and objectivity.
                    </p>

                    <h3 className="text-xl font-black uppercase tracking-widest text-primary mb-4">2. The Editorial Workflow</h3>
                    <p className="mb-4">
                        Every story published on Maalmo News undergoes a rigorous 10-stage verification process:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 mb-8 text-sm">
                        <li>Fact Verification by independent desks.</li>
                        <li>Legal and Ethics review for sensitive reporting.</li>
                        <li>Senior Editorial approval for lead stories.</li>
                        <li>Cross-referencing of primary sources.</li>
                    </ul>

                    <h3 className="text-xl font-black uppercase tracking-widest text-primary mb-4">3. News vs. Opinion</h3>
                    <p className="mb-8 font-bold text-news-accent">
                        We maintain a strict separation between factual news reporting and opinion/editorial content. Opinion pieces are clearly labeled
                        and represent the views of the author, not necessarily the editorial board of Maalmo News.
                    </p>

                    <div className="bg-news-gray p-10 border border-news-border rounded-sm my-16">
                        <h4 className="text-xs font-black uppercase tracking-widest text-primary mb-4">Contact Editorial Board</h4>
                        <p className="text-xs text-gray-500 leading-relaxed mb-6">
                            If you believe a story has breached our editorial standards, please contact our transparency desk.
                        </p>
                        <span className="text-xs font-black text-news-accent">editorial@maalmo.news</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EditorialPolicy;
