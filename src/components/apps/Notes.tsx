import React, { useState } from 'react';

interface NotesProps {
    content?: string;
}

export const Notes: React.FC<NotesProps> = ({ content = '' }) => {
    const [text, setText] = useState(content);

    return (
        <div className="h-full w-full bg-yellow-50 text-slate-800 flex flex-col">
            <div className="h-8 bg-yellow-100 border-b border-yellow-200 flex items-center px-4 text-xs text-yellow-800 font-medium">
                Notes
            </div>
            <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="flex-1 w-full p-4 bg-transparent resize-none outline-none font-mono text-sm leading-relaxed"
                placeholder="Type your thoughts here..."
                autoFocus
            />
        </div>
    );
};
