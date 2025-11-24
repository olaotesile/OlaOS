import { create } from 'zustand';
import type { FileSystemItem } from '../types';

interface FileSystemStore {
    files: FileSystemItem[];
    currentPath: string; // ID of the current folder

    navigate: (folderId: string) => void;
    navigateUp: () => void;
    getFile: (id: string) => FileSystemItem | undefined;
    getChildren: (parentId: string | null) => FileSystemItem[];
}

const initialFiles: FileSystemItem[] = [
    // Desktop
    { id: 'desktop', parentId: null, name: 'Desktop', type: 'folder' },
    { id: 'documents', parentId: 'desktop', name: 'Documents', type: 'folder' },
    { id: 'downloads', parentId: 'desktop', name: 'Downloads', type: 'folder' },
    { id: 'pictures', parentId: 'desktop', name: 'Pictures', type: 'folder' },
    { id: 'videos', parentId: 'desktop', name: 'Videos', type: 'folder' },
    { id: 'apps', parentId: 'desktop', name: 'Apps', type: 'folder' },

    // Documents
    { id: 'manifesto', parentId: 'documents', name: 'manifesto.txt', type: 'file', content: 'We are building the future, one pixel at a time.' },
    { id: 'truth', parentId: 'documents', name: 'truth.txt', type: 'file', content: 'still searching...' },
    { id: 'ola_notes', parentId: 'documents', name: 'ola_notes.txt', type: 'file', content: 'curiosity won’t let me rest bro' },

    // Pictures
    { id: 'wallpaper1', parentId: 'pictures', name: 'wallpaper1.jpg', type: 'file', url: '/wallpapers/1.jpg' },

    // Desktop Files
    {
        id: 'readme',
        parentId: 'desktop',
        name: 'ReadMe.txt',
        type: 'file',
        content: `ReadMe — Ola’s MiniOS
Welcome to OlaOS

Hey, you found the ReadMe. Congrats, you’re officially curious.

What this OS is

This is a fully interactive browser-based OS I built from scratch. It mimics a Windows-like desktop, manages windows, apps, and commands, and runs entirely in your browser. Every window, every animation, every interaction was coded to feel like a real OS, but with a twist of fun and personality.

Apps Included

File Explorer — explore a structured filesystem, discover hidden easter eggs, and interact with files.

Terminal — run commands, control apps, and uncover hidden logic. Custom commands show my sense of humor and systems thinking.

Notes — read my ideas or jot your own.

Browser — open real web apps like Nexr, YouTube, GitHub, and more, all inside the OS environment.

Hidden Stuff

This OS isn’t just about looking cool. Some commands, files, and icons hide tiny surprises for curious minds. Dig deep if you want to see the layers.

Why I built this

I hadn’t touched my computer core in a while, so I decided to flex my understanding of systems thinking, UI architecture, and browser-based desktop simulations. It’s a proof of skill and creativity, not just a toy.

A Weird Note

I leave cryptic hints and small surprises in my work. Maybe they mean something, maybe they’re just my way of thinking out loud.

Creator

Ola Otesile — chasing truth, life, and systems thinking at every level

About Me — Ola Otesile

I’m chasing truth and life, and that has made me a polymath. There is life in everything, so I try to learn from everything.

Listen, tech is just a career. Don’t make it your life. It’s there to put food on the table, open doors, and let you play with ideas. Nothing more.

Some say I’m weird. Some say I might be a reincarnation of Leonardo da Vinci. You tell me.

I like leaving tiny hidden clues in my projects for people who notice. Maybe it’s a habit, maybe it’s a puzzle.

I follow curiosity wherever it leads, even if it doesn’t make sense to anyone else. Life is bigger than logic, and I want to touch as many corners of it as I can.

olaotesile.vercel.app`
    },

    // Desktop Shortcuts
    { id: 'shortcut_explorer', parentId: 'desktop', name: 'File Explorer', type: 'folder', appId: 'file-explorer' }, // Hacky way to make it open file explorer, or we can use type: 'file' with appId
    { id: 'shortcut_terminal', parentId: 'desktop', name: 'Terminal', type: 'file', appId: 'terminal' },
    { id: 'ola_otesile', parentId: 'desktop', name: 'Ola Otesile', type: 'file', appId: 'browser', url: 'https://olaotesile.vercel.app' },
    { id: 'dare', parentId: 'desktop', name: 'For Those Who Dare', type: 'file', appId: 'dare' },

    // Apps (Shortcuts)
    { id: 'olatunes', parentId: 'apps', name: 'OlaTunes', type: 'file', appId: 'olatunes' },
    { id: 'vlc', parentId: 'apps', name: 'VLC Media Player', type: 'file', appId: 'browser', url: 'https://www.videolan.org/vlc/' },
    { id: 'spotify', parentId: 'apps', name: 'Spotify', type: 'file', appId: 'browser', url: 'https://open.spotify.com' },
    { id: 'figma', parentId: 'apps', name: 'Figma', type: 'file', appId: 'browser', url: 'https://www.figma.com' },
    { id: 'github', parentId: 'apps', name: 'GitHub', type: 'file', appId: 'browser', url: 'https://github.com' },
    { id: 'nexr', parentId: 'apps', name: 'Nexr', type: 'file', appId: 'browser', url: 'https://usenexr.vercel.app' },
    { id: 'youtube', parentId: 'apps', name: 'YouTube', type: 'file', appId: 'browser', url: 'https://www.youtube.com' },
    { id: 'whatsapp', parentId: 'apps', name: 'WhatsApp', type: 'file', appId: 'browser', url: 'https://web.whatsapp.com' },
    { id: 'vscode', parentId: 'apps', name: 'VS Code', type: 'file', appId: 'browser', url: 'https://vscode.dev' },
    { id: 'netflix', parentId: 'apps', name: 'Netflix', type: 'file', appId: 'browser', url: 'https://www.netflix.com' },
];

export const useFileSystemStore = create<FileSystemStore>((set, get) => ({
    files: initialFiles,
    currentPath: 'desktop',

    navigate: (folderId) => {
        set({ currentPath: folderId });
    },

    navigateUp: () => {
        const { files, currentPath } = get();
        const currentFolder = files.find((f) => f.id === currentPath);
        if (currentFolder && currentFolder.parentId) {
            set({ currentPath: currentFolder.parentId });
        }
    },

    getFile: (id) => {
        return get().files.find((f) => f.id === id);
    },

    getChildren: (parentId) => {
        return get().files.filter((f) => f.parentId === parentId);
    },
}));
