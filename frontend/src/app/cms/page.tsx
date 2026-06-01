"use client";
import React from 'react';

const Dashboard = () => {
    return (
        <div>
            <div className="mb-12">
                <h1 className="text-3xl font-black tracking-tight">Enterprise Command Center</h1>
                <p className="text-slate-400 mt-2">Editorial health and workflow overview for Maalmo News Global.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                {[
                    { label: 'Pending Review', value: '12', color: 'blue' },
                    { label: 'Fact Check', value: '05', color: 'orange' },
                    { label: 'Legal Review', value: '01', color: 'red' },
                    { label: 'Published Today', value: '18', color: 'green' },
                ].map((stat) => (
                    <div key={stat.label} className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">{stat.label}</p>
                        <p className="text-4xl font-black text-white">{stat.value}</p>
                        <div className={`h-1 w-12 mt-4 rounded-full bg-${stat.color}-500/50`}></div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-8 rounded-2xl">
                    <h2 className="text-xl font-bold mb-6">Recent Activity</h2>
                    <div className="space-y-6">
                        {[
                            { user: 'Abdi Reporter', action: 'submited draft', target: 'Investigation into Mogadishu Port', time: '2m ago' },
                            { user: 'Sara Editor', action: 'moved story to', target: 'Fact Check', time: '15m ago' },
                            { user: 'EIC', action: 'published', target: 'Crisis in the Red Sea', time: '1h ago' },
                        ].map((activity, i) => (
                            <div key={i} className="flex gap-4 items-start">
                                <div className="w-2 h-2 rounded-full bg-news-accent mt-2"></div>
                                <div>
                                    <p className="text-sm">
                                        <span className="font-bold text-white">{activity.user}</span> {activity.action} <span className="text-news-accent font-medium italic">"{activity.target}"</span>
                                    </p>
                                    <p className="text-[10px] text-slate-500 font-bold uppercase mt-1">{activity.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-8 rounded-2xl">
                    <h2 className="text-xl font-bold mb-6">Author Performance</h2>
                    <p className="text-sm text-slate-400 italic">Global newsroom metrics visualizer placeholder.</p>
                    <div className="mt-8 aspect-video bg-slate-800/30 rounded-xl flex items-center justify-center border border-slate-700/50 border-dashed">
                        <span className="text-xs font-bold text-slate-600 uppercase tracking-tighter">Real-time Analytics Feed</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
