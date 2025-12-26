import type { FC, Dispatch } from 'react';
import type { GameAction } from '../../types';

interface PhaseProps {
    dispatch: Dispatch<GameAction>;
}

export const TitlePhase: FC<PhaseProps> = ({ dispatch }) => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[500px] text-slate-700 animate-in fade-in duration-1000 relative overflow-hidden">
            {/* Office Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                    backgroundImage: `repeating-linear-gradient(0deg, #0f172a 0px, #0f172a 1px, transparent 1px, transparent 40px),
                                     repeating-linear-gradient(90deg, #0f172a 0px, #0f172a 1px, transparent 1px, transparent 40px)`,
                }}></div>
            </div>

            {/* Office Icons Decoration */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-10 left-10 text-6xl opacity-10 animate-pulse">💼</div>
                <div className="absolute top-20 right-20 text-5xl opacity-10 animate-pulse delay-300">🖥️</div>
                <div className="absolute bottom-20 left-20 text-5xl opacity-10 animate-pulse delay-500">📊</div>
                <div className="absolute bottom-10 right-10 text-6xl opacity-10 animate-pulse delay-700">☕</div>
            </div>

            <div className="max-w-3xl text-center space-y-12 z-10 px-4">
                {/* Main Title */}
                <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-1000">
                    <div className="inline-block">
                        <div className="text-sm font-mono text-slate-400 mb-2 tracking-widest">ESCAPE GAME</div>
                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-800 leading-tight tracking-tight">
                            Zenofficeからの脱出
                        </h1>
                        <div className="mt-4 text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-red-500 to-orange-500">
                            〜新婚さんはお早めに〜
                        </div>
                    </div>
                </div>

                {/* Office Building Visual */}
                <div className="animate-in zoom-in duration-700 delay-300">
                    <div className="text-8xl sm:text-9xl mb-4 filter drop-shadow-lg">🏢</div>
                    <p className="text-slate-500 text-sm font-mono">
                        Time: 18:30 | Location: Zenoffice
                    </p>
                </div>

                {/* Start Button */}
                <div className="animate-in slide-in-from-bottom-4 duration-1000 delay-500">
                    <button
                        onClick={() => {
                            dispatch({ type: 'SET_PHASE', payload: 'opening' });
                        }}
                        className="group relative inline-flex h-14 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-10 font-bold text-white text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
                    >
                        <span className="mr-3 text-2xl">🎮</span>
                        <span>ゲームスタート</span>
                        <div className="absolute right-4 translate-x-full opacity-0 transition-all group-hover:-translate-x-0 group-hover:opacity-100">
                            →
                        </div>
                    </button>

                    <p className="mt-4 text-xs text-slate-400">
                        クリックしてゲームを開始
                    </p>
                </div>
            </div>
        </div>
    );
};
