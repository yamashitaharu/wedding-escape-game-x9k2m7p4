import type { FC, ReactNode, Dispatch } from 'react';
import type { GameAction, GameState } from '../../types';
import { MESSAGES, SECURITY_SOLUTION_Q1, SECURITY_SOLUTION_Q2 } from '../../utils/constants';

interface PhaseProps {
    state: GameState;
    dispatch: Dispatch<GameAction>;
    renderView: () => ReactNode;
}

export const SecurityPhase: FC<PhaseProps> = ({ state, dispatch, renderView }) => {
    const { foundItems, securityAnswers, miyamotoAnswer, message } = state;

    const checkSecurity = () => {
        const answer2 = securityAnswers.q2.toLowerCase();
        const isYakisoba = SECURITY_SOLUTION_Q2.some(s => answer2.includes(s));

        if (securityAnswers.q1.toLowerCase().includes(SECURITY_SOLUTION_Q1) &&
            (isYakisoba || miyamotoAnswer === 'direct')) {
            dispatch({ type: 'SET_MESSAGE', payload: MESSAGES.SECURITY_SUCCESS });
            dispatch({ type: 'SET_PROGRESS', payload: 66 });
            dispatch({ type: 'SET_TIME', payload: '19:00' });
            setTimeout(() => {
                dispatch({ type: 'SET_PHASE', payload: 'file' });
                dispatch({ type: 'SET_MESSAGE', payload: '' });
                dispatch({ type: 'SHOW_DIALOG', payload: MESSAGES.SECURITY_DIALOG });
            }, 1500);
        } else {
            dispatch({ type: 'SET_MESSAGE', payload: MESSAGES.SECURITY_FAIL });
        }
    };

    return (
        <div className="flex flex-col gap-6 h-full">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div>
                    <span className="text-xs font-bold text-blue-600 tracking-wider uppercase">フェーズ 2</span>
                    <h2 className="text-xl font-bold text-slate-800">本人確認</h2>
                </div>
                <div className="text-xs text-slate-500 max-w-[200px] text-right">
                    ファイルサーバーへアクセスするために、セキュリティ質問に答えてください。
                </div>
            </div>

            {/* Main Game View */}
            <div className="flex-1 relative min-h-[400px]">
                {renderView()}
            </div>

            {/* Security Questions Form - Visible immediately when entering security phase */}
            <div className="bg-slate-50 border-t border-slate-200 -mx-6 -mb-6 p-6 animate-in slide-in-from-bottom-2">
                <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                    <div className="mb-4 flex items-center gap-2 text-slate-800 font-bold border-b border-slate-100 pb-2">
                        <span className="text-blue-500">🛡️</span>
                        セキュリティチェック
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {/* Q1 */}
                        <div className="space-y-2">
                            <label className="block text-xs font-bold text-slate-500 uppercase">Q1: プロジェクト名</label>
                            <input
                                type="text"
                                value={securityAnswers.q1}
                                onChange={(e) => dispatch({ type: 'SET_SECURITY_ANSWER', payload: { q1: e.target.value } })}
                                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-sm placeholder:text-slate-300"
                                placeholder="答えを入力…"
                            />
                        </div>

                        {/* Q2 */}
                        <div className="space-y-2">
                            <label className="block text-xs font-bold text-slate-500 uppercase">Q2: 宮本さんの好物</label>
                            <input
                                type="text"
                                value={securityAnswers.q2}
                                onChange={(e) => dispatch({ type: 'SET_SECURITY_ANSWER', payload: { q2: e.target.value } })}
                                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-sm placeholder:text-slate-300"
                                placeholder={miyamotoAnswer === 'direct' ? '宮本さんに直接聞く...' : '答えを入力...'}
                            />
                        </div>
                    </div>

                    <div className="mt-6 flex flex-col sm:flex-row gap-4 items-center justify-between border-t border-slate-100 pt-4">
                        <div className="text-xs text-slate-400">
                            * 半角・全角どちらでもOK
                        </div>
                        <button
                            onClick={checkSecurity}
                            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-2 rounded-md font-medium transition-colors shadow-sm"
                        >
                            認証する
                        </button>
                    </div>

                    {message && (
                        <div className={`mt-4 p-3 rounded text-sm text-center border ${message.includes('完了')
                            ? 'bg-green-50 text-green-700 border-green-100'
                            : 'bg-red-50 text-red-700 border-red-100'
                            }`}>
                            {message}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
