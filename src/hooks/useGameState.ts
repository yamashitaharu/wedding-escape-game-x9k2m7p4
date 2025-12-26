import { useReducer, useEffect } from 'react';
import type { GameState, GameAction } from '../types';
import { INITIAL_ITEMS, INITIAL_TIME, MESSAGES } from '../utils/constants';

const initialState: GameState = {
    phase: 'title',
    currentView: 'matsui-desk',
    currentTime: INITIAL_TIME,
    progress: 0,
    bgmEnabled: false,
    showHint: false,
    message: '',
    maruMessages: [],
    showMaruNotif: false,
    showDialog: false,
    dialogContent: '',
    dialogSpeaker: undefined,
    foundItems: INITIAL_ITEMS,
    miyamotoAnswer: '',
    securityAnswers: { q1: '', q2: '' },
    inputValue: ''
};

function gameReducer(state: GameState, action: GameAction): GameState {
    switch (action.type) {
        case 'SET_PHASE':
            return { ...state, phase: action.payload };
        case 'SET_VIEW':
            return { ...state, currentView: action.payload };
        case 'SET_TIME':
            return { ...state, currentTime: action.payload };
        case 'SET_PROGRESS':
            return { ...state, progress: action.payload };
        case 'TOGGLE_BGM':
            return { ...state, bgmEnabled: !state.bgmEnabled };
        case 'TOGGLE_HINT':
            return { ...state, showHint: action.payload ?? !state.showHint };
        case 'SET_INPUT_VALUE':
            return { ...state, inputValue: action.payload };
        case 'SET_MESSAGE':
            return { ...state, message: action.payload };
        case 'ADD_MARU_MESSAGE':
            return {
                ...state,
                maruMessages: [...state.maruMessages, action.payload],
                showMaruNotif: true
            };
        case 'SHOW_MARU_NOTIF':
            return { ...state, showMaruNotif: action.payload };
        case 'SHOW_DIALOG':
            return { ...state, showDialog: true, dialogContent: action.payload, dialogSpeaker: undefined };
        case 'SHOW_DIALOG_WITH_SPEAKER':
            return { ...state, showDialog: true, dialogContent: action.payload.content, dialogSpeaker: action.payload.speaker };
        case 'CLOSE_DIALOG':
            return { ...state, showDialog: false, dialogSpeaker: undefined };
        case 'FOUND_ITEM':
            return {
                ...state,
                foundItems: { ...state.foundItems, [action.payload]: true }
            };
        case 'SET_MIYAMOTO_ANSWER':
            return { ...state, miyamotoAnswer: action.payload };
        case 'SET_SECURITY_ANSWER':
            return {
                ...state,
                securityAnswers: { ...state.securityAnswers, ...action.payload }
            };
        case 'RESET_SECURITY_ANSWERS':
            return { ...state, securityAnswers: { q1: '', q2: '' } };
        default:
            return state;
    }
}

export function useGameState() {
    const [state, dispatch] = useReducer(gameReducer, initialState);

    // Maru's Message Logic wrapped in useEffect
    useEffect(() => {
        let timers: ReturnType<typeof setTimeout>[] = [];

        if (state.phase === 'opening' && state.maruMessages.length === 0) {
            timers.push(setTimeout(() => {
                dispatch({ type: 'ADD_MARU_MESSAGE', payload: MESSAGES.MARU_OPENING });
            }, 2000));
        } else if (state.phase === 'password') {
            timers.push(setTimeout(() => {
                dispatch({ type: 'ADD_MARU_MESSAGE', payload: MESSAGES.MARU_PASSWORD });
                timers.push(setTimeout(() => {
                    dispatch({ type: 'SHOW_DIALOG', payload: MESSAGES.MARU_WORRY });
                }, 1000));
            }, 10000));
        } else if (state.phase === 'file') {
            // Delay the "bath" message to appear much later (e.g., 10-12 seconds after phase start)
            if (!state.maruMessages.includes(MESSAGES.MARU_FILE)) {
                timers.push(setTimeout(() => {
                    dispatch({ type: 'ADD_MARU_MESSAGE', payload: MESSAGES.MARU_FILE });

                    // Show reaction dialog shortly after the message
                    timers.push(setTimeout(() => {
                        dispatch({ type: 'SHOW_DIALOG', payload: MESSAGES.MARU_BATH });
                    }, 2500));
                }, 12000));
            }
        }

        return () => timers.forEach(clearTimeout);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [state.phase]);
    // Dependency only on phase to trigger effect when phase changes
    // Note: logic might require more careful checks to prevent duplicate messages if using strict mode

    // Auto-hide notification
    useEffect(() => {
        if (state.showMaruNotif) {
            const timer = setTimeout(() => {
                dispatch({ type: 'SHOW_MARU_NOTIF', payload: false });
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [state.showMaruNotif]);

    return { state, dispatch };
}
