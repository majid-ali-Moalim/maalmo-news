import React from 'react';
import Link from 'next/link';

const AboutPage = () => {
    return (
        <div className="bg-white min-h-screen pb-24">
            <header className="py-20 bg-primary text-white border-b border-news-border">
                <div className="editorial-container max-w-4xl text-center">
                    <span className="text-news-accent font-black text-xs uppercase tracking-[0.3em] mb-4 inline-block">
                        Our Story
                    </span>
                    <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">
                        About Maalmo News
                    </h1>
                </div>
            </header>

            <div className="editorial-container max-w-3xl py-16">
                <div className="prose prose-news max-w-none text-gray-800 leading-relaxed font-inter">
                    <h2 className="text-3xl font-black text-primary mb-8 tracking-tight">Who We Are</h2>
                    <p className="text-xl font-serif italic text-gray-600 mb-12 border-l-4 border-news-accent pl-6">
                        Maalmo News is a professional digital news agency committed to delivering accurate, 
                        impartial, and impactful journalism to Somali-speaking communities and international audiences.
                    </p>

                    <h3 className="text-xl font-black uppercase tracking-widest text-primary mb-4">Our Mission</h3>
                    <p className="mb-8">
                        We are dedicated to the highest standards of journalistic integrity, providing comprehensive 
                        coverage of local news, world events, politics, business, technology, health, and analysis. 
                        Our mission is to inform, educate, and empower our readers with trustworthy news and insightful 
                        perspectives.
                    </p>

                    <h3 className="text-xl font-black uppercase tracking-widest text-primary mb-4">Editorial Excellence</h3>
                    <p className="mb-4">
                        Every article published on Maalmo News undergoes a rigorous editorial workflow:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 mb-8 text-sm">
                        <li>Initial draft by our journalists</li>
                        <li>Editorial review and fact-checking</li>
                        <li>Final approval by Editor-in-Chief</li>
                        <li>Complete audit trail for accountability</li>
                    </ul>

                    <h3 className="text-xl font-black uppercase tracking-widest text-primary mb-4">Bilingual Coverage</h3>
                    <p className="mb-8">
                        We publish in both Somali and English, ensuring our content reaches diverse audiences 
                        while maintaining cultural authenticity and linguistic precision.
                    </p>

                    <h3 className="text-xl font-black uppercase tracking-widest text-primary mb-4">Our Values</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                        <div className="bg-news-gray p-6 border border-news-border rounded-sm">
                            <h4 className="text-sm font-black uppercase tracking-widest text-primary mb-2">Accuracy</h4>
                            <p className="text-xs text-gray-600">We verify facts before publication and correct errors transparently.</p>
                        </div>
                        <div className="bg-news-gray p-6 border border-news-border rounded-sm">
                            <h4 className="text-sm font-black uppercase tracking-widest text-primary mb-2">Independence</h4>
                            <p className="text-xs text-gray-600">We operate free from political or commercial influence.</p>
                        </div>
                        <div className="bg-news-gray p-6 border border-news-border rounded-sm">
                            <h4 className="text-sm font-black uppercase tracking-widest text-primary mb-2">Accountability</h4>
                            <p className="text-xs text-gray-600">Every editorial decision is logged and auditable.</p>
                        </div>
                        <div className="bg-news-gray p-6 border border-news-border rounded-sm">
                            <h4 className="text-sm font-black uppercase tracking-widest text-primary mb-2">Transparency</h4>
                            <p className="text-xs text-gray-600">We clearly separate news, analysis, and opinion content.</p>
                        </div>
                    </div>

                    <div className="bg-news-gray p-10 border border-news-border rounded-sm my-16">
                        <h4 className="text-xs font-black uppercase tracking-widest text-primary mb-4">Learn More</h4>
                        <div className="space-y-4 text-sm">
                            <Link href="/editorial-policy" className="block text-news-accent hover:text-primary font-bold">
                                → Read our Editorial Policy
                            </Link>
                            <Link href="/corrections" className="block text-news-accent hover:text-primary font-bold">
                                → View our Corrections Policy
                            </Link>
                            <Link href="/contact" className="block text-news-accent hover:text-primary font-bold">
                                → Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;

