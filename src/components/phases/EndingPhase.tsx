import type { FC } from 'react';

interface EndingPhaseProps {
    currentTime: string;
}

export const EndingPhase: FC<EndingPhaseProps> = ({ currentTime }) => {
    return (
        <div className="animate-in zoom-in duration-700 flex flex-col items-center justify-center min-h-[600px] text-center p-8 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] overflow-hidden relative">

            {/* Added Soap Bubble Animation using CSS */}
            <style>{`
                @keyframes float {
                    0% { transform: translateY(100vh) scale(0); opacity: 0; }
                    50% { opacity: 0.8; }
                    100% { transform: translateY(-20vh) scale(1.5); opacity: 0; }
                }
                .bubble {
                    position: absolute;
                    bottom: -20px;
                    border-radius: 50%;
                    background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.1));
                    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1), inset 0 0 10px rgba(255, 255, 255, 0.5);
                    animation: float 8s infinite ease-in;
                    z-index: 0;
                    pointer-events: none;
                }
            `}</style>
            {[...Array(15)].map((_, i) => (
                <div key={i} className="bubble" style={{
                    left: `${Math.random() * 100}%`,
                    width: `${Math.random() * 40 + 20}px`,
                    height: `${Math.random() * 40 + 20}px`,
                    animationDelay: `${Math.random() * 5}s`,
                    animationDuration: `${Math.random() * 5 + 5}s`
                }}></div>
            ))}

            {/* Celebration Header */}
            <div className="mb-8 relative z-10 w-full max-w-2xl px-4">
                <div className="absolute inset-0 bg-yellow-200 rounded-full blur-3xl opacity-50 animate-pulse"></div>
                <div className="relative text-8xl mb-2 hover:scale-110 transition-transform cursor-default">🎉</div>
                <h2 className="relative text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-yellow-500 to-blue-500 tracking-tight leading-snug">
                    ドアが開いた、<br />ミッション完了！
                </h2>
            </div>

            {/* Main Card */}
            <div className="bg-white max-w-2xl w-full rounded-2xl shadow-2xl overflow-hidden border border-slate-200 z-10">
                {/* Banner Removed - merged into content */}

                {/* Content Body */}
                <div className="p-8 space-y-8">
                    {/* Story Wrap-up */}
                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 flex flex-col gap-4 text-left">
                        {/* Matsui */}
                        <div className="flex items-center gap-4">
                            <div className="text-4xl shrink-0">🏃‍♀️</div>
                            <div className="bg-white border border-slate-200 p-3 rounded-lg rounded-bl-none shadow-sm">
                                <p className="font-bold text-slate-800">松井さん「ただいまー！」</p>
                            </div>
                        </div>
                        {/* Maru */}
                        <div className="flex items-center gap-4 justify-end">
                            <div className="bg-green-50 border border-green-200 p-3 rounded-lg rounded-br-none shadow-sm">
                                <p className="font-bold text-slate-800">"おかえり！お風呂沸いてるよ"</p>
                            </div>
                            <div className="text-4xl shrink-0">👨🏻</div>
                        </div>
                        <p className="text-slate-600 mt-2 text-center text-sm">
                            まるさんが新居で待っています。二人の新しい門出に乾杯！
                        </p>
                    </div>

                    {/* Gift Reveal - Styled as a Letter from Zenoffice */}
                    <div className="relative bg-[#fdfbf7] border-4 border-double border-orange-200 p-8 shadow-lg transform rotate-1 hover:rotate-0 transition-transform duration-500">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <span className="text-6xl font-serif">✉️</span>
                        </div>

                        <div className="text-center space-y-4 font-serif text-slate-700">
                            {/* Replaced Title with Happy Wedding */}
                            <h4 className="text-2xl font-bold text-slate-900 border-b border-orange-200 pb-4 inline-block px-4">
                                松井さん、ご結婚おめでとうございます！ 🎊
                            </h4>

                            <p className="text-sm leading-loose py-4 italic text-slate-600">
                                これからの新生活、<br />
                                毎日の疲れはお風呂でリフレッシュ。<br />
                                二人の幸せな時間を、<br />
                                たくさん重ねていってください。<br /><br />
                                <strong className="text-orange-500 font-bold text-lg inline-block my-2 border-b-2 border-orange-200">ReFa シャワーヘッド</strong><br /><br />
                                毎日のバスタイムが、<br />
                                二人の癒しの時間になりますように
                            </p>

                            <div className="text-right mt-6">
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">From</p>
                                <p className="text-sm font-bold text-blue-600 font-sans">ZENoffice Team</p>
                            </div>
                        </div>

                        {/* Gift Icon Overlay */}
                        <div className="absolute -left-4 -top-4 w-16 h-16 bg-white rounded-full shadow-md flex items-center justify-center border-4 border-orange-100">
                            <span className="text-3xl">🚿</span>
                        </div>
                    </div>
                </div>

                {/* Stats Footer */}
                <div className="bg-slate-50 p-4 border-t border-slate-200 flex justify-between items-center text-xs font-mono text-slate-500">
                    <span>ESCAPE_TIME: {currentTime}</span>
                    <span>STATUS: HAPPILY_MARRIED</span>
                </div>
            </div>

            <div className="mt-8 text-slate-400 text-sm">
                Thank you for playing Wedding Escape Game!
            </div>
        </div>
    );
};
