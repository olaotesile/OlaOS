import React from 'react';
import type { AppConfig } from '../types';
import { FileExplorer } from '../components/apps/FileExplorer';
import { Terminal } from '../components/apps/Terminal';
import { Browser } from '../components/apps/Browser';
import { Notes } from '../components/apps/Notes';
import { About } from '../components/apps/About';
import { OlaTunes } from '../components/apps/OlaTunes';
import { ForThoseWhoDare } from '../components/apps/ForThoseWhoDare';
import { Folder, Terminal as TerminalIcon, Globe, FileText, Info, Music, Box } from 'lucide-react';

export const APP_REGISTRY: Record<string, AppConfig> = {
    'file-explorer': {
        id: 'file-explorer',
        title: 'File Explorer',
        icon: <Folder className="text-blue-400" />,
        component: FileExplorer,
        defaultSize: { width: 800, height: 600 },
    },
    'terminal': {
        id: 'terminal',
        title: 'Terminal',
        icon: <TerminalIcon className="text-green-500" />,
        component: Terminal,
        defaultSize: { width: 600, height: 400 },
    },
    'browser': {
        id: 'browser',
        title: 'Browser',
        icon: <Globe className="text-blue-500" />,
        component: Browser,
        defaultSize: { width: 1000, height: 700 },
    },
    'notes': {
        id: 'notes',
        title: 'Notes',
        icon: <FileText className="text-yellow-500" />,
        component: Notes,
        defaultSize: { width: 400, height: 500 },
    },
    'about': {
        id: 'about',
        title: 'About Ola',
        icon: <Info className="text-purple-500" />,
        component: About,
        defaultSize: { width: 500, height: 400 },
    },
    'olatunes': {
        id: 'olatunes',
        title: 'OlaTunes',
        icon: <Music className="text-pink-500" />,
        component: OlaTunes,
        defaultSize: { width: 350, height: 500 },
    },
    'dare': {
        id: 'dare',
        title: 'For Those Who Dare',
        icon: <Box className="text-slate-400" />,
        component: ForThoseWhoDare,
        defaultSize: { width: 700, height: 500 },
    },
    // Fake app for external links that opens in browser
    'external-link': {
        id: 'external-link',
        title: 'Link',
        icon: <Globe className="text-gray-400" />,
        component: Browser, // Reuses browser component
        defaultSize: { width: 1000, height: 700 },
    }
};

export const getAppConfig = (appId: string): AppConfig | undefined => {
    return APP_REGISTRY[appId];
};
