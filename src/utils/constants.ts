import type { FoundItems } from '../types';

export const INITIAL_ITEMS: FoundItems = {
    memo: false,
    photo: false,
    calendar: false,
    whiteboard: false,
    apple: false,
    miyamoto: false,
    askedMiyamoto: false,
    file: false,
    printerMessage: false,
    key: false
};

export const INITIAL_TIME = '18:30';

export const HINTS = {
    password: '自分のデスクの引き出しと写真立てを調べてみよう',
    security: 'オフィス内を歩き回って、ホワイトボードやデスクを探してみて',
    file: 'プリンターの方に行ってみよう',
    final: 'お菓子コーナーは入口近くにあるはず'
};

export const MESSAGES = {
    MARU_OPENING: '今日何時に帰ってくるー？',
    MARU_PASSWORD: '大丈夫？まだかかりそう？',
    MARU_WORRY: 'まるが心配してる...急がないと！',
    MARU_FILE: 'おーい、大丈夫？ お風呂沸かして待ってるよー',
    MARU_BATH: 'お風呂沸かして待っててくれてる...！早く終わらせて帰ろう！',
    LOGIN_SUCCESS: 'ログイン成功！',
    LOGIN_FAIL: 'パスワードが違います...',
    LOGIN_DIALOG: 'PCにログインできた！でもメール送信には本人確認が必要みたい。オフィスを探索しよう。',
    SECURITY_SUCCESS: '本人確認完了！',
    SECURITY_FAIL: '答えが違います。オフィスをよく探してみて',
    SECURITY_DIALOG: '本人確認完了！あとは報告書を添付してメールを送るだけ...プリンターの方に行ってみよう。',
    EMAIL_SENDING: 'メール送信中...',
    EMAIL_DONE: 'メール送信完了！...あれ？プリンターから何か印刷されてる？',
    KEY_USE: '鍵を使ってドアを開けます...'
};

export const PASSWORD_SOLUTION = '1220';
export const SECURITY_SOLUTION_Q1 = 'mendan';
export const SECURITY_SOLUTION_Q2 = ['やきそば', '焼きそば', '焼そば', 'yakisoba', 'Yakisoba'];
