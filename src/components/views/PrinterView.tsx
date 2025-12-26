import type { FC } from 'react';
import type { ViewProps } from './types';

export const PrinterView: FC<ViewProps> = ({ state, dispatch }) => {
    const { foundItems, phase } = state;

    return (
        <div className="relative w-full h-96 sm:h-[500px] md:h-[600px] bg-gray-100 rounded-lg overflow-hidden border-4 border-gray-400">
            <div className="absolute inset-0 bg-slate-200 flex items-center justify-center p-8">
                <div className="flex gap-8 items-end max-w-4xl w-full">
                    {/* Printer Unit */}
                    <div className="w-1/2 flex flex-col items-center">
                        <div className="w-64 h-56 bg-white border-2 border-slate-300 rounded-lg shadow-xl relative flex flex-col items-center">
                            {/* Screen */}
                            <div className="w-48 h-16 bg-blue-500 rounded mt-4 border-b-4 border-blue-600 relative overflow-hidden group hover:bg-blue-400 transition-colors cursor-pointer">
                                <div className="absolute inset-0 flex items-center justify-center text-white font-mono text-xs animate-pulse">
                                    {foundItems.printerMessage ? 'PRINTING COMPLETE' : 'READY'}
                                </div>
                            </div>
                            {/* Paper Tray */}
                            <div className="absolute bottom-4 w-40 h-2 bg-slate-300 rounded"></div>
                            <div className="absolute -bottom-6 w-48 h-8 bg-white border-2 border-slate-300 rounded shadow-sm transform skew-x-12"></div>

                            {/* Output */}
                            {foundItems.printerMessage && (
                                <div className="absolute top-24 w-40 h-48 bg-[#fdfbf7] shadow-lg border-4 border-double border-orange-200 p-4 text-[7px] leading-relaxed animate-in slide-in-from-top-10 duration-1000 rotate-6 hover:rotate-0 transition-transform hover:scale-150 origin-top z-50 font-serif flex flex-col">
                                    <div className="text-right text-slate-400 mb-2 italic">To: Matsui</div>
                                    <div className="flex-1">
                                        <p className="mb-2">お疲れさまです、<br />松井さん。</p>
                                        <p className="mb-2">いつもありがとう。<br />これからも二人で<br />お幸せに。</p>
                                        <div className="mt-2 pt-2 border-t border-orange-100">
                                            <p className="font-bold text-red-500">鍵のありかは:<br />🍬の奥底</p>
                                        </div>
                                    </div>
                                    <div className="text-right text-slate-500 mt-2">岩瀬より</div>
                                </div>
                            )}
                        </div>
                        <div className="w-72 h-32 bg-slate-700 rounded-b-lg shadow-2xl mt-[-4px] relative">
                            <div className="absolute top-4 left-4 w-full h-2 bg-slate-600/50"></div>
                        </div>
                    </div>

                    {/* Side Shelf */}
                    <div className="w-1/3 h-80 bg-[#8b5a2b] shadow-2xl rounded-t-lg border-x-8 border-[#5c3a1e] relative perspective-1000">
                        {/* Shelf Levels */}
                        <div className="absolute top-1/3 left-0 w-full h-4 bg-[#5c3a1e] shadow-inner"></div>
                        <div className="absolute top-2/3 left-0 w-full h-4 bg-[#5c3a1e] shadow-inner"></div>

                        {/* Files on Shelf */}
                        <div className="absolute top-10 left-4 flex gap-1">
                            <div className="w-4 h-20 bg-blue-800 rounded-l shadow-sm transform -rotate-3"></div>
                            <div className="w-4 h-20 bg-red-800 rounded-l shadow-sm"></div>
                            <div className="w-4 h-20 bg-yellow-800 rounded-l shadow-sm transform rotate-2"></div>
                        </div>

                        {/* Target File */}
                        {phase === 'file' && !foundItems.file && (
                            <button
                                onClick={() => {
                                    dispatch({ type: 'FOUND_ITEM', payload: 'file' });
                                    dispatch({ type: 'SHOW_DIALOG', payload: '棚の中から「MENDAN_報告書_1226.pdf」を発見！これだ！' });
                                }}
                                className="absolute top-[40%] right-6 w-8 h-24 bg-white border border-slate-300 shadow-md hover:-translate-x-4 transition-transform cursor-pointer group"
                            >
                                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[8px] font-bold text-slate-500 rotate-90 w-20 text-center group-hover:text-blue-600">
                                    MENDAN_REPORT
                                </span>
                            </button>
                        )}

                        {/* Decorative Box */}
                        <div className="absolute bottom-4 left-4 w-20 h-16 bg-[#e8e4db] shadow-inner flex items-center justify-center text-[#8c857b] text-[10px] font-bold border border-[#d3cdc0]">
                            MISC
                        </div>
                    </div>
                </div>
            </div>
            <div className="absolute bottom-2 left-2 right-2">
                <button
                    onClick={() => dispatch({ type: 'SET_VIEW', payload: 'center' })}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-bold"
                >
                    → オフィス中央へ移動
                </button>
            </div>
        </div>
    );
};
