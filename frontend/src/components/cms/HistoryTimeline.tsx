"use client";
import React, { useEffect, useState } from 'react';

interface Log {
    id: string;
    action: string;
    payload: any;
    timestamp: string;
    user: { name: string; role: string };
}

interface Revision {
    id: string;
    createdAt: string;
}

const HistoryTimeline = ({ articleId }: { articleId: string }) => {
    const [logs, setLogs] = useState<Log[]>([]);
    const [revisions, setRevisions] = useState<Revision[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [logsRes, revisionsRes] = await Promise.all([
                    fetch(`http://localhost:3001/articles/${articleId}/audit`, {
                        headers: { 'Authorization': 'Bearer <token>' }
                    }),
                    fetch(`http://localhost:3001/articles/${articleId}/revisions`, {
                        headers: { 'Authorization': 'Bearer <token>' }
                    })
                ]);

                if (logsRes.ok) setLogs(await logsRes.json());
                if (revisionsRes.ok) setRevisions(await revisionsRes.json());

                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };
        if (articleId) fetchData();
    }, [articleId]);

    return (
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-8 rounded-2xl">
            <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-500 mb-8 flex items-center gap-3">
                Editorial Trail
                <span className="h-px bg-slate-800 flex-grow"></span>
            </h3>

            {loading ? (
                <p className="text-sm text-slate-600">Loading history...</p>
            ) : (
                <div className="space-y-8">
                    {logs.map((log) => (
                        <div key={log.id} className="relative pl-8 border-l border-slate-800">
                            <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-news-accent ring-4 ring-slate-900"></div>
                            <p className="text-sm font-bold text-white">
                                {log.action.replace('_', ' ')}
                            </p>
                            <p className="text-xs text-slate-400 mt-1">
                                By <span className="text-news-accent">{log.user.name}</span> ({log.user.role.replace('_', ' ')})
                            </p>
                            <p className="text-[10px] text-slate-600 font-bold uppercase mt-2">
                                {new Date(log.timestamp).toLocaleString()}
                            </p>

                            {log.payload?.from && (
                                <div className="mt-4 flex items-center gap-2 text-[10px] font-bold">
                                    <span className="text-slate-500">{log.payload.from}</span>
                                    <span className="text-slate-700">→</span>
                                    <span className="text-news-accent">{log.payload.to}</span>
                                </div>
                            )}
                        </div>
                    ))}

                    <div className="pt-6 border-t border-slate-800">
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-4">Version Snapshots</h4>
                        {revisions.length === 0 ? (
                            <p className="text-xs text-slate-600 italic">No snapshots available for this state yet.</p>
                        ) : (
                            <div className="space-y-2">
                                {revisions.map((rev) => (
                                    <button
                                        key={rev.id}
                                        className="w-full text-left p-3 rounded-lg border border-slate-800 bg-slate-900/50 hover:bg-slate-800 transition-all group"
                                    >
                                        <div className="flex justify-between items-center">
                                            <span className="text-xs font-bold text-slate-300 group-hover:text-news-accent transition-colors">
                                                Snapshot: {rev.id.substring(0, 8)}
                                            </span>
                                            <span className="text-[10px] text-slate-500">
                                                {new Date(rev.createdAt).toLocaleTimeString()}
                                            </span>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default HistoryTimeline;
