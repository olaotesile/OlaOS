import React, { useState } from 'react';
import { useFileSystemStore } from '../../store/useFileSystemStore';
import { useWindowStore } from '../../store/useWindowStore';
import { APP_REGISTRY } from '../../utils/appRegistry';
import type { FileSystemItem } from '../../types';
import { Folder, FileText, Image, ArrowUp, Home, ChevronRight, Globe } from 'lucide-react';

interface FileExplorerProps {
    initialPath?: string;
}

export const FileExplorer: React.FC<FileExplorerProps> = ({ initialPath = 'desktop' }) => {
    const [currentPath, setCurrentPath] = useState(initialPath);
    const { getChildren, getFile } = useFileSystemStore();
    const { openWindow } = useWindowStore();

    const currentFolder = getFile(currentPath);
    const folderContent = getChildren(currentPath);

    const handleUp = () => {
        if (currentFolder && currentFolder.parentId) {
            setCurrentPath(currentFolder.parentId);
        }
    };

    const handleDoubleClick = (file: FileSystemItem) => {
        if (file.type === 'folder') {
            setCurrentPath(file.id);
        } else if (file.appId) {
            const appConfig = APP_REGISTRY[file.appId];
            if (appConfig) {
                const Component = appConfig.component;
                openWindow(file.appId, file.name, <Component file={file} />);
            }
        } else if (file.type === 'file') {
            if (file.name.endsWith('.txt')) {
                const Component = APP_REGISTRY['notes'].component;
                openWindow('notes', file.name, <Component content={file.content} />);
            }
        }
    };

    const getIcon = (file: FileSystemItem) => {
        if (file.type === 'folder') return <Folder size={48} className="text-yellow-400 fill-yellow-400/20" />;
        if (file.appId === 'browser') return <Globe size={48} className="text-blue-500" />;
        if (file.name.endsWith('.txt')) return <FileText size={48} className="text-gray-400" />;
        if (file.name.endsWith('.jpg')) return <Image size={48} className="text-purple-400" />;
        return <FileText size={48} className="text-gray-400" />;
    };

    // Breadcrumbs generation
    const getBreadcrumbs = () => {
        const crumbs = [];
        let curr = currentFolder;
        while (curr) {
            crumbs.unshift(curr);
            if (!curr.parentId) break;
            curr = getFile(curr.parentId);
        }
        return crumbs;
    };

    const sidebarItems = [
        { name: 'Desktop', icon: <Home size={16} />, path: 'desktop' },
        { name: 'Documents', icon: <FileText size={16} />, path: 'documents' },
        { name: 'Downloads', icon: <ArrowUp size={16} className="rotate-180" />, path: 'downloads' },
        { name: 'Pictures', icon: <Image size={16} />, path: 'pictures' },
        { name: 'Videos', icon: <Globe size={16} />, path: 'videos' }, // Using Globe as placeholder for now
    ];

    return (
        <div className="h-full w-full bg-slate-900 text-white flex flex-col">
            {/* Top Navigation Bar */}
            <div className="h-12 bg-slate-900 border-b border-white/10 flex items-center px-2 gap-2 shadow-sm z-10">
                <div className="flex gap-1">
                    <button
                        onClick={handleUp}
                        disabled={!currentFolder?.parentId}
                        className="p-1.5 hover:bg-white/10 rounded disabled:opacity-30 transition-colors text-white"
                        title="Up"
                    >
                        <ArrowUp size={16} />
                    </button>
                    {/* Placeholder Nav Buttons */}
                    <button className="p-1.5 hover:bg-white/10 rounded disabled:opacity-30 transition-colors opacity-50 cursor-not-allowed text-white">
                        <ChevronRight size={16} className="rotate-180" />
                    </button>
                    <button className="p-1.5 hover:bg-white/10 rounded disabled:opacity-30 transition-colors opacity-50 cursor-not-allowed text-white">
                        <ChevronRight size={16} />
                    </button>
                </div>

                {/* Address Bar */}
                <div className="flex-1 h-8 bg-slate-800 border border-white/10 rounded flex items-center px-3 text-sm hover:border-white/20 transition-colors">
                    <div className="mr-2 text-slate-400">
                        <Folder size={14} />
                    </div>
                    <div className="flex items-center">
                        {getBreadcrumbs().map((crumb, i) => (
                            <React.Fragment key={crumb.id}>
                                {i > 0 && <ChevronRight size={12} className="mx-1 text-slate-500" />}
                                <button
                                    onClick={() => setCurrentPath(crumb.id)}
                                    className="hover:bg-white/10 px-1 rounded transition-colors text-slate-200 font-medium"
                                >
                                    {crumb.name}
                                </button>
                            </React.Fragment>
                        ))}
                    </div>
                </div>

                {/* Search Bar */}
                <div className="w-48 h-8 bg-slate-800 border border-white/10 rounded flex items-center px-3 text-sm">
                    <input
                        type="text"
                        placeholder={`Search ${currentFolder?.name || 'PC'}`}
                        className="bg-transparent w-full outline-none placeholder-slate-500 text-white"
                    />
                </div>
            </div>

            <div className="flex-1 flex overflow-hidden">
                {/* Sidebar */}
                <div className="w-48 bg-slate-900 border-r border-white/10 flex flex-col py-2 overflow-y-auto">
                    <div className="px-4 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        Quick Access
                    </div>
                    {sidebarItems.map((item) => (
                        <button
                            key={item.path}
                            onClick={() => setCurrentPath(item.path)}
                            className={`flex items-center gap-3 px-4 py-1.5 text-sm transition-colors ${currentPath === item.path
                                    ? 'bg-white/10 text-blue-400'
                                    : 'text-slate-300 hover:bg-white/5'
                                }`}
                        >
                            <span className={currentPath === item.path ? 'text-blue-400' : 'text-slate-500'}>
                                {item.icon}
                            </span>
                            {item.name}
                        </button>
                    ))}

                    <div className="mt-4 px-4 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        This PC
                    </div>
                    <button className="flex items-center gap-3 px-4 py-1.5 text-sm text-slate-300 hover:bg-white/5 transition-colors">
                        <span className="text-slate-500"><Home size={16} /></span>
                        Local Disk (C:)
                    </button>
                </div>

                {/* Main Content */}
                <div className="flex-1 bg-slate-900 flex flex-col">
                    {/* Column Headers (Fake) */}
                    <div className="flex items-center px-4 py-2 text-xs text-slate-500 border-b border-white/5 select-none">
                        <div className="flex-1">Name</div>
                        <div className="w-32">Date modified</div>
                        <div className="w-24">Type</div>
                        <div className="w-20">Size</div>
                    </div>

                    <div className="flex-1 overflow-auto p-2">
                        {folderContent.length === 0 ? (
                            <div className="text-slate-500 text-center mt-10">This folder is empty.</div>
                        ) : (
                            <div className="grid grid-cols-[repeat(auto-fill,minmax(100px,1fr))] gap-1">
                                {folderContent.map((file) => (
                                    <div
                                        key={file.id}
                                        onDoubleClick={() => handleDoubleClick(file)}
                                        className="flex flex-col items-center p-2 hover:bg-white/5 border border-transparent hover:border-white/10 rounded cursor-pointer group transition-colors"
                                    >
                                        <div className="mb-2 group-hover:scale-105 transition-transform">
                                            {getIcon(file)}
                                        </div>
                                        <span className="text-xs text-center font-medium truncate w-full px-1 text-slate-200">
                                            {file.name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Status Bar */}
                    <div className="h-6 bg-slate-900 border-t border-white/10 flex items-center px-4 text-xs text-slate-500 gap-4">
                        <span>{folderContent.length} items</span>
                        <span className="border-l border-white/10 pl-4">1 item selected</span>
                    </div>
                </div>
            </div>
        </div>
    );
};
