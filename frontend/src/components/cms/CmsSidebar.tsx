"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

const CmsSidebar = () => {
    const pathname = usePathname();
    const { user, logout } = useAuth();

    const links = [
        { name: 'Dashboard', href: '/cms', icon: '📊' },
        { name: 'Articles', href: '/cms/articles', icon: '📰' },
        { name: 'Drafts', href: '/cms/articles?status=DRAFT', icon: '✍️' },
        { name: 'In Review', href: '/cms/articles?status=IN_REVIEW', icon: '👁️' },
        { name: 'Approved', href: '/cms/articles?status=APPROVED', icon: '✅' },
        { name: 'Audit Logs', href: '/cms/logs', icon: '📜' },
    ];

    return (
        <aside className="w-64 bg-slate-900 text-white h-screen sticky top-0 border-r border-slate-800 flex flex-col p-6">
            <div className="mb-12">
                <h2 className="text-xl font-black tracking-tighter text-news-accent">MAALMO CMS</h2>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Editorial Control Panel</p>
            </div>

            <nav className="flex-grow space-y-2">
                {links.map((link) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${pathname === link.href
                                ? 'bg-news-accent text-white shadow-lg shadow-news-accent/20'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`}
                    >
                        <span>{link.icon}</span>
                        {link.name}
                    </Link>
                ))}
            </nav>

            {user && (
                <div className="mt-auto pt-8 border-t border-slate-800">
                    <div className="flex items-center gap-3 px-4 mb-4">
                        <div className="w-8 h-8 rounded-full bg-news-accent flex items-center justify-center text-xs font-bold">
                            {user.name?.[0] || user.email[0].toUpperCase()}
                        </div>
                        <div>
                            <p className="text-xs font-bold">{user.name || user.email}</p>
                            <p className="text-[10px] text-slate-500">{user.role.replace('_', ' ')}</p>
                        </div>
                    </div>
                    <button
                        onClick={logout}
                        className="w-full px-4 py-2 text-xs font-bold text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                    >
                        Logout
                    </button>
                </div>
            )}
        </aside>
    );
};

export default CmsSidebar;
