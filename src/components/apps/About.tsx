import React from 'react';

export const About: React.FC = () => {
    return (
        <div className="h-full w-full bg-gradient-to-br from-purple-600 to-blue-600 text-white p-8 flex flex-col items-center justify-center text-center">
            <h1 className="text-4xl font-bold mb-4">OlaOS</h1>
            <p className="text-xl opacity-90">Version 1.0.0</p>
            <p className="mt-4 max-w-md">
                A demo operating system built with React, TypeScript, and TailwindCSS.
            </p>
            <p className="mt-8 text-sm opacity-75">Created by Ola Otesile</p>
        </div>
    );
};
