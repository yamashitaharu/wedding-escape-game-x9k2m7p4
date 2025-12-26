import type { GameState, GameAction } from '../../types';
import type { Dispatch } from 'react';

export interface ViewProps {
    state: GameState;
    dispatch: Dispatch<GameAction>;
}
