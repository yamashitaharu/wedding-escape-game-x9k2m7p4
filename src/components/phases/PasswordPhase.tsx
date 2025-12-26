import type { FC, ReactNode, Dispatch } from 'react';
import type { GameAction, GameState } from '../../types';
import { MESSAGES, PASSWORD_SOLUTION } from '../../utils/constants';

interface PhaseProps {
    state: GameState;
    dispatch: Dispatch<GameAction>;
    renderView: () => ReactNode;
}

export const PasswordPhase: FC<PhaseProps> = ({ state, dispatch, renderView }) => {
    const { foundItems, inputValue, message } = state;

    const checkPassword = () => {
        if (inputValue === PASSWORD_SOLUTION) {
            dispatch({ type: 'SET_MESSAGE', payload: MESSAGES.LOGIN_SUCCESS });
            dispatch({ type: 'SET_PROGRESS', payload: 33 });
            dispatch({ type: 'SET_TIME', payload: '18:45' });
            setTimeout(() => {
                dispatch({ type: 'SET_PHASE', payload: 'security' });
                dispatch({ type: 'SET_INPUT_VALUE', payload: '' });
                dispatch({ type: 'SET_MESSAGE', payload: '' });
                dispatch({ type: 'SHOW_DIALOG', payload: MESSAGES.LOGIN_DIALOG });
            }, 1500);
        } else {
            dispatch({ type: 'SET_MESSAGE', payload: MESSAGES.LOGIN_FAIL });
        }
    };

    return (
        <div className="flex flex-col gap-6 h-full">
            {/* Header / Instructions */}
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div>
                    <span className="text-xs font-bold text-blue-600 tracking-wider uppercase">フェーズ 1</span>
                    <h2 className="text-xl font-bold text-slate-800">PCのパスワード解除</h2>
                </div>
                <div className="text-xs text-slate-500 max-w-[200px] text-right">
                    デスク周辺の手がかりから、4桁のパスワードを特定してください。
                </div>
            </div>

            {/* Main Game View - Where clues are */}
            <div className="flex-1 relative min-h-[400px]">
                {renderView()}
            </div>

            {/* Login Interface */}
            <div className="bg-slate-50 border-t border-slate-200 -mx-6 -mb-6 p-6">
                {(foundItems.memo || foundItems.photo || foundItems.calendar) ? (
                    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                        <label className="block text-xs font-bold text-slate-500 mb-2 uppercase">PCのパスワード</label>
                        <div className="flex gap-4">
                            <div className="relative flex-1">
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => dispatch({ type: 'SET_INPUT_VALUE', payload: e.target.value })}
                                    maxLength={4}
                                    className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none font-mono tracking-widest text-center text-lg"
                                    placeholder="____"
                                />
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">🔒</span>
                            </div>
                            <button
                                onClick={checkPassword}
                                className="bg-slate-800 hover:bg-slate-900 text-white px-6 py-2 rounded-md font-medium transition-colors shadow-sm"
                            >
                                ログイン
                            </button>
                        </div>
                        {message && (
                            <div className={`mt-3 text-sm p-2 rounded text-center border ${message.includes('成功')
                                ? 'bg-green-50 text-green-700 border-green-100'
                                : 'bg-red-50 text-red-700 border-red-100'
                                }`}>
                                {message}
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="text-center text-slate-400 text-sm italic">
                        デスクを探索してパスワードの手がかりを見つけよう...
                    </div>
                )}
            </div>
        </div>
    );
};
