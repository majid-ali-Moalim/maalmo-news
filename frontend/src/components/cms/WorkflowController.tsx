"use client";
import React, { useState } from 'react';
import StatusBadge from './StatusBadge';
import { useAuth } from '@/context/AuthContext';

interface Props {
    articleId: string;
    currentStatus: string;
    onStatusChange: (newStatus: string) => void;
}

const transitions: Record<string, string[]> = {
    IDEA: ['DRAFT', 'ARCHIVED'],
    DRAFT: ['IN_REVIEW', 'ARCHIVED'],
    IN_REVIEW: ['APPROVED', 'DRAFT'],
    APPROVED: ['PUBLISHED', 'DRAFT'],
    PUBLISHED: ['CORRECTED', 'ARCHIVED'],
    CORRECTED: ['ARCHIVED'],
    ARCHIVED: ['DRAFT'],
};

const WorkflowController = ({ articleId, currentStatus, onStatusChange }: Props) => {
    const [loading, setLoading] = useState(false);
    const { token, user } = useAuth();

    const handleTransition = async (nextStatus: string) => {
        if (!token) {
            alert('You must be logged in to perform this action.');
            return;
        }

        setLoading(true);
        try {
            // Special handling for PUBLISH - use dedicated endpoint
            if (nextStatus === 'PUBLISHED') {
                if (user?.role !== 'EDITOR_IN_CHIEF') {
                    alert('Only Editor-in-Chief can publish articles.');
                    setLoading(false);
                    return;
                }

                const response = await fetch(`http://localhost:3001/articles/${articleId}/publish`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                });

                if (!response.ok) {
                    const error = await response.json();
                    throw new Error(error.message || 'Publish failed');
                }

                const updated = await response.json();
                onStatusChange(updated.status);
            } else {
                // Regular status transition
                const response = await fetch(`http://localhost:3001/articles/${articleId}/status`, {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ status: nextStatus }),
                });

                if (!response.ok) {
                    const error = await response.json();
                    throw new Error(error.message || 'Transition failed');
                }

                const updated = await response.json();
                onStatusChange(updated.status);
            }
        } catch (err: any) {
            alert(err.message || 'Unauthorized or Invalid Transition: You do not have permission for this action.');
        } finally {
            setLoading(false);
        }
    };

    const nextOptions = transitions[currentStatus] || [];
    
    // Filter options based on role
    const availableOptions = nextOptions.filter(option => {
        if (option === 'PUBLISHED' && user?.role !== 'EDITOR_IN_CHIEF') {
            return false;
        }
        return true;
    });

    return (
        <div className="bg-slate-900/80 backdrop-blur-2xl border border-slate-800 p-8 rounded-2xl sticky top-10">
            <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-500 mb-6 flex items-center gap-3">
                Workflow Controller
                <span className="h-px bg-slate-800 flex-grow"></span>
            </h3>

            <div className="mb-8">
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-2">Current State</p>
                <StatusBadge status={currentStatus} />
            </div>

            {availableOptions.length === 0 ? (
                <p className="text-xs text-slate-500 italic">No available actions for this status.</p>
            ) : (
                <div className="space-y-3">
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-2">Available Actions</p>
                    {availableOptions.map((status) => (
                        <button
                            key={status}
                            disabled={loading}
                            onClick={() => handleTransition(status)}
                            className="w-full text-left px-5 py-3 rounded-xl border border-slate-700 bg-slate-800/50 hover:bg-news-accent hover:border-news-accent hover:text-white transition-all text-sm font-bold flex justify-between items-center group disabled:opacity-50"
                        >
                            <span>{status.replace('_', ' ')}</span>
                            <span className="text-xs opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                        </button>
                    ))}
                </div>
            )}

            {currentStatus === 'APPROVED' && user?.role === 'EDITOR_IN_CHIEF' && (
                <div className="mt-6 pt-6 border-t border-slate-800">
                    <button
                        onClick={() => handleTransition('PUBLISHED')}
                        disabled={loading}
                        className="w-full bg-news-accent text-white px-5 py-3 rounded-xl text-sm font-bold hover:bg-news-accent/90 transition-all disabled:opacity-50"
                    >
                        {loading ? 'Publishing...' : '🚀 PUBLISH ARTICLE'}
                    </button>
                    <p className="text-[10px] text-slate-500 mt-2 italic">Only Editor-in-Chief can publish</p>
                </div>
            )}

            <div className="mt-8 pt-8 border-t border-slate-800">
                <p className="text-[10px] text-slate-500 leading-relaxed">
                    Actions are restricted by Role-Based Access Control. All transitions are logged for audit.
                </p>
            </div>
        </div>
    );
};

export default WorkflowController;
