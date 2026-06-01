"use client";
import React, { useEffect, useState } from 'react';

interface Media {
    id: string;
    url: string;
    caption?: string;
    attribution?: string;
    type: string;
}

const MediaLibrary = ({ onSelect }: { onSelect?: (media: Media) => void }) => {
    const [media, setMedia] = useState<Media[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:3001/media')
            .then(res => res.json())
            .then(data => {
                setMedia(data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    return (
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6">
            <div className="flex justify-between items-center mb-8">
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-500">Media Library</h3>
                <button className="text-[10px] font-black uppercase tracking-widest text-news-accent border border-news-accent/20 px-3 py-1 rounded-lg hover:bg-news-accent hover:text-white transition-all">
                    Upload Asset
                </button>
            </div>

            {loading ? (
                <p className="text-sm text-slate-600 italic">Accessing archive...</p>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {media.length === 0 ? (
                        <div className="col-span-full py-12 text-center border-2 border-slate-800 border-dashed rounded-xl">
                            <p className="text-xs text-slate-600 font-bold uppercase">No media assets found in library.</p>
                        </div>
                    ) : media.map((item) => (
                        <div
                            key={item.id}
                            onClick={() => onSelect && onSelect(item)}
                            className="group relative aspect-square bg-slate-800 rounded-xl overflow-hidden cursor-pointer border border-slate-700 hover:border-news-accent transition-all shadow-xl"
                        >
                            <img
                                src={item.url}
                                alt={item.caption || 'Media asset'}
                                className="w-full h-full object-cover grayscale transition-all group-hover:grayscale-0"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-3 flex flex-col justify-end">
                                <p className="text-[10px] font-black text-white truncate">{item.caption || 'Untitled'}</p>
                                <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mt-1">© {item.attribution || 'Unknown'}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MediaLibrary;
