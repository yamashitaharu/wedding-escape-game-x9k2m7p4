import type { FC } from 'react';
import type { ViewProps } from './types';

export const MatsuiDeskView: FC<ViewProps> = ({ state, dispatch }) => {
    const { foundItems, phase } = state;

    return (
        <div className="relative w-full h-[500px] bg-stone-200 rounded-lg overflow-hidden shadow-inner border border-stone-300">
            {/* Desk Surface Texture - Darker wood for professional feel */}
            <div className="absolute inset-x-0 bottom-0 h-3/4 bg-[#5c4033] shadow-inner border-t-8 border-[#3e2b22] flex items-center justify-center overflow-hidden">
                {/* Wood Grain Pattern Overlay */}
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] bg-blend-overlay mix-blend-multiply"></div>

                {/* Desk Mat */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-4/5 bg-slate-800/10 rounded-sm blur-sm"></div>
            </div>

            {/* Wall Background */}
            <div className="absolute top-0 w-full h-1/4 bg-slate-100 border-b border-stone-300 shadow-sm"></div>

            {/* Content Area - Placed items on the desk */}
            <div className="relative h-full p-6 w-full max-w-4xl mx-auto">

                {phase === 'password' ? (
                    <div className="relative w-full h-full">

                        {/* 1. Memo (Hidden in Drawer - Bottom Right) */}
                        <div className="absolute bottom-0 right-12 w-64">
                            <button
                                onClick={() => {
                                    dispatch({ type: 'FOUND_ITEM', payload: 'memo' });
                                    dispatch({ type: 'SHOW_DIALOG', payload: '引き出しから破れたメモを発見！「12__」と書いてある...後ろの2桁が破れている。' });
                                }}
                                className={`group relative w-full h-24 bg-[#e8e4db] rounded-t-lg shadow-2xl border-t border-[#d3cdc0] transition-transform hover:-translate-y-4 ${foundItems.memo ? 'translate-y-0' : 'translate-y-2'}`}
                            >
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center opacity-50 group-hover:opacity-100 transition-opacity">
                                    <div className="w-24 h-2 bg-[#d3cdc0] rounded-full mb-2"></div>
                                    <span className="text-xs font-bold text-[#8c857b] uppercase tracking-widest">Desk Drawer</span>
                                </div>

                                {foundItems.memo && (
                                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-32 h-24 bg-yellow-100 shadow-lg rotate-3 p-3 font-handwriting text-slate-700 text-sm border border-yellow-200 animate-in slide-in-from-bottom-4">
                                        <p>PASS Checklist:</p>
                                        <p className="font-bold text-lg mt-1">12__</p>
                                        <p className="text-[10px] text-red-500 mt-1">*Don't forget!</p>
                                    </div>
                                )}
                            </button>
                        </div>

                        {/* 2. Photo Frame (Standing on Desk - Left) */}
                        <button
                            onClick={() => {
                                dispatch({ type: 'FOUND_ITEM', payload: 'photo' });
                                dispatch({ type: 'SHOW_DIALOG', payload: '写真立てを見た。まると松井さん、そして薔薇の花束...プロポーズの幸せな瞬間だ！日付: 2025.12.20' });
                            }}
                            className="absolute top-[35%] left-16 md:left-32 w-40 h-52 transition-transform hover:scale-105 hover:-rotate-1 origin-bottom-center"
                        >
                            <div className={`relative w-full h-full bg-white border-8 border-[#4a3b32] shadow-[10px_10px_20px_rgba(0,0,0,0.3)] flex items-center justify-center p-2 transform rotate-2 ${foundItems.photo ? 'ring-4 ring-green-400/50' : ''}`}>
                                <div className="w-full h-full bg-slate-100 flex flex-col items-center justify-center overflow-hidden relative">
                                    {/* Placeholder Image Art */}
                                    {/* Photo Content */}
                                    <div className="flex items-end justify-center gap-1 mb-2 z-10">
                                        <span className="text-3xl">🤵‍♂️</span> {/* Matsui */}
                                        <span className="text-3xl">🌹</span> {/* Roses */}
                                        <span className="text-3xl">🤵</span> {/* Maru */}
                                    </div>
                                    <div className="absolute bottom-2 text-[6px] font-mono bg-white/80 px-1 rounded">2025.12.20 Propose</div>
                                </div>
                                {/* Reflection */}
                                <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-white/20 to-transparent pointer-events-none"></div>
                            </div>
                            <div className="absolute -bottom-4 inset-x-4 h-4 bg-black/20 blur-md rounded-full transform scale-x-90"></div>
                        </button>

                        {/* 3. Calendar (Standing on Desk - Middle/Right) */}
                        <button
                            onClick={() => {
                                dispatch({ type: 'FOUND_ITEM', payload: 'calendar' });
                                dispatch({ type: 'SHOW_DIALOG', payload: 'デスクのカレンダーを確認。12月20日に大きくハートマークが...大切な日だ！' });
                            }}
                            className="absolute top-[40%] right-1/3 w-48 h-40 transition-transform hover:scale-105 origin-bottom-center"
                        >
                            <div className={`relative w-full h-full bg-white rounded-lg shadow-[5px_10px_15px_rgba(0,0,0,0.1)] flex flex-col transform -rotate-2 border border-slate-200 ${foundItems.calendar ? 'ring-4 ring-green-400/50' : ''}`}>
                                {/* Spiral binding */}
                                <div className="absolute -top-4 left-0 w-full flex justify-evenly px-2">
                                    {[...Array(6)].map((_, i) => (
                                        <div key={i} className="w-4 h-8 border-2 border-slate-400 rounded-full bg-slate-100 shadow-sm"></div>
                                    ))}
                                </div>
                                <div className="mt-4 flex-1 p-3 flex flex-col">
                                    <div className="text-center border-b border-red-500 pb-1 mb-1">
                                        <span className="text-3xl font-bold text-slate-800">12</span>
                                        <span className="text-xs text-slate-500 ml-1">December</span>
                                    </div>
                                    <div className="grid grid-cols-7 gap-1 text-[8px] text-center text-slate-400 mt-1">
                                        <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
                                        <span className="col-span-1"></span>
                                        {/* Simplified Grid */}
                                        {[...Array(20)].map((_, i) => (
                                            <span key={i} className={`flex items-center justify-center rounded-sm ${i + 1 === 20 ? 'bg-red-100 text-red-600 font-bold relative' : ''}`}>
                                                {i + 1}
                                                {i + 1 === 20 && <div className="absolute -top-1 -right-1 text-[10px]">❤️</div>}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="absolute -bottom-2 inset-x-2 h-2 bg-black/20 blur-sm rounded-full"></div>
                        </button>

                    </div>
                ) : (
                    <div className="flex items-center justify-center h-full">
                        <div className="bg-white/90 p-6 rounded-lg shadow-xl backdrop-blur text-center max-w-sm">
                            <span className="text-4xl block mb-2">✨</span>
                            <h3 className="text-lg font-bold text-slate-800 mb-1">チェック完了</h3>
                            <div className="text-slate-500 text-sm">ここにはもう用はないようだ...</div>
                            <div className="mt-4 text-xs font-mono text-slate-400">Desk clear.</div>
                        </div>
                    </div>
                )}
            </div>

            {/* Navigation */}
            <div className="absolute bottom-4 w-full flex justify-center">
                <button
                    onClick={() => dispatch({ type: 'SET_VIEW', payload: 'center' })}
                    className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-6 py-2 rounded-full text-sm font-medium shadow-lg transition-transform hover:scale-105"
                >
                    <span>↩</span>
                    <span>オフィス中央へ戻る</span>
                </button>
            </div>
        </div>
    );
};
