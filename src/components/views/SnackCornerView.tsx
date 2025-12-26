import type { FC } from 'react';
import type { ViewProps } from './types';

export const SnackCornerView: FC<ViewProps> = ({ state, dispatch }) => {
    const { foundItems, phase } = state;

    return (
        <div className="relative w-full h-[500px] bg-rose-50 flex flex-col rounded-lg overflow-hidden border border-rose-100">
            {/* Header / Sign */}
            <div className="bg-white p-4 text-center border-b border-rose-100 shadow-sm">
                <h2 className="text-rose-400 font-bold tracking-widest text-sm">かごいっぱいのおかし</h2>
            </div>

            {/* Content: Snack Basket */}
            <div className="flex-1 flex flex-col items-center justify-center p-8 relative">
                <div className="relative group w-64 h-64">
                    {/* Basket Container */}
                    <div className="absolute inset-0 bg-amber-100 rounded-full opacity-50 blur-xl scale-75 group-hover:scale-100 transition-transform duration-500"></div>
                    <div className="relative z-10 w-full h-full bg-white/80 backdrop-blur-sm rounded-2xl border-2 border-amber-200 shadow-xl flex flex-col items-center justify-center p-4">
                        <div className="text-6xl mb-2 group-hover:-translate-y-2 transition-transform duration-300">🧺</div>
                        <div className="text-2xl mb-4 tracking-widest">🍬🍫🍪</div>
                        <div className="text-xs font-bold text-amber-800 uppercase">みんなのおやつ</div>

                        {phase === 'final' && !foundItems.key && (
                            <button
                                onClick={() => {
                                    dispatch({ type: 'FOUND_ITEM', payload: 'key' });
                                    dispatch({ type: 'SHOW_DIALOG', payload: 'お菓子の山をかき分けて、カゴの底を探った...鍵を発見！これで出口のドアが開けられる！' });
                                }}
                                className="mt-4 bg-rose-500 hover:bg-rose-600 text-white px-6 py-2 rounded-full shadow-lg font-bold text-sm animate-bounce"
                            >
                                🔍 探す
                            </button>
                        )}

                        {foundItems.key && (
                            <div className="mt-4 flex items-center gap-2 text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-200 animate-in zoom-in">
                                <span>🔑</span>
                                <span className="text-xs font-bold">鍵を発見！</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Navigation Bar */}
            <div className="bg-white p-4 border-t border-rose-100 flex justify-between">
                <button
                    onClick={() => dispatch({ type: 'SET_VIEW', payload: 'entrance' })}
                    className="text-rose-400 hover:text-rose-600 text-sm font-medium transition-colors"
                >
                    ← エントランス
                </button>

                {foundItems.key && (
                    <button
                        onClick={() => dispatch({ type: 'SET_VIEW', payload: 'exit' })}
                        className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-md animate-pulse"
                    >
                        出口へ →
                    </button>
                )}
            </div>
        </div>
    );
};
