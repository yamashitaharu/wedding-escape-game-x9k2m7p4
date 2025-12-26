import type { FC } from 'react';
import type { ViewProps } from './types';

export const EntranceView: FC<ViewProps> = ({ state, dispatch }) => {
    const { foundItems, phase } = state;

    return (
        <div className="relative w-full h-[500px] bg-slate-50 flex flex-col rounded-lg overflow-hidden border border-slate-200">
            {/* Wall background with poster/sign */}
            <div className="h-1/3 bg-slate-100 border-b border-slate-200 relative">
                <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white px-6 py-2 shadow-sm border border-slate-300 rounded-sm">
                    <span className="font-serif italic text-slate-500 tracking-widest">受付</span>
                </div>
            </div>

            {/* Reception Desk Area */}
            <div className="flex-1 bg-white relative p-6 flex flex-col items-center">
                <div className="w-full max-w-2xl flex justify-between gap-8 h-full">
                    {/* Left: Whiteboard Section */}
                    <div className="flex-1 flex flex-col items-center justify-center">
                        <div className="w-full h-40 bg-white border-4 border-slate-300 shadow-md rounded-lg p-3 relative group">
                            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-slate-200 text-slate-600 text-[10px] px-2 rounded">
                                ホワイトボード
                            </div>
                            <div className="h-full flex flex-col gap-2 font-handwriting text-slate-500 text-sm">
                                <div className="border-b border-slate-100 pb-1">TODO リスト:</div>
                                <div className={`${phase !== 'security' ? 'blur-[2px]' : ''} transition-all duration-500 cursor-default`}>
                                    ・年末大掃除<br />
                                    ・<span className="text-red-500 font-bold">MENDANプロジェクト</span><br />
                                    ・社内効率化検討<br />
                                    ・ENDANプロジェクト（今後予定）<br />
                                    ・SHODANプロジェクト（今後予定）
                                </div>
                            </div>

                            {/* Interaction Overlay */}
                            {phase === 'security' && !foundItems.whiteboard && (
                                <button
                                    onClick={() => {
                                        dispatch({ type: 'FOUND_ITEM', payload: 'whiteboard' });
                                        dispatch({ type: 'SHOW_DIALOG', payload: 'ホワイトボードを見た。プロジェクト一覧に「MENDAN」の文字！' });
                                    }}
                                    className="absolute inset-0 bg-blue-500/10 hover:bg-blue-500/20 flex items-center justify-center transition-colors"
                                >
                                    <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded shadow-sm animate-pulse">
                                        詳しく見る
                                    </span>
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Right: Path to Snack Corner */}
                    <div className="flex-1 flex items-center justify-center">
                        <button
                            onClick={() => dispatch({ type: 'SET_VIEW', payload: 'snack-corner' })}
                            className="group relative w-32 h-48 bg-orange-50 border-2 border-dashed border-orange-200 rounded-xl hover:bg-orange-100 transition-all flex flex-col items-center justify-center gap-2"
                        >
                            <span className="text-4xl group-hover:-translate-y-2 transition-transform duration-300">☕</span>
                            <span className="text-xs font-bold text-orange-800 text-center">
                                お菓子コーナー
                            </span>
                            <div className="absolute bottom-2 text-orange-300">→</div>
                        </button>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 text-center">
                <button
                    onClick={() => dispatch({ type: 'SET_VIEW', payload: 'center' })}
                    className="text-slate-500 hover:text-slate-800 text-sm font-medium transition-colors"
                >
                    ↓ 廊下へ戻る
                </button>
            </div>
        </div>
    );
};
