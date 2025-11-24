import React from 'react';
import { useWindowStore } from '../../store/useWindowStore';
import { Window } from './Window';

export const WindowManager: React.FC = () => {
    const { windows } = useWindowStore();

    return (
        <div className="absolute inset-0 pointer-events-none z-20">
            {/* pointer-events-none allows clicking through to desktop where there are no windows */}
            {/* But windows themselves need pointer-events-auto, which they have by default */}
            <div className="relative w-full h-full pointer-events-none">
                {/* Actually, if we make this pointer-events-auto, it blocks desktop. 
            We need the container to be none, and children to be auto.
            But children are absolute positioned.
        */}
                {windows.map((window) => (
                    <div key={window.id} className="pointer-events-auto">
                        <Window window={window} />
                    </div>
                ))}
            </div>
        </div>
    );
};
