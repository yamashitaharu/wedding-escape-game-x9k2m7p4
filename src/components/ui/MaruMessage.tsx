import type { FC } from 'react';

interface MaruMessageProps {
    messages: string[];
    showNotif: boolean;
    isEndingOrFile: boolean;
}

export const MaruMessage: FC<MaruMessageProps> = ({ messages, showNotif, isEndingOrFile }) => {
    // If no messages and no notification, render nothing to save space
    if (messages.length === 0 && !showNotif) return null;
    if (isEndingOrFile) return null;

    return (
        <div className="fixed top-24 left-8 max-w-[280px] w-full z-50 flex flex-col gap-4 pointer-events-none">
            {/* Notification Badge / Avatar */}
            {showNotif && (
                <div className="absolute -left-2 -top-2 z-50 animate-bounce">
                    <span className="flex h-4 w-4 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 border-2 border-white"></span>
                    </span>
                </div>
            )}

            {messages.map((msg, idx) => (
                <div key={idx} className="flex gap-3 animate-in slide-in-from-left-6 duration-500 pointer-events-auto items-start">
                    <div className="w-12 h-12 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center shrink-0 overflow-hidden shadow-sm">
                        <span className="text-2xl">👨🏻</span>
                    </div>
                    <div className="flex flex-col items-start pt-1">
                        <span className="text-[10px] text-slate-500 mb-1 ml-1 font-bold">まる</span>
                        <div className="bg-[#06c755] text-white p-3.5 rounded-2xl rounded-tl-none shadow-lg text-sm leading-relaxed relative text-left border border-[#05b34c]">
                            {msg}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};
