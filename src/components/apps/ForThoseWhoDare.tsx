import React, { useState, useEffect, useRef } from 'react';

const MORSE_CODE_MAP: Record<string, string> = {
    'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.', 'G': '--.', 'H': '....', 'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..', 'M': '--', 'N': '-.', 'O': '---', 'P': '.--.', 'Q': '--.-', 'R': '.-.', 'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-', 'Y': '-.--', 'Z': '--..',
    '1': '.----', '2': '..---', '3': '...--', '4': '....-', '5': '.....', '6': '-....', '7': '--...', '8': '---..', '9': '----.', '0': '-----',
    '.': '.-.-.-', ',': '--..--', '?': '..--..', "'": '.----.', '!': '-.-.--', '/': '-..-.', '(': '-.--.', ')': '-.--.-', '&': '.-...', ':': '---...', ';': '-.-.-.', '=': '-...-', '+': '.-.-.', '-': '-....-', '_': '..--.-', '"': '.-..-.', '$': '...-..-', '@': '.--.-.', ' ': '/'
};

const encodeToMorse = (text: string) => {
    return text.toUpperCase().split('').map(char => MORSE_CODE_MAP[char] || char).join(' ');
};

const HIDDEN_MESSAGE = `Not a lot of people know that the real men who built America, the country a lot of people want to go to, are the citizens, not essentially the government—men like Rockefeller, Tesla, Wright Brothers, Edison...
Likewise, even if it looks like our government is against us, let's come together and make do with what you have. Build that company, build that lab, learn that skill.
The fact that you opened this means you're not like the others, let's come together and build something.`;

export const ForThoseWhoDare: React.FC = () => {
    const [step, setStep] = useState<'locked' | 'unlocked'>('locked');
    const [attempts, setAttempts] = useState(0);
    const [input, setInput] = useState('');
    const [message, setMessage] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (step === 'locked') {
            inputRef.current?.focus();
        }
    }, [step]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (attempts === 0) {
            setMessage('Incorrect password');
            setAttempts(1);
            setInput('');
        } else if (attempts === 1) {
            // Second attempt (technically 3rd interaction if counting 0 as 1st)
            // Wait, logic says:
            // 1st click -> Window opens (we are here).
            // Type anything -> "Incorrect password" (Attempt 1)
            // Type anything again -> Unlocks (Attempt 2)

            // Actually user said:
            // First click: Window opens.
            // Type anything -> "Incorrect password" (Attempt 2 in user's list, but 1st submission)
            // Third attempt -> App unlocks.

            setMessage('Incorrect password');
            setAttempts(2);
            setInput('');
        } else {
            setStep('unlocked');
        }
    };

    return (
        <div className="h-full w-full bg-[#121212] text-[#E0E0E0] font-mono flex flex-col p-8 overflow-hidden select-none" onClick={() => inputRef.current?.focus()}>
            {step === 'locked' ? (
                <div className="flex flex-col h-full justify-center items-center relative">
                    <div className="w-full max-w-md">
                        <form onSubmit={handleSubmit} className="relative">
                            <div className="flex items-center text-xl mb-2">
                                <span className="mr-2 text-[#00BFFF]">{'>'}</span>
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    className="bg-transparent border-none outline-none text-[#E0E0E0] w-full caret-[#00BFFF]"
                                    autoFocus
                                    spellCheck={false}
                                />
                            </div>
                            {message && <div className="text-red-500 text-sm mt-2">{message}</div>}
                        </form>

                        <div className="mt-8 text-xs text-gray-600 text-center opacity-50">
                            Hint: a life made to inherit eternity is buried in the dirt
                        </div>
                    </div>
                </div>
            ) : (
                <div className="flex flex-col h-full items-center justify-center text-center animate-in fade-in duration-1000">
                    <div className="mb-12 max-w-lg">
                        <p className="text-lg mb-2">Welcome. The app never had a code.</p>
                        <p className="text-sm opacity-70">The code was trying, not giving up, and coming back.</p>
                        <p className="text-sm opacity-70 mt-2">That’s the real code.</p>
                    </div>

                    <div className="text-[#00FF41] text-xs leading-relaxed max-w-2xl opacity-80 break-words overflow-y-auto max-h-[60vh] p-4 border border-[#00FF41]/10 rounded">
                        {encodeToMorse(HIDDEN_MESSAGE)}
                    </div>
                </div>
            )}
        </div>
    );
};
