import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCw, X } from 'lucide-react';

interface BrowserProps {
    url?: string;
    file?: any;
}

export const Browser: React.FC<BrowserProps> = ({ url: initialUrl, file }) => {
    const [url, setUrl] = useState(initialUrl || file?.url || 'https://www.google.com/webhp?igu=1');
    const [inputUrl, setInputUrl] = useState(url);
    const [isLoading, setIsLoading] = useState(false);

    const handleNavigate = (e: React.FormEvent) => {
        e.preventDefault();
        let target = inputUrl;
        if (!target.startsWith('http')) {
            target = 'https://' + target;
        }
        // Basic safety block (very primitive)
        if (target.includes('malware') || target.includes('virus')) {
            alert('Unsafe URL blocked!');
            return;
        }
        setUrl(target);
        setInputUrl(target);
        setIsLoading(true);
    };

    return (
        <div className="h-full w-full bg-slate-50 flex flex-col">
            {/* Toolbar */}
            <div className="h-10 bg-slate-100 border-b border-slate-200 flex items-center px-2 gap-2">
                <div className="flex gap-1">
                    <button className="p-1.5 hover:bg-slate-200 rounded text-slate-600">
                        <ArrowLeft size={16} />
                    </button>
                    <button className="p-1.5 hover:bg-slate-200 rounded text-slate-600">
                        <ArrowRight size={16} />
                    </button>
                    <button
                        onClick={() => { setIsLoading(true); const u = url; setUrl(''); setTimeout(() => setUrl(u), 10); }}
                        className="p-1.5 hover:bg-slate-200 rounded text-slate-600"
                    >
                        <RotateCw size={16} className={isLoading ? "animate-spin" : ""} />
                    </button>
                </div>

                <form onSubmit={handleNavigate} className="flex-1">
                    <input
                        type="text"
                        value={inputUrl}
                        onChange={(e) => setInputUrl(e.target.value)}
                        className="w-full h-7 px-3 rounded-full bg-white border border-slate-300 text-sm focus:outline-none focus:border-blue-400 transition-colors"
                        placeholder="Search or enter website name"
                    />
                </form>
            </div>

            {/* Content */}
            <div className="flex-1 relative bg-white">
                {url ? (
                    <iframe
                        src={url}
                        className="w-full h-full border-none"
                        title="Browser"
                        onLoad={() => setIsLoading(false)}
                        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-presentation"
                    />
                ) : (
                    <div className="flex items-center justify-center h-full text-slate-400">
                        Enter a URL to browse
                    </div>
                )}
            </div>
        </div>
    );
};
