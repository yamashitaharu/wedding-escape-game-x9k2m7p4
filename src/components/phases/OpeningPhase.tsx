import { useState, type FC, type Dispatch } from 'react';
import type { GameAction } from '../../types';

interface PhaseProps {
    dispatch: Dispatch<GameAction>;
}

export const OpeningPhase: FC<PhaseProps> = ({ dispatch }) => {
    const [slackChecked, setSlackChecked] = useState(false);

    return (
        <div className="flex flex-col items-center justify-center min-h-[400px] text-slate-700 animate-in fade-in duration-700">
            <div className="max-w-2xl text-center space-y-8">

                {/* Intro Narrative */}
                <div className="space-y-4">
                    <p className="text-xl text-slate-600 leading-relaxed">
                        やった！今日の仕事終わり！<br />
                        新居で <span className="font-bold text-blue-600">まる</span> が待ってるし、早く帰ろう♪
                    </p>
                    <p className="text-sm text-slate-400 italic font-serif">
                        （ピコンッ）
                    </p>
                </div>

                {/* Slack Notification - Before checking */}
                {!slackChecked && (
                    <div className="animate-in slide-in-from-bottom-4 duration-500">
                        <button
                            onClick={() => setSlackChecked(true)}
                            className="w-full max-w-md mx-auto bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200 rounded-xl p-6 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer"
                        >
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-10 h-10 flex items-center justify-center">
                                    <img src="/slack-logo.png" alt="Slack" className="w-full h-full object-contain" />
                                </div>
                                <div className="text-left">
                                    <p className="font-bold text-slate-800">Slack</p>
                                    <p className="text-xs text-slate-500">新しいメッセージ</p>
                                </div>
                            </div>
                            <p className="text-slate-600 text-sm text-left">
                                あれ？Slackからだ...
                            </p>
                        </button>
                    </div>
                )}

                {/* Message Card & Realization - After checking Slack */}
                {slackChecked && (
                    <div className="animate-in slide-in-from-bottom-4 duration-500 space-y-8">
                        {/* Message Card */}
                        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xl relative overflow-hidden mx-auto max-w-md transform transition-transform hover:scale-105">
                            <div className="absolute top-0 left-0 w-full h-1 bg-red-500"></div>
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center overflow-hidden shrink-0">
                                    <img
                                        src="https://ca.slack-edge.com/T22FGMJD8-U3D8LE0DP-43b1572ceb30-512"
                                        alt="岩瀬"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="text-left">
                                    <div className="font-bold text-slate-800 flex justify-between items-center w-full">
                                        <span>yukihiro</span>
                                        <span className="text-xs text-slate-400 font-mono">18:30</span>
                                    </div>
                                    <div className="text-slate-600 text-sm mt-2 leading-relaxed">
                                        <p>松井さん！お疲れさまですー！</p>
                                        <p>朝依頼してた報告書ってどうなりました？</p>
                                        <p>今日中にお願いできますと幸いです😇</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Realization */}
                        <div className="space-y-4 text-center animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
                            <p className="text-lg text-slate-600 leading-relaxed font-medium">
                                「あっ...！！完了連絡、忘れてた！😱<br />
                                PCを開こうとするが...<br />
                                あれ？パスワード何だっけ...？」
                            </p>
                        </div>

                        {/* Action */}
                        <button
                            onClick={() => {
                                dispatch({ type: 'SET_PHASE', payload: 'password' });
                                dispatch({ type: 'SET_PROGRESS', payload: 10 });
                                dispatch({ type: 'SET_VIEW', payload: 'center' });
                            }}
                            className="group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-md bg-blue-600 px-8 font-medium text-white transition-all duration-300 hover:bg-blue-700 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 animate-in fade-in duration-500 delay-500"
                        >
                            <span className="mr-2 text-lg">🚀</span>
                            <span>ミッション開始</span>
                            <div className="absolute right-0 translate-x-full opacity-0 transition-all group-hover:-translate-x-4 group-hover:opacity-100">
                                →
                            </div>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};
