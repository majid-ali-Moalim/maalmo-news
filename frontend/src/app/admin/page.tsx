import React from 'react';
import Link from 'next/link';

const AdminDashboard = () => {
    const stats = [
        { label: 'Total Articles', value: '1,284', trend: '+12%' },
        { label: 'Total Views', value: '45.2k', trend: '+18%' },
        { label: 'Active Drafts', value: '24', trend: '-2' },
    ];

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className="w-64 bg-primary-dark text-white p-6 hidden md:block">
                <h2 className="text-2xl font-bold mb-10 tracking-tighter">MAALMO<span className="text-secondary-light">.</span></h2>
                <nav className="space-y-2">
                    {['Dashboard', 'Articles', 'Media', 'Categories', 'Team', 'Settings'].map(item => (
                        <Link
                            key={item}
                            href="#"
                            className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${item === 'Dashboard' ? 'bg-secondary text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                        >
                            {item}
                        </Link>
                    ))}
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                <header className="bg-white border-b border-gray-200 h-20 flex items-center justify-between px-8">
                    <h1 className="text-xl font-bold text-gray-900">Agency Dashboard</h1>
                    <div className="flex items-center space-x-4">
                        <Link href="/admin/new-article" className="bg-primary text-white px-6 py-2 rounded-lg text-sm font-bold hover:bg-primary-dark transition-colors">
                            New Article
                        </Link>
                        <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                    </div>
                </header>

                <div className="p-8">
                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                        {stats.map(stat => (
                            <div key={stat.label} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">{stat.label}</p>
                                <div className="flex items-end space-x-2">
                                    <span className="text-3xl font-black text-gray-900">{stat.value}</span>
                                    <span className={`text-xs font-bold ${stat.trend.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>{stat.trend}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Recent Articles Table */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="px-8 py-6 border-b border-gray-50 flex justify-between items-center">
                            <h3 className="font-bold text-gray-900">Recent Content</h3>
                            <button className="text-xs font-bold text-secondary uppercase tracking-widest">View Archives</button>
                        </div>
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-50/50">
                                    {['Article', 'Status', 'Language', 'Views', 'Actions'].map(header => (
                                        <th key={header} className="px-8 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">{header}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {[1, 2, 3, 4, 5].map(row => (
                                    <tr key={row} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-8 py-4">
                                            <p className="text-sm font-bold text-gray-900">International Summit on Climate Resilience 2026</p>
                                            <p className="text-[10px] text-gray-400">Politics • Dec 26, 2025</p>
                                        </td>
                                        <td className="px-8 py-4">
                                            <span className="px-3 py-1 bg-green-100 text-green-700 text-[10px] font-bold uppercase rounded-full">Published</span>
                                        </td>
                                        <td className="px-8 py-4 text-xs font-medium text-gray-600">Somali</td>
                                        <td className="px-8 py-4 text-xs font-bold text-gray-900">1,204</td>
                                        <td className="px-8 py-4">
                                            <button className="text-primary hover:text-primary-dark font-bold text-xs uppercase mr-4">Edit</button>
                                            <button className="text-gray-300 hover:text-red-500 font-bold text-xs uppercase">Delete</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
