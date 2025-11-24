import React from 'react';

export interface WindowState {
    id: string;
    appId: string;
    title: string;
    icon?: React.ReactNode; // We might store the icon component or name here
    isOpen: boolean;
    isMinimized: boolean;
    isMaximized: boolean;
    position: { x: number; y: number };
    size: { width: number; height: number };
    zIndex: number;
    component?: React.ReactNode; // The actual content to render
}

export interface AppConfig {
    id: string;
    title: string;
    icon: React.ReactNode; // Or a string identifier for the icon
    component: React.ComponentType<any>;
    defaultSize?: { width: number; height: number };
    isExternal?: boolean;
    url?: string;
}

export interface FileSystemItem {
    id: string;
    parentId: string | null;
    name: string;
    type: 'file' | 'folder';
    content?: string; // For text files
    appId?: string; // For opening specific apps
    url?: string; // For external links
    icon?: string; // Custom icon override
}
