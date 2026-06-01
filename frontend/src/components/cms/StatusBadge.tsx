import React from 'react';

const statusColors: Record<string, string> = {
    IDEA: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
    DRAFT: 'text-slate-400 bg-slate-400/10 border-slate-400/20',
    IN_REVIEW: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
    FACT_CHECK: 'text-orange-400 bg-orange-400/10 border-orange-400/20',
    LEGAL_CHECK: 'text-red-400 bg-red-400/10 border-red-400/20',
    APPROVED: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
    PUBLISHED: 'text-white bg-news-accent border-news-accent',
    CORRECTED: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
    RETRACTED: 'text-red-600 bg-red-600/10 border-red-600/20',
    ARCHIVED: 'text-slate-600 bg-slate-600/10 border-slate-600/20',
};

const StatusBadge = ({ status }: { status: string }) => {
    return (
        <span className={`px-2 py-1 rounded text-[10px] font-black uppercase tracking-widest border ${statusColors[status] || statusColors.DRAFT}`}>
            {status.replace('_', ' ')}
        </span>
    );
};

export default StatusBadge;
