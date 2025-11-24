import { create } from 'zustand';
import type { WindowState } from '../types';
import React from 'react';

interface WindowStore {
    windows: WindowState[];
    focusedWindowId: string | null;
    isStartMenuOpen: boolean;

    openWindow: (appId: string, title: string, component: React.ReactNode, initialProps?: any) => void;
    closeWindow: (id: string) => void;
    minimizeWindow: (id: string) => void;
    maximizeWindow: (id: string) => void;
    restoreWindow: (id: string) => void;
    focusWindow: (id: string) => void;
    updateWindowPosition: (id: string, position: { x: number; y: number }) => void;
    updateWindowSize: (id: string, size: { width: number; height: number }) => void;
    toggleStartMenu: () => void;
}

export const useWindowStore = create<WindowStore>((set, get) => ({
    windows: [],
    focusedWindowId: null,
    isStartMenuOpen: false,

    toggleStartMenu: () => set((state) => ({ isStartMenuOpen: !state.isStartMenuOpen })),

    openWindow: (appId, title, component, initialProps) => {
        const { windows } = get();
        // Close start menu when opening an app
        set({ isStartMenuOpen: false });

        const id = `${appId}-${Date.now()}`;
        const highestZ = Math.max(0, ...windows.map((w) => w.zIndex));

        const newWindow: WindowState = {
            id,
            appId,
            title,
            isOpen: true,
            isMinimized: false,
            isMaximized: false,
            position: { x: 50 + windows.length * 20, y: 50 + windows.length * 20 }, // Cascade
            size: { width: 800, height: 600 },
            zIndex: highestZ + 1,
            component,
            ...initialProps,
        };

        set({
            windows: [...windows, newWindow],
            focusedWindowId: id,
        });
    },

    closeWindow: (id) => {
        set((state) => ({
            windows: state.windows.filter((w) => w.id !== id),
            focusedWindowId: state.focusedWindowId === id ? null : state.focusedWindowId,
        }));
    },

    minimizeWindow: (id) => {
        set((state) => ({
            windows: state.windows.map((w) =>
                w.id === id ? { ...w, isMinimized: true, isOpen: false } : w
            ),
            focusedWindowId: state.focusedWindowId === id ? null : state.focusedWindowId,
        }));
    },

    maximizeWindow: (id) => {
        set((state) => ({
            windows: state.windows.map((w) =>
                w.id === id ? { ...w, isMaximized: true, isMinimized: false } : w
            ),
            focusedWindowId: id,
        }));
    },

    restoreWindow: (id) => {
        set((state) => ({
            windows: state.windows.map((w) =>
                w.id === id ? { ...w, isMaximized: false, isMinimized: false, isOpen: true } : w
            ),
            focusedWindowId: id,
        }));
    },

    focusWindow: (id) => {
        const { windows } = get();
        const highestZ = Math.max(0, ...windows.map((w) => w.zIndex));

        set((state) => ({
            windows: state.windows.map((w) =>
                w.id === id ? { ...w, zIndex: highestZ + 1, isMinimized: false } : w
            ),
            focusedWindowId: id,
        }));
    },

    updateWindowPosition: (id, position) => {
        set((state) => ({
            windows: state.windows.map((w) =>
                w.id === id ? { ...w, position } : w
            ),
        }));
    },

    updateWindowSize: (id, size) => {
        set((state) => ({
            windows: state.windows.map((w) =>
                w.id === id ? { ...w, size } : w
            ),
        }));
    },
}));
