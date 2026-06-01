import React from 'react';
import Link from 'next/link';

const TrendingSidebar = () => {
    const trending = [
        { title: "Mogadishu Tech Summit Highlights", category: "Technology", date: "2 Hours Ago" },
        { title: "New Trade Agreement Signed with Regional Partners", category: "Politics", date: "4 Hours Ago" },
        { title: "Top 10 Somali Startups to Watch in 2026", category: "Business", date: "6 Hours Ago" },
        { title: "Cultural Heritage Project Launch", category: "Culture", date: "1 Day Ago" },
    ];

    return (
        <aside className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold mb-6 flex items-center">
                <span className="w-2 h-8 bg-secondary mr-3"></span>
                Trending Now
            </h3>

            <div className="space-y-6">
                {trending.map((item, index) => (
                    <div key={index} className="group cursor-pointer">
                        <span className="text-[10px] font-bold text-secondary uppercase tracking-widest block mb-1">
                            {item.category}
                        </span>
                        <h4 className="font-bold text-gray-900 group-hover:text-primary transition-colors leading-snug">
                            {item.title}
                        </h4>
                        <span className="text-xs text-gray-400 mt-2 block">{item.date}</span>
                        {index < trending.length - 1 && <hr className="mt-4 border-gray-50" />}
                    </div>
                ))}
            </div>

            <div className="mt-8 bg-primary-dark/5 p-6 rounded-lg border border-primary-dark/10">
                <h4 className="font-bold mb-2">Join the Conversation</h4>
                <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                    Get exclusive insights and weekly roundups delivered to your inbox.
                </p>
                <button className="w-full bg-primary-dark text-white py-2 rounded font-bold text-sm hover:bg-primary transition-colors">
                    Join Members
                </button>
            </div>
        </aside>
    );
};

export default TrendingSidebar;
