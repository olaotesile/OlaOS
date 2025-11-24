import React, { useState, useEffect } from 'react';
import { useWindowStore } from '../../store/useWindowStore';
import { APP_REGISTRY } from '../../utils/appRegistry';
import { format } from 'date-fns';
import { LayoutGrid, Wifi, Volume2, Battery } from 'lucide-react';
import clsx from 'clsx';

export const Taskbar: React.FC = () => {
    const { windows, focusedWindowId, minimizeWindow, focusWindow, restoreWindow, toggleStartMenu, isStartMenuOpen } = useWindowStore();
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const handleAppClick = (windowId: string) => {
        const window = windows.find((w) => w.id === windowId);
        if (!window) return;

        if (window.isMinimized) {
            restoreWindow(windowId);
            focusWindow(windowId);
        } else if (focusedWindowId === windowId) {
            minimizeWindow(windowId);
        } else {
            focusWindow(windowId);
        }
    };

    return (
        <div className="h-12 bg-slate-900/80 backdrop-blur-xl border-t border-white/10 flex items-center justify-between px-4 z-50 relative">
            {/* Start Button & Pinned Apps (Left/Center-ish) */}
            <div className="flex items-center gap-2">
                <button
                    onClick={toggleStartMenu}
                    className={clsx(
                        "p-2 rounded-md transition-colors group",
                        isStartMenuOpen ? "bg-white/10" : "hover:bg-white/10"
                    )}
                >
                    <LayoutGrid size={24} className="text-blue-400 group-hover:text-blue-300 transition-colors" />
                </button>

                <div className="h-6 w-[1px] bg-white/10 mx-2" />

                {/* Open Apps */}
                <div className="flex items-center gap-1">
                    {windows.map((window) => {
                        const appConfig = APP_REGISTRY[window.appId];
                        return (
                            <button
                                key={window.id}
                                onClick={() => handleAppClick(window.id)}
                                className={clsx(
                                    "p-2 rounded-md transition-all relative group",
                                    focusedWindowId === window.id ? "bg-white/10" : "hover:bg-white/5"
                                )}
                                title={window.title}
                            >
                                <div className="w-6 h-6 flex items-center justify-center text-white/90">
                                    {/* Use app icon if available, else fallback */}
                                    {appConfig?.icon || <div className="w-4 h-4 bg-gray-500 rounded-full" />}
                                </div>
                                {/* Active Indicator */}
                                <div className={clsx(
                                    "absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full transition-all",
                                    focusedWindowId === window.id ? "bg-blue-400 w-3" : "bg-white/30"
                                )} />
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* System Tray (Right) */}
            <div className="flex items-center gap-4 text-xs text-white/90">
                <div className="flex items-center gap-2 px-2 py-1 hover:bg-white/5 rounded transition-colors cursor-default">
                    <Wifi size={14} />
                    <Volume2 size={14} />
                    <Battery size={14} />
                </div>
                <div className="flex flex-col items-end leading-tight px-2 py-1 hover:bg-white/5 rounded transition-colors cursor-default">
                    <span className="font-medium">{format(time, 'h:mm aa')}</span>
                    <span className="text-[10px] opacity-75">{format(time, 'M/d/yyyy')}</span>
                </div>
            </div>
        </div>
    );
};
