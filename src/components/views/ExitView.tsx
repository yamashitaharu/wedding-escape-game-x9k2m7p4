import type { FC } from 'react';
import type { ViewProps } from './types';

export const ExitView: FC<ViewProps> = ({ state, dispatch }) => {
    const { foundItems } = state;

    const handleOpenDoor = () => {
        if (foundItems.key) {
            dispatch({ type: 'SET_MESSAGE', payload: '鍵を使ってドアを開けます...' });
            dispatch({ type: 'SET_PROGRESS', payload: 100 });
            setTimeout(() => {
                dispatch({ type: 'SET_PHASE', payload: 'ending' });
            }, 2000);
        }
    };

    return (
        <div className="relative w-full h-96 sm:h-[500px] md:h-[600px] bg-[#3e2723] rounded-lg overflow-hidden border-8 border-[#2d1b18]">
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-6xl mb-4 text-shadow">🚪</div>
                    <h3 className="text-2xl font-bold mb-4 text-amber-100 tracking-widest border-b-2 border-amber-900/50 pb-2">出口</h3>
                    {!foundItems.key ? (
                        <div className="text-gray-600 text-lg">🔒 ドアは鍵がかかっている</div>
                    ) : (
                        <button
                            onClick={handleOpenDoor}
                            className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-bold text-xl shadow-lg animate-pulse"
                        >
                            🔑 鍵を使ってドアを開ける
                        </button>
                    )}
                </div>
            </div>
            {!foundItems.key && (
                <div className="absolute bottom-2 left-2 right-2">
                    <button
                        onClick={() => dispatch({ type: 'SET_VIEW', payload: 'entrance' })}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-bold"
                    >
                        ← 入口へ戻る
                    </button>
                </div>
            )}
        </div>
    );
};
