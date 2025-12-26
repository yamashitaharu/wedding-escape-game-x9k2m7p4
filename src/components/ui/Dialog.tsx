import type { FC } from 'react';

interface DialogProps {
    isOpen: boolean;
    content: string;
    onClose: () => void;
    speaker?: {
        name: string;
        avatar: string;
    };
}

export const Dialog: FC<DialogProps> = ({ isOpen, content, onClose, speaker }) => {
    if (!isOpen) return null;

    // If speaker is provided, show speech bubble; otherwise show thought bubble
    const isSpeech = !!speaker;

    return (
        <div className="fixed inset-0 bg-slate-900/20 backdrop-blur-[2px] flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
            {isSpeech ? (
                // Speech Bubble with Avatar
                <div className="relative bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl border-2 border-slate-200 animate-in zoom-in-95 duration-300">
                    {/* Speech bubble tail */}
                    <div className="absolute -left-3 top-8 w-6 h-6 bg-white border-l-2 border-b-2 border-slate-200 transform rotate-45"></div>

                    <div className="flex flex-col gap-4">
                        {/* Speaker Info */}
                        <div className="flex items-center gap-3">
                            <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-indigo-200 shrink-0">
                                <img
                                    src={speaker.avatar}
                                    alt={speaker.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-slate-800">{speaker.name}</h3>
                            </div>
                        </div>

                        {/* Speech Content */}
                        <div className="text-slate-700 text-lg font-medium leading-relaxed">
                            {content}
                        </div>
                    </div>

                    <div className="mt-6 flex justify-center">
                        <button
                            onClick={onClose}
                            className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-2 rounded-full text-sm font-bold transition-all hover:scale-105 shadow-md"
                        >
                            閉じる
                        </button>
                    </div>
                </div>
            ) : (
                // Thought Bubble (Original Design)
                <div className="relative bg-white/95 rounded-[2rem] p-8 max-w-sm w-full shadow-2xl border-2 border-slate-200 transform transition-all scale-100 animate-in zoom-in-95 duration-300">
                    {/* Cloud lumps for thought bubble effect */}
                    <div className="absolute -top-4 -left-4 w-12 h-12 bg-white rounded-full border-t-2 border-l-2 border-slate-200"></div>
                    <div className="absolute -bottom-6 right-10 w-8 h-8 bg-white rounded-full border-b-2 border-r-2 border-slate-200"></div>
                    <div className="absolute -bottom-10 right-4 w-4 h-4 bg-white rounded-full border border-slate-200"></div>

                    <div className="flex flex-col items-center text-center gap-4">
                        <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center text-2xl animate-pulse">
                            💭
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-indigo-400 tracking-widest uppercase mb-2">心の声</h3>
                            <div className="text-slate-700 text-lg font-medium leading-relaxed font-handwriting">
                                {content}
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 flex justify-center">
                        <button
                            onClick={onClose}
                            className="bg-indigo-500 hover:bg-indigo-600 text-white px-8 py-2 rounded-full text-sm font-bold transition-all hover:scale-105 shadow-md"
                        >
                            閉じる
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
