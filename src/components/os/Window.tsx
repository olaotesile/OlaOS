import React, { useRef } from 'react';
import { motion, useDragControls } from 'framer-motion';
import { X, Minus, Square, Maximize2 } from 'lucide-react';
import { useWindowStore } from '../../store/useWindowStore';
import type { WindowState } from '../../types';
import clsx from 'clsx';

interface WindowProps {
    window: WindowState;
}

export const Window: React.FC<WindowProps> = ({ window }) => {
    const {
        closeWindow,
        minimizeWindow,
        maximizeWindow,
        restoreWindow,
        focusWindow,
        updateWindowPosition,
        updateWindowSize
    } = useWindowStore();

    const windowRef = useRef<HTMLDivElement>(null);
    const dragControls = useDragControls();

    // Handle focus on click
    const handlePointerDown = () => {
        focusWindow(window.id);
    };

    // Basic resize logic (simplified for bottom-right corner)
    const handleResizeStart = (e: React.MouseEvent) => {
        e.stopPropagation();
        e.preventDefault();
        const startX = e.clientX;
        const startY = e.clientY;
        const startWidth = window.size.width;
        const startHeight = window.size.height;

        const handleMouseMove = (moveEvent: MouseEvent) => {
            const newWidth = Math.max(300, startWidth + (moveEvent.clientX - startX));
            const newHeight = Math.max(200, startHeight + (moveEvent.clientY - startY));
            updateWindowSize(window.id, { width: newWidth, height: newHeight });
        };

        const handleMouseUp = () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
    };

    if (!window.isOpen || window.isMinimized) return null;

    return (
        <motion.div
            ref={windowRef}
            drag={!window.isMaximized}
            dragControls={dragControls}
            dragListener={false} // Only drag from title bar
            dragMomentum={false}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{
                scale: 1,
                opacity: 1,
                x: window.isMaximized ? 0 : window.position.x,
                y: window.isMaximized ? 0 : window.position.y,
                width: window.isMaximized ? '100vw' : window.size.width,
                height: window.isMaximized ? 'calc(100vh - 48px)' : window.size.height, // Subtract taskbar height
            }}
            transition={{ duration: 0.2 }}
            onPointerDown={handlePointerDown}
            onDragEnd={(_, info) => {
                if (!window.isMaximized) {
                    updateWindowPosition(window.id, {
                        x: window.position.x + info.offset.x,
                        y: window.position.y + info.offset.y
                    });
                }
            }}
            style={{ zIndex: window.zIndex, position: 'absolute' }}
            className={clsx(
                "flex flex-col bg-slate-900/90 backdrop-blur-md border border-white/10 rounded-lg shadow-2xl overflow-hidden",
                window.isMaximized && "rounded-none border-0"
            )}
        >
            {/* Title Bar */}
            <div
                onPointerDown={(e) => {
                    dragControls.start(e);
                    handlePointerDown();
                }}
                className="h-10 bg-white/5 flex items-center justify-between px-3 select-none cursor-default"
            >
                <div className="flex items-center gap-2 text-sm font-medium text-white/90">
                    {window.icon}
                    <span>{window.title}</span>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={(e) => { e.stopPropagation(); minimizeWindow(window.id); }}
                        className="p-1.5 hover:bg-white/10 rounded-md transition-colors text-white/80"
                    >
                        <Minus size={14} />
                    </button>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            window.isMaximized ? restoreWindow(window.id) : maximizeWindow(window.id);
                        }}
                        className="p-1.5 hover:bg-white/10 rounded-md transition-colors text-white/80"
                    >
                        {window.isMaximized ? <Square size={12} /> : <Maximize2 size={12} />}
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); closeWindow(window.id); }}
                        className="p-1.5 hover:bg-red-500 rounded-md transition-colors text-white/80 hover:text-white"
                    >
                        <X size={14} />
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-auto relative bg-slate-950/50">
                {window.component}

                {/* Iframe overlay for drag fix (if needed later) */}
                {/* <div className="absolute inset-0 bg-transparent" style={{ display: isDragging ? 'block' : 'none' }} /> */}
            </div>

            {/* Resize Handle */}
            {!window.isMaximized && (
                <div
                    onMouseDown={handleResizeStart}
                    className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize flex items-center justify-center opacity-50 hover:opacity-100"
                >
                    <div className="w-1.5 h-1.5 bg-white/30 rounded-full" />
                </div>
            )}
        </motion.div>
    );
};
