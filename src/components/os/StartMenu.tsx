import React from 'react';
import { useWindowStore } from '../../store/useWindowStore';
import { APP_REGISTRY } from '../../utils/appRegistry';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Power } from 'lucide-react';

export const StartMenu: React.FC = () => {
    const [showAllApps, setShowAllApps] = React.useState(false);
    const { isStartMenuOpen, toggleStartMenu, openWindow } = useWindowStore();
    const apps = Object.values(APP_REGISTRY).filter(app => app.id !== 'external-link'); // Filter out helper apps if needed

    // Reset view when closed
    React.useEffect(() => {
        if (!isStartMenuOpen) setShowAllApps(false);
    }, [isStartMenuOpen]);

    const handleAppClick = (appId: string) => {
        const app = APP_REGISTRY[appId];
        if (app) {
            const Component = app.component;
            openWindow(app.id, app.title, <Component />);
            toggleStartMenu();
        }
    };

    // Dummy apps for "All Apps" list
    const allAppsList = [
        ...apps.map(a => ({ name: a.title, icon: a.icon, id: a.id, isReal: true })),
        { name: 'Calculator', icon: <div className="w-full h-full bg-orange-500 rounded flex items-center justify-center text-white font-bold">C</div>, id: 'calc', isReal: false },
        { name: 'Calendar', icon: <div className="w-full h-full bg-blue-500 rounded flex items-center justify-center text-white font-bold">12</div>, id: 'cal', isReal: false },
        { name: 'Camera', icon: <div className="w-full h-full bg-gray-500 rounded flex items-center justify-center text-white font-bold">📷</div>, id: 'cam', isReal: false },
        { name: 'Clock', icon: <div className="w-full h-full bg-slate-500 rounded flex items-center justify-center text-white font-bold">🕒</div>, id: 'clock', isReal: false },
        { name: 'Contacts', icon: <div className="w-full h-full bg-blue-400 rounded flex items-center justify-center text-white font-bold">👤</div>, id: 'contacts', isReal: false },
        { name: 'Maps', icon: <div className="w-full h-full bg-green-500 rounded flex items-center justify-center text-white font-bold">🗺️</div>, id: 'maps', isReal: false },
        { name: 'Mail', icon: <div className="w-full h-full bg-blue-600 rounded flex items-center justify-center text-white font-bold">✉️</div>, id: 'mail', isReal: false },
        { name: 'Photos', icon: <div className="w-full h-full bg-purple-500 rounded flex items-center justify-center text-white font-bold">🖼️</div>, id: 'photos', isReal: false },
        { name: 'Settings', icon: <div className="w-full h-full bg-gray-600 rounded flex items-center justify-center text-white font-bold">⚙️</div>, id: 'settings', isReal: false },
        { name: 'Store', icon: <div className="w-full h-full bg-blue-500 rounded flex items-center justify-center text-white font-bold">🛍️</div>, id: 'store', isReal: false },
        { name: 'Weather', icon: <div className="w-full h-full bg-sky-400 rounded flex items-center justify-center text-white font-bold">☀️</div>, id: 'weather', isReal: false },
    ].sort((a, b) => a.name.localeCompare(b.name));

    return (
        <AnimatePresence>
            {isStartMenuOpen && (
                <>
                    {/* Backdrop to close on click outside */}
                    <div
                        className="fixed inset-0 z-40 bg-transparent"
                        onClick={toggleStartMenu}
                    />

                    <motion.div
                        initial={{ y: 20, opacity: 0, scale: 0.95 }}
                        animate={{ y: 0, opacity: 1, scale: 1 }}
                        exit={{ y: 20, opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="fixed bottom-14 left-2 w-[600px] h-[650px] bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-lg shadow-2xl z-50 flex flex-col overflow-hidden"
                    >
                        {/* Search Bar */}
                        <div className="p-6 pb-2">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input
                                    type="text"
                                    placeholder="Search for apps, settings, and documents"
                                    className="w-full h-10 bg-slate-800/50 border border-white/5 rounded-full pl-10 pr-4 text-sm text-white placeholder-slate-400 focus:outline-none focus:bg-slate-800 transition-colors"
                                    autoFocus
                                />
                            </div>
                        </div>

                        {/* Content Area */}
                        <div className="flex-1 overflow-hidden relative">
                            <AnimatePresence mode="wait">
                                {!showAllApps ? (
                                    <motion.div
                                        key="pinned"
                                        initial={{ x: -20, opacity: 0 }}
                                        animate={{ x: 0, opacity: 1 }}
                                        exit={{ x: -20, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                        className="absolute inset-0 flex flex-col px-6 py-4 overflow-y-auto custom-scrollbar"
                                    >
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="text-sm font-semibold text-white/90">Pinned</h3>
                                            <button
                                                onClick={() => setShowAllApps(true)}
                                                className="text-xs text-white/60 hover:bg-white/5 px-2 py-1 rounded flex items-center gap-1"
                                            >
                                                All apps &gt;
                                            </button>
                                        </div>

                                        <div className="grid grid-cols-6 gap-4">
                                            {apps.map((app) => (
                                                <button
                                                    key={app.id}
                                                    onClick={() => handleAppClick(app.id)}
                                                    className="flex flex-col items-center gap-2 p-2 hover:bg-white/5 rounded transition-colors group"
                                                >
                                                    <div className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-lg group-hover:bg-white/10 transition-colors shadow-sm">
                                                        {app.icon}
                                                    </div>
                                                    <span className="text-xs text-white/80 text-center truncate w-full">{app.title}</span>
                                                </button>
                                            ))}
                                        </div>

                                        <div className="mt-8">
                                            <h3 className="text-sm font-semibold text-white/90 mb-4">Recommended</h3>
                                            <div className="flex flex-col gap-1">
                                                {/* Fake recommended items */}
                                                <div className="flex items-center gap-3 p-2 hover:bg-white/5 rounded cursor-pointer">
                                                    <div className="w-8 h-8 bg-blue-500/20 rounded flex items-center justify-center text-blue-400 text-xs font-bold">W</div>
                                                    <div className="flex flex-col">
                                                        <span className="text-sm text-white/90">manifesto.txt</span>
                                                        <span className="text-xs text-white/50">Recently opened</span>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-3 p-2 hover:bg-white/5 rounded cursor-pointer">
                                                    <div className="w-8 h-8 bg-purple-500/20 rounded flex items-center justify-center text-purple-400 text-xs font-bold">P</div>
                                                    <div className="flex flex-col">
                                                        <span className="text-sm text-white/90">Project Nexr</span>
                                                        <span className="text-xs text-white/50">10 min ago</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="all-apps"
                                        initial={{ x: 20, opacity: 0 }}
                                        animate={{ x: 0, opacity: 1 }}
                                        exit={{ x: 20, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                        className="absolute inset-0 flex flex-col px-6 py-4 overflow-y-auto custom-scrollbar"
                                    >
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="text-sm font-semibold text-white/90">All Apps</h3>
                                            <button
                                                onClick={() => setShowAllApps(false)}
                                                className="text-xs text-white/60 hover:bg-white/5 px-2 py-1 rounded"
                                            >
                                                &lt; Back
                                            </button>
                                        </div>

                                        <div className="flex flex-col gap-1">
                                            {allAppsList.map((app) => (
                                                <button
                                                    key={app.id}
                                                    onClick={() => app.isReal ? handleAppClick(app.id) : null}
                                                    className="flex items-center gap-3 p-2 hover:bg-white/5 rounded transition-colors group text-left"
                                                >
                                                    <div className="w-8 h-8 flex items-center justify-center bg-white/5 rounded group-hover:bg-white/10 transition-colors">
                                                        {typeof app.icon === 'string' ? <span className="text-lg">{app.icon}</span> : app.icon}
                                                    </div>
                                                    <span className="text-sm text-white/90">{app.name}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Footer */}
                        <div className="h-14 bg-slate-950/50 border-t border-white/5 flex items-center justify-between px-8 z-10">
                            <button className="flex items-center gap-3 hover:bg-white/5 p-2 rounded transition-colors">
                                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xs">
                                    O
                                </div>
                                <span className="text-sm text-white/90 font-medium">Ola Otesile</span>
                            </button>

                            <button className="p-2 hover:bg-white/10 rounded text-white/80 hover:text-white transition-colors">
                                <Power size={20} />
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};
