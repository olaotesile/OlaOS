import React, { useState, useRef, useEffect } from 'react';
import { useFileSystemStore } from '../../store/useFileSystemStore';
import { useWindowStore } from '../../store/useWindowStore';
import { APP_REGISTRY } from '../../utils/appRegistry';

interface TerminalLine {
    type: 'input' | 'output';
    content: string;
    path?: string;
}

export const Terminal: React.FC = () => {
    const [history, setHistory] = useState<TerminalLine[]>([
        { type: 'output', content: 'Welcome to OlaOS Terminal v1.0.0' },
        { type: 'output', content: 'Type "help" for a list of commands.' },
    ]);
    const [input, setInput] = useState('');
    const [currentPath, setCurrentPath] = useState('desktop');
    const inputRef = useRef<HTMLInputElement>(null);
    const bottomRef = useRef<HTMLDivElement>(null);

    const { getChildren, getFile } = useFileSystemStore();
    const { openWindow } = useWindowStore();

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [history]);

    const handleCommand = (cmd: string) => {
        const parts = cmd.trim().split(' ');
        const command = parts[0].toLowerCase();
        const args = parts.slice(1);

        const newHistory = [...history, { type: 'input' as const, content: cmd, path: currentPath }];

        switch (command) {
            case 'help':
                newHistory.push({ type: 'output', content: 'Available commands:' });
                const commands = [
                    { cmd: 'help', desc: 'Lists all available commands' },
                    { cmd: 'ls', desc: 'Lists files and folders in the current directory' },
                    { cmd: 'cd', desc: 'Changes the current directory' },
                    { cmd: 'clear', desc: 'Clears the terminal screen' },
                    { cmd: 'open', desc: 'Opens an application or file' },
                    { cmd: 'whoami', desc: 'Displays the current user' },
                    { cmd: 'whereami', desc: 'Displays the current directory path' },
                    { cmd: 'about', desc: 'Opens the About window' },
                    { cmd: 'truth', desc: 'Reveals a random truth' },
                    { cmd: 'owo', desc: 'A reality check' },
                    { cmd: 'think', desc: 'Provokes a random thought' },
                    { cmd: 'ola', desc: 'Status of the creator' },
                    { cmd: 'sudo', desc: 'Run a command with elevated privileges' },
                ];
                commands.forEach(c => {
                    newHistory.push({ type: 'output', content: `${c.cmd.padEnd(10)} - ${c.desc}` });
                });
                break;
            case 'clear':
                setHistory([]);
                setInput('');
                return;
            case 'ls':
                const files = getChildren(currentPath);
                if (files.length === 0) {
                    newHistory.push({ type: 'output', content: '(empty)' });
                } else {
                    newHistory.push({ type: 'output', content: files.map(f => f.name + (f.type === 'folder' ? '/' : '')).join('  ') });
                }
                newHistory.push({ type: 'output', content: 'Function: Lists files and folders in the current directory.' });
                break;
            case 'cd':
                if (!args[0]) {
                    setCurrentPath('desktop');
                    newHistory.push({ type: 'output', content: 'Function: Navigates to the desktop.' });
                } else if (args[0] === '..') {
                    const curr = getFile(currentPath);
                    if (curr && curr.parentId) setCurrentPath(curr.parentId);
                    newHistory.push({ type: 'output', content: 'Function: Navigates to the parent directory.' });
                } else {
                    const target = getChildren(currentPath).find(f => f.name === args[0] && f.type === 'folder');
                    if (target) {
                        setCurrentPath(target.id);
                        newHistory.push({ type: 'output', content: `Function: Navigated to ${args[0]}.` });
                    } else {
                        newHistory.push({ type: 'output', content: `cd: ${args[0]}: No such directory` });
                    }
                }
                break;
            case 'open':
                if (!args[0]) {
                    newHistory.push({ type: 'output', content: 'Usage: open <app_name> or open <filename>' });
                } else {
                    const targetName = args.join(' ');
                    // Check for app by ID or name
                    const appEntry = Object.values(APP_REGISTRY).find(a => a.id === targetName || a.title.toLowerCase() === targetName.toLowerCase());

                    if (appEntry) {
                        const Component = appEntry.component;
                        openWindow(appEntry.id, appEntry.title, <Component />);
                        newHistory.push({ type: 'output', content: `Opening ${appEntry.title}...` });
                        newHistory.push({ type: 'output', content: `Function: Launches the ${appEntry.title} application.` });
                    } else {
                        // Check for file in current directory
                        const file = getChildren(currentPath).find(f => f.name === targetName);
                        if (file) {
                            if (file.type === 'folder') {
                                const Component = APP_REGISTRY['file-explorer'].component;
                                openWindow('file-explorer', file.name, <Component initialPath={file.id} />);
                            } else if (file.appId) {
                                const appConfig = APP_REGISTRY[file.appId];
                                if (appConfig) {
                                    const Component = appConfig.component;
                                    openWindow(file.appId, file.name, <Component file={file} />);
                                }
                            } else if (file.name.endsWith('.txt')) {
                                const Component = APP_REGISTRY['notes'].component;
                                openWindow('notes', file.name, <Component content={file.content} />);
                            }
                            newHistory.push({ type: 'output', content: `Opening ${file.name}...` });
                            newHistory.push({ type: 'output', content: 'Function: Opens the specified file.' });
                        } else {
                            // Check for special "nexr" case
                            if (targetName.toLowerCase() === 'nexr') {
                                const Component = APP_REGISTRY['browser'].component;
                                openWindow('browser', 'Nexr', <Component url="https://usenexr.vercel.app" />);
                                newHistory.push({ type: 'output', content: 'Opening Nexr...' });
                                newHistory.push({ type: 'output', content: 'Function: Opens the Nexr web application.' });
                            } else {
                                newHistory.push({ type: 'output', content: `open: ${targetName}: App or file not found` });
                            }
                        }
                    }
                }
                break;
            case 'whoami':
                newHistory.push({ type: 'output', content: 'guest@ola-os' });
                newHistory.push({ type: 'output', content: 'Function: Displays the current user.' });
                break;
            case 'whereami':
                newHistory.push({ type: 'output', content: currentPath });
                newHistory.push({ type: 'output', content: 'Function: Displays the current directory path.' });
                break;
            case 'about':
                const AboutComponent = APP_REGISTRY['about'].component;
                openWindow('about', 'About Ola', <AboutComponent />);
                newHistory.push({ type: 'output', content: 'Function: Opens the About window.' });
                break;
            case 'truth':
                const quotes = [
                    "The only true wisdom is in knowing you know nothing.",
                    "In the middle of difficulty lies opportunity.",
                    "It does not matter how slowly you go as long as you do not stop.",
                    "God is real.",
                    "She doesn't love you.",
                    "You are the universe experiencing itself.",
                    "still searching..."
                ];
                newHistory.push({ type: 'output', content: quotes[Math.floor(Math.random() * quotes.length)] });
                newHistory.push({ type: 'output', content: 'Function: Reveals a random truth.' });
                break;
            case 'owo':
                const roasts = [
                    "touch grass bro",
                    "cringe",
                    "uwu? really?",
                    "go outside",
                    "seek help"
                ];
                newHistory.push({ type: 'output', content: roasts[Math.floor(Math.random() * roasts.length)] });
                newHistory.push({ type: 'output', content: 'Function: A reality check.' });
                break;
            case 'think':
                const thoughts = [
                    "Do we live in a simulation?",
                    "Why is pizza round but comes in a square box?",
                    "If you punch yourself and it hurts, are you weak or strong?",
                    "What if colors look different to everyone?",
                    "Is water wet?"
                ];
                newHistory.push({ type: 'output', content: thoughts[Math.floor(Math.random() * thoughts.length)] });
                newHistory.push({ type: 'output', content: 'Function: Provokes a random thought.' });
                break;
            case 'ola':
                const statuses = [
                    "hungry for truth as usual",
                    "still single af",
                    "coding at 3am",
                    "chasing dreams",
                    "running on caffeine and hope"
                ];
                newHistory.push({ type: 'output', content: statuses[Math.floor(Math.random() * statuses.length)] });
                newHistory.push({ type: 'output', content: 'Function: Status of the creator.' });
                break;
            case 'sudo':
                newHistory.push({ type: 'output', content: 'Nice try, but you have no power here.' });
                newHistory.push({ type: 'output', content: 'Function: Attempts to elevate privileges (futile).' });
                break;
            case '':
                break;
            default:
                newHistory.push({ type: 'output', content: `Command not found: ${command}` });
        }

        setHistory(newHistory);
        setInput('');
    };

    return (
        <div
            className="h-full w-full bg-black text-green-500 p-4 font-mono text-sm overflow-auto"
            onClick={() => inputRef.current?.focus()}
        >
            {history.map((line, i) => (
                <div key={i} className="mb-1">
                    {line.type === 'input' ? (
                        <div className="flex">
                            <span className="text-blue-400 mr-2">guest@ola-os:{line.path === 'desktop' ? '~' : line.path}$</span>
                            <span>{line.content}</span>
                        </div>
                    ) : (
                        <div className="whitespace-pre-wrap opacity-90">{line.content}</div>
                    )}
                </div>
            ))}

            <div className="flex mt-2">
                <span className="text-blue-400 mr-2">guest@ola-os:{currentPath === 'desktop' ? '~' : currentPath}$</span>
                <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            handleCommand(input);
                        }
                    }}
                    className="flex-1 bg-transparent border-none outline-none text-green-500"
                    autoFocus
                />
            </div>
            <div ref={bottomRef} />
        </div>
    );
};
