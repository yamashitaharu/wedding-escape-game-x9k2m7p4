import type { FC } from 'react';
import type { ViewProps } from './types';

export const MeetingRoomView: FC<ViewProps> = ({ state, dispatch }) => {
    const { foundItems, phase } = state;

    return (
        <div className="relative w-full h-[500px] bg-slate-50 flex flex-col rounded-lg overflow-hidden">
            {/* Room Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-200">
                {/* Window suggestion */}
                <div className="absolute top-10 left-10 w-32 h-40 bg-blue-200/20 border border-blue-200 opacity-50 skew-y-6"></div>
            </div>

            {/* Room Background Elements */}
            <div className="absolute inset-0 pointer-events-none">
                {/* Plant (Left) */}
                <div className="absolute bottom-0 left-10 text-[100px] opacity-20 filter blur-sm">🪴</div>
                {/* Table (Center-Bottom) */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-slate-200 rounded-t-xl opacity-50 skew-x-12"></div>
            </div>

            {/* Miyamoto / Content Area */}
            <div className="relative z-10 flex-1 flex items-center justify-center p-8 w-full max-w-4xl mx-auto">
                <div className="relative w-full h-full flex flex-row items-end justify-center gap-8">

                    {/* 1. Miyamoto (Shadow -> Person) - Visible ONLY after MENDAN found */}
                    {phase === 'security' && foundItems.whiteboard && !foundItems.miyamoto && (
                        <button
                            onClick={() => {
                                dispatch({ type: 'FOUND_ITEM', payload: 'miyamoto' });
                                dispatch({ type: 'SHOW_DIALOG', payload: 'あ、宮本さんたばこから帰ってきたみたい' });
                            }}
                            className="group relative flex flex-col items-center animate-in fade-in duration-1000 cursor-pointer"
                        >
                            {/* Improved Artistic Shadow - "The Thinker" / Sitting Pose */}
                            <div className="relative w-64 h-80">
                                {/* Chair Shadow */}
                                <div className="absolute bottom-0 left-10 w-20 h-40 bg-slate-900/40 blur-sm rounded-t-lg skew-x-6"></div>
                                {/* Person Shadow - Artistic/Abstract Silhouette */}
                                <div className="absolute bottom-10 left-12 w-48 h-64 bg-slate-800 rounded-[40%_60%_70%_30%_/_40%_50%_60%_50%] opacity-90 blur-[1px] shadow-2xl group-hover:scale-105 transition-all duration-700 ease-in-out"
                                    style={{
                                        boxShadow: '10px 10px 40px rgba(0,0,0,0.5)'
                                    }}
                                >
                                    {/* Head/Shoulder hint */}
                                    <div className="absolute -top-10 left-10 w-24 h-24 bg-slate-800 rounded-full blur-[2px]"></div>
                                </div>
                            </div>

                            <span className="absolute bottom-20 -right-8 bg-slate-900 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
                                人影がある・・・
                            </span>
                        </button>
                    )}

                    {/* 2. Miyamoto Appears - Select Action */}
                    {phase === 'security' && foundItems.miyamoto && !foundItems.askedMiyamoto && (
                        <div className="w-full max-w-lg bg-white rounded-xl shadow-2xl p-8 border border-slate-100 animate-in zoom-in-95 duration-300 relative z-20">
                            <div className="flex items-center gap-6 mb-6">
                                <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center overflow-hidden border-2 border-indigo-200">
                                    <img
                                        src="https://ca.slack-edge.com/T22FGMJD8-U04RNR9LYAZ-ced6f0ab12e6-512"
                                        alt="宮本"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-slate-800">宮本さん</h3>
                                    <p className="text-slate-500 text-sm">セールスマネージャー / タバコ休憩帰り</p>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <button
                                    onClick={() => {
                                        dispatch({ type: 'FOUND_ITEM', payload: 'askedMiyamoto' });
                                        dispatch({ type: 'SET_MIYAMOTO_ANSWER', payload: 'tobacco' });
                                        dispatch({
                                            type: 'SHOW_DIALOG_WITH_SPEAKER',
                                            payload: {
                                                content: '僕は焼きそばが好きですかねぇ〜',
                                                speaker: {
                                                    name: '宮本さん',
                                                    avatar: 'https://ca.slack-edge.com/T22FGMJD8-U04RNR9LYAZ-ced6f0ab12e6-512'
                                                }
                                            }
                                        });
                                    }}
                                    className="w-full p-4 text-left border rounded-lg hover:bg-slate-50 transition-colors flex justify-between items-center group"
                                >
                                    <span className="font-medium text-slate-700">「たばこ帰りの宮本さんに聞く」</span>
                                    <span className="text-slate-400 group-hover:text-blue-500">→</span>
                                </button>
                                <button
                                    onClick={() => {
                                        dispatch({ type: 'FOUND_ITEM', payload: 'askedMiyamoto' });
                                        dispatch({ type: 'SET_MIYAMOTO_ANSWER', payload: 'direct' });
                                        dispatch({ type: 'SHOW_DIALOG', payload: 'よし、真正面から聞いてみよう！(入力フォームへ)' });
                                    }}
                                    className="w-full p-4 text-left border rounded-lg hover:bg-slate-50 transition-colors flex justify-between items-center group"
                                >
                                    <span className="font-medium text-slate-700">「直接聞く」</span>
                                    <span className="text-slate-400 group-hover:text-green-500">→</span>
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Default State (Just the room) */}
                    {(!foundItems.miyamoto || foundItems.askedMiyamoto) && (
                        <div className="text-center opacity-50 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                            <div className="text-6xl mb-4">🪴</div>
                            <p className="font-mono text-slate-400">共用エリア / 会議室</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Back Button */}
            <div className="p-4 border-t border-slate-200 bg-white/50 backdrop-blur-sm">
                <button
                    onClick={() => dispatch({ type: 'SET_VIEW', payload: 'center' })}
                    className="w-full py-2 text-slate-500 hover:text-slate-800 font-medium transition-colors"
                >
                    ← 廊下へ戻る
                </button>
            </div>
        </div>
    );
};
