import type { FC, ReactNode, Dispatch } from 'react';
import type { GameAction, GameState } from '../../types';
import { MESSAGES } from '../../utils/constants';

interface PhaseProps {
    state: GameState;
    dispatch: Dispatch<GameAction>;
    renderView: () => ReactNode;
}

export const FilePhase: FC<PhaseProps> = ({ state, dispatch, renderView }) => {
    const { foundItems, maruMessages, message } = state;

    const sendEmail = () => {
        if (foundItems.file) {
            dispatch({ type: 'SET_MESSAGE', payload: MESSAGES.EMAIL_SENDING });
            dispatch({ type: 'SET_PROGRESS', payload: 85 });
            setTimeout(() => {
                dispatch({ type: 'FOUND_ITEM', payload: 'printerMessage' });
                dispatch({ type: 'SET_PHASE', payload: 'final' });
                dispatch({ type: 'SET_MESSAGE', payload: '' });
                dispatch({ type: 'SET_VIEW', payload: 'printer' });
                dispatch({ type: 'SHOW_DIALOG', payload: MESSAGES.EMAIL_DONE });
            }, 2000);
        }
    };

    return (
        <div className="flex flex-col gap-6 h-full">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div>
                    <span className="text-xs font-bold text-red-500 tracking-wider uppercase">フェーズ 3 (最終)</span>
                    <h2 className="text-xl font-bold text-slate-800">報告書提出</h2>
                </div>
                <div className="text-xs text-slate-500 max-w-[200px] text-right">
                    PDFファイルを探して、メールに添付してください。
                </div>
            </div>

            {/* Maru's Message (Notification Style) */}
            {maruMessages && maruMessages.length > 0 && (
                <div className="bg-blue-50/50 border border-blue-100 p-3 rounded-lg flex gap-3 animate-in slide-in-from-top-2">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                        👩‍💼
                    </div>
                    <div className="text-sm text-slate-700">
                        <span className="font-bold block text-slate-900">まる</span>
                        {maruMessages[maruMessages.length - 1]}
                    </div>
                </div>
            )}

            {/* Main Game View */}
            <div className="flex-1 relative min-h-[400px]">
                {renderView()}
            </div>

            {/* Email Interface */}
            <div className="bg-slate-50 border-t border-slate-200 -mx-6 -mb-6 p-6">
                <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
                    {/* Fake Email Header */}
                    <div className="bg-slate-100 px-4 py-2 border-b border-slate-200 flex justify-between items-center">
                        <span className="font-bold text-slate-600 text-sm">新規メッセージ</span>
                        <div className="flex gap-1">
                            <div className="w-3 h-3 rounded-full bg-slate-300"></div>
                            <div className="w-3 h-3 rounded-full bg-slate-300"></div>
                        </div>
                    </div>

                    {/* Email Body */}
                    <div className="p-4 space-y-3">
                        <div className="flex gap-2 text-sm border-b border-slate-100 pb-2">
                            <span className="text-slate-400 w-16">To:</span>
                            <span className="text-slate-800 font-mono">iwase-boss@zenoffice.co.jp</span>
                        </div>
                        <div className="flex gap-2 text-sm border-b border-slate-100 pb-2">
                            <span className="text-slate-400 w-16">件名:</span>
                            <span className="text-slate-800">【報告】MENDANプロジェクト完了の件</span>
                        </div>

                        {/* Attachment Area */}
                        <div className="py-4 min-h-[100px] bg-slate-50/50 rounded border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400 transition-colors">
                            {foundItems.file ? (
                                <div className="flex items-center gap-3 bg-white p-3 rounded border border-blue-200 shadow-sm animate-in zoom-in">
                                    <span className="text-2xl text-red-500">📄</span>
                                    <div className="text-left">
                                        <div className="text-sm font-bold text-slate-700">MENDAN_報告書_1226.pdf</div>
                                        <div className="text-xs text-slate-400">1.2 MB</div>
                                    </div>
                                    <div className="ml-2 text-green-500">✔ 添付済み</div>
                                </div>
                            ) : (
                                <>
                                    <span className="text-2xl mb-2">📎</span>
                                    <span className="text-sm">報告書ファイルを検索中...</span>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Send Button Toolbar */}
                    <div className="bg-slate-50 p-3 border-t border-slate-200 flex justify-between items-center">
                        <button className="text-slate-400 hover:text-slate-600">🗑️</button>
                        <button
                            onClick={sendEmail}
                            disabled={!foundItems.file}
                            className={`flex items-center gap-2 px-6 py-2 rounded font-bold transition-all shadow-sm ${foundItems.file
                                ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer'
                                : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                                }`}
                        >
                            <span>送信する</span>
                            <span>✈️</span>
                        </button>
                    </div>
                </div>

                {message && (
                    <div className="mt-3 text-center text-sm text-slate-500 animate-pulse">
                        {message}
                    </div>
                )}
            </div>
        </div>
    );
};
