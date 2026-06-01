"use client";
import React, { useState } from 'react';

const ContactPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In production, this would send to backend API
        console.log('Contact form submitted:', formData);
        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setFormData({ name: '', email: '', subject: '', message: '' });
        }, 3000);
    };

    return (
        <div className="bg-white min-h-screen pb-24">
            <header className="py-20 bg-primary text-white border-b border-news-border">
                <div className="editorial-container max-w-4xl text-center">
                    <span className="text-news-accent font-black text-xs uppercase tracking-[0.3em] mb-4 inline-block">
                        Get In Touch
                    </span>
                    <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">
                        Contact Us
                    </h1>
                </div>
            </header>

            <div className="editorial-container max-w-3xl py-16">
                <div className="prose prose-news max-w-none text-gray-800 leading-relaxed font-inter">
                    <h2 className="text-3xl font-black text-primary mb-8 tracking-tight">We Want to Hear From You</h2>
                    <p className="text-xl font-serif italic text-gray-600 mb-12 border-l-4 border-news-accent pl-6">
                        Whether you have a news tip, editorial concern, or general inquiry, our team is here to help.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                        <div className="bg-news-gray p-6 border border-news-border rounded-sm">
                            <h3 className="text-sm font-black uppercase tracking-widest text-primary mb-2">Editorial</h3>
                            <p className="text-xs text-gray-600 mb-2">For editorial inquiries, story pitches, and corrections:</p>
                            <a href="mailto:editorial@maalmo.news" className="text-news-accent font-bold text-sm">
                                editorial@maalmo.news
                            </a>
                        </div>
                        <div className="bg-news-gray p-6 border border-news-border rounded-sm">
                            <h3 className="text-sm font-black uppercase tracking-widest text-primary mb-2">General Inquiries</h3>
                            <p className="text-xs text-gray-600 mb-2">For general questions and information:</p>
                            <a href="mailto:info@maalmo.news" className="text-news-accent font-bold text-sm">
                                info@maalmo.news
                            </a>
                        </div>
                        <div className="bg-news-gray p-6 border border-news-border rounded-sm">
                            <h3 className="text-sm font-black uppercase tracking-widest text-primary mb-2">Press & Media</h3>
                            <p className="text-xs text-gray-600 mb-2">For media partnerships and press inquiries:</p>
                            <a href="mailto:press@maalmo.news" className="text-news-accent font-bold text-sm">
                                press@maalmo.news
                            </a>
                        </div>
                        <div className="bg-news-gray p-6 border border-news-border rounded-sm">
                            <h3 className="text-sm font-black uppercase tracking-widest text-primary mb-2">Corrections</h3>
                            <p className="text-xs text-gray-600 mb-2">To report factual errors:</p>
                            <a href="mailto:integrity@maalmo.news" className="text-news-accent font-bold text-sm">
                                integrity@maalmo.news
                            </a>
                        </div>
                    </div>

                    <div className="bg-news-gray p-10 border border-news-border rounded-sm">
                        <h3 className="text-xl font-black uppercase tracking-widest text-primary mb-6">Send Us a Message</h3>
                        
                        {submitted ? (
                            <div className="bg-green-100 border border-green-500 text-green-700 p-4 rounded-lg mb-6">
                                Thank you for your message. We'll get back to you soon.
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-xs font-black uppercase tracking-widest text-gray-700 mb-2">
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-3 border border-news-border rounded-lg focus:outline-none focus:ring-2 focus:ring-news-accent"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-xs font-black uppercase tracking-widest text-gray-700 mb-2">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full px-4 py-3 border border-news-border rounded-lg focus:outline-none focus:ring-2 focus:ring-news-accent"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="subject" className="block text-xs font-black uppercase tracking-widest text-gray-700 mb-2">
                                        Subject
                                    </label>
                                    <input
                                        type="text"
                                        id="subject"
                                        required
                                        value={formData.subject}
                                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                        className="w-full px-4 py-3 border border-news-border rounded-lg focus:outline-none focus:ring-2 focus:ring-news-accent"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-xs font-black uppercase tracking-widest text-gray-700 mb-2">
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        required
                                        rows={6}
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        className="w-full px-4 py-3 border border-news-border rounded-lg focus:outline-none focus:ring-2 focus:ring-news-accent"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-news-accent text-white px-6 py-4 font-black uppercase tracking-widest hover:bg-primary transition-colors"
                                >
                                    Send Message
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;

