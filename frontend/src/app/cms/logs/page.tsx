"use client";
import React, { useEffect, useState } from 'react';

interface AuditLog {
    id: string;
    action: string;
    targetId: string;
    timestamp: string;
    ipAddress: string;
    user: { name: string; role: string };
    payload: any;
}

const AuditLogsPage = () => {
    const [logs, setLogs] = useState<AuditLog[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // In a real app, this would be a GET /audit-logs endpoint
        // For now, we simulate with a fetch to articles and mapping (mocking)
        fetch('http://localhost:3001/articles?limit=10&status=ALL')
            .then(res => res.json())
            .then(data => {
                // Mock audit data based on existing articles
                const mockLogs = data.map((a: any, i: number) => ({
                    id: `log-${i}`,
                    action: 'ARTICLE_STATUS_CHANGE',
                    targetId: a.id,
                    timestamp: a.updatedAt,
                    ipAddress: '192.168.1.45',
                    user: { name: a.author.name, role: 'EDITOR' },
                    payload: { from: 'DRAFT', to: a.status }
                }));
                setLogs(mockLogs);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    return (
        <div>
            <div className="mb-12">
                <h1 className="text-3xl font-black tracking-tight">System Audit logs</h1>
                <p className="text-slate-400 mt-2">Immutable trail of all editorial and administrative actions.</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl overflow-hidden">
                <table className="w-full text-left font-mono">
                    <thead>
                        <tr className="border-b border-slate-800 bg-slate-900/50">
                            <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500">Timestamp</th>
                            <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500">User / Role</th>
                            <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500">Action</th>
                            <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500">Target</th>
                            <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500">IP Address</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 text-[11px]">
                        {loading ? (
                            <tr><td colSpan={5} className="px-8 py-12 text-center text-slate-500">Retrieving secure logs...</td></tr>
                        ) : logs.map((log) => (
                            <tr key={log.id} className="hover:bg-slate-800/30 transition-colors">
                                <td className="px-8 py-4 text-slate-400">{new Date(log.timestamp).toLocaleString()}</td>
                                <td className="px-8 py-4">
                                    <span className="font-bold text-white">{log.user.name}</span>
                                    <span className="ml-2 text-[9px] px-1 bg-slate-800 rounded text-slate-500">{log.user.role}</span>
                                </td>
                                <td className="px-8 py-4">
                                    <span className="bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">
                                        {log.action}
                                    </span>
                                </td>
                                <td className="px-8 py-4 text-slate-500 truncate max-w-[150px]">{log.targetId}</td>
                                <td className="px-8 py-4 text-slate-600 italic">{log.ipAddress}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AuditLogsPage;
