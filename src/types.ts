export type GamePhase = 'title' | 'opening' | 'password' | 'security' | 'file' | 'final' | 'ending';

export type ViewType =
    | 'matsui-desk'
    | 'center'
    | 'printer'
    | 'entrance'
    | 'snack-corner'
    | 'meeting-room'
    | 'exit';

export interface FoundItems {
    memo: boolean;
    photo: boolean;
    calendar: boolean;
    whiteboard: boolean;
    apple: boolean;
    miyamoto: boolean;
    askedMiyamoto: boolean;
    file: boolean;
    printerMessage: boolean;
    key: boolean;
}

export interface SecurityAnswers {
    q1: string;
    q2: string;
}

export interface GameState {
    phase: GamePhase;
    currentView: ViewType;
    currentTime: string;
    progress: number;
    bgmEnabled: boolean;
    showHint: boolean;
    message: string;
    maruMessages: string[];
    showMaruNotif: boolean;
    showDialog: boolean;
    dialogContent: string;
    dialogSpeaker?: { name: string; avatar: string };
    foundItems: FoundItems;
    miyamotoAnswer: string;
    securityAnswers: SecurityAnswers;
    inputValue: string;
}

export type GameAction =
    | { type: 'SET_PHASE'; payload: GamePhase }
    | { type: 'SET_VIEW'; payload: ViewType }
    | { type: 'SET_TIME'; payload: string }
    | { type: 'SET_PROGRESS'; payload: number }
    | { type: 'TOGGLE_BGM' }
    | { type: 'TOGGLE_HINT'; payload?: boolean }
    | { type: 'SET_INPUT_VALUE'; payload: string }
    | { type: 'SET_MESSAGE'; payload: string }
    | { type: 'ADD_MARU_MESSAGE'; payload: string }
    | { type: 'SHOW_MARU_NOTIF'; payload: boolean }
    | { type: 'SHOW_DIALOG'; payload: string }
    | { type: 'SHOW_DIALOG_WITH_SPEAKER'; payload: { content: string; speaker: { name: string; avatar: string } } }
    | { type: 'CLOSE_DIALOG' }
    | { type: 'FOUND_ITEM'; payload: keyof FoundItems }
    | { type: 'SET_MIYAMOTO_ANSWER'; payload: string }
    | { type: 'SET_SECURITY_ANSWER'; payload: Partial<SecurityAnswers> }
    | { type: 'RESET_SECURITY_ANSWERS' };
