import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Heart, Repeat, Shuffle } from 'lucide-react';

export const OlaTunes: React.FC = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(30);
    const [volume, setVolume] = useState(80);
    const [isLiked, setIsLiked] = useState(false);

    // Mock song data
    const song = {
        title: "Midnight City",
        artist: "M83",
        album: "Hurry Up, We're Dreaming",
        cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=2070&auto=format&fit=crop",
        duration: "4:03"
    };

    return (
        <div className="h-full w-full bg-slate-900 text-white flex flex-col overflow-hidden relative">
            {/* Background Blur */}
            <div
                className="absolute inset-0 bg-cover bg-center opacity-30 blur-3xl scale-110"
                style={{ backgroundImage: `url(${song.cover})` }}
            />

            <div className="relative z-10 flex flex-col h-full p-6">
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <span className="text-xs font-medium tracking-widest text-white/60 uppercase">Now Playing</span>
                    <div className="flex gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
                        <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
                        <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    </div>
                </div>

                {/* Album Art */}
                <div className="flex-1 flex items-center justify-center mb-8">
                    <div className="relative w-48 h-48 sm:w-64 sm:h-64 rounded-2xl shadow-2xl overflow-hidden group">
                        <img
                            src={song.cover}
                            alt="Album Art"
                            className={`w-full h-full object-cover transition-transform duration-700 ${isPlaying ? 'scale-110' : 'scale-100'}`}
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                    </div>
                </div>

                {/* Song Info */}
                <div className="flex justify-between items-end mb-6">
                    <div>
                        <h2 className="text-2xl font-bold mb-1">{song.title}</h2>
                        <p className="text-white/60">{song.artist}</p>
                    </div>
                    <button
                        onClick={() => setIsLiked(!isLiked)}
                        className={`p-2 rounded-full hover:bg-white/10 transition-colors ${isLiked ? 'text-pink-500' : 'text-white/40'}`}
                    >
                        <Heart size={24} fill={isLiked ? "currentColor" : "none"} />
                    </button>
                </div>

                {/* Progress Bar */}
                <div className="mb-8 group">
                    <div className="h-1 bg-white/10 rounded-full overflow-hidden cursor-pointer">
                        <div
                            className="h-full bg-white rounded-full relative"
                            style={{ width: `${progress}%` }}
                        >
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-white/40 font-medium">
                        <span>1:12</span>
                        <span>{song.duration}</span>
                    </div>
                </div>

                {/* Controls */}
                <div className="flex items-center justify-between mb-8">
                    <button className="text-white/40 hover:text-white transition-colors">
                        <Shuffle size={20} />
                    </button>
                    <div className="flex items-center gap-6">
                        <button className="text-white hover:text-white/80 transition-colors">
                            <SkipBack size={28} fill="currentColor" />
                        </button>
                        <button
                            onClick={() => setIsPlaying(!isPlaying)}
                            className="w-16 h-16 bg-white text-slate-900 rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-lg shadow-white/20"
                        >
                            {isPlaying ? (
                                <Pause size={28} fill="currentColor" />
                            ) : (
                                <Play size={28} fill="currentColor" className="ml-1" />
                            )}
                        </button>
                        <button className="text-white hover:text-white/80 transition-colors">
                            <SkipForward size={28} fill="currentColor" />
                        </button>
                    </div>
                    <button className="text-white/40 hover:text-white transition-colors">
                        <Repeat size={20} />
                    </button>
                </div>

                {/* Volume */}
                <div className="flex items-center gap-3 px-4">
                    <Volume2 size={16} className="text-white/60" />
                    <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden cursor-pointer">
                        <div
                            className="h-full bg-white/60 rounded-full"
                            style={{ width: `${volume}%` }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};
