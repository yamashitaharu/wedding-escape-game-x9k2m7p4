import type { FC, ReactNode, Dispatch } from 'react';
import type { GameAction, GameState } from '../../types';

interface PhaseProps {
    state: GameState;
    dispatch: Dispatch<GameAction>;
    renderView: () => ReactNode;
}

export const FinalPhase: FC<PhaseProps> = ({ renderView }) => {
    // Final logic is mostly handled in SnackCornerView, so this is mainly a wrapper
    return (
        <div className="space-y-4">
            <div className="bg-green-50 border-2 border-green-300 rounded-lg p-3 sm:p-4">
                <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">最終フェーズ: 脱出への鍵</h2>
                <p className="text-xs sm:text-sm text-gray-600">岩瀬さんのメッセージを頼りに鍵を探そう</p>
            </div>
            {renderView()}
        </div>
    );
};
