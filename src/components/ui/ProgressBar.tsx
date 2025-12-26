import type { FC } from 'react';

interface ProgressBarProps {
    progress: number;
}

export const ProgressBar: FC<ProgressBarProps> = ({ progress }) => {
    return (
        <div className="w-full">
            <div className="flex justify-between text-xs font-mono text-slate-500 mb-1">
                <span>PROGRESS</span>
                <span>{progress}%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                <div
                    className="bg-emerald-500 h-full rounded-full transition-all duration-700 ease-out shadow-[0_0_10px_rgba(16,185,129,0.3)]"
                    style={{ width: `${progress}%` }}
                ></div>
            </div>
        </div>
    );
};
