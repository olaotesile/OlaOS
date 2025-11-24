import React, { useRef } from 'react';
import { useFileSystemStore } from '../../store/useFileSystemStore';
import { useWindowStore } from '../../store/useWindowStore';
import { APP_REGISTRY } from '../../utils/appRegistry';
import type { FileSystemItem } from '../../types';
import { Folder, FileText, Image, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

export const Desktop: React.FC = () => {
    const { getChildren } = useFileSystemStore();
    const { openWindow } = useWindowStore();
    const desktopFiles = getChildren('desktop');
    const containerRef = useRef<HTMLDivElement>(null);

    const handleDoubleClick = (file: FileSystemItem) => {
        if (file.type === 'folder') {
            const Component = APP_REGISTRY['file-explorer'].component;
            openWindow('file-explorer', file.name, <Component initialPath={file.id} />);
        } else if (file.appId) {
            // Open specific app
            const appConfig = APP_REGISTRY[file.appId];
            if (appConfig) {
                const Component = appConfig.component;
                openWindow(file.appId, file.name, <Component file={file} />);
            }
        } else if (file.type === 'file') {
            // Default file opener logic
            if (file.name.endsWith('.txt')) {
                const Component = APP_REGISTRY['notes'].component;
                openWindow('notes', file.name, <Component content={file.content} />);
            } else {
                // Fallback or specific handlers
                console.log('No handler for file', file);
            }
        }
    };

    const getIcon = (file: FileSystemItem) => {
        if (file.type === 'folder') return <Folder size={48} className="text-blue-400 fill-blue-400/20" />;
        if (file.appId === 'browser') return <Globe size={48} className="text-blue-500" />;
        if (file.name.endsWith('.txt')) return <FileText size={48} className="text-gray-300" />;
        if (file.name.endsWith('.jpg')) return <Image size={48} className="text-purple-400" />;
        return <FileText size={48} className="text-gray-400" />;
    };

    return (
        <div ref={containerRef} className="flex-1 relative p-4 grid grid-cols-[repeat(auto-fill,100px)] grid-rows-[repeat(auto-fill,100px)] gap-4 content-start">
            {desktopFiles.map((file) => (
                <motion.div
                    key={file.id}
                    drag
                    dragConstraints={containerRef}
                    dragMomentum={false}
                    onDoubleClick={() => handleDoubleClick(file)}
                    className="flex flex-col items-center justify-center p-2 rounded hover:bg-white/10 cursor-pointer group transition-colors w-[100px] h-[100px]"
                >
                    <div className="mb-2 drop-shadow-lg group-hover:scale-105 transition-transform">
                        {getIcon(file)}
                    </div>
                    <span className="text-white text-xs text-center font-medium drop-shadow-md line-clamp-2 px-1 bg-black/20 rounded">
                        {file.name}
                    </span>
                </motion.div>
            ))}
        </div>
    );
};
