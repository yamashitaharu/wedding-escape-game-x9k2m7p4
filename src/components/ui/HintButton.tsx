import type { FC } from 'react';
import { HelpCircle, X } from 'lucide-react';

interface HintButtonProps {
    showHint: boolean;
    onToggle: () => void;
    hintText: string;
}

export const HintButton: FC<HintButtonProps> = ({ showHint, onToggle, hintText }) => {
    return (
        <div className="relative">
            <button
                onClick={onToggle}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-colors border ${showHint
                    ? 'bg-amber-100 text-amber-700 border-amber-200'
                    : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                    }`}
            >
                {showHint ? <X size={14} /> : <HelpCircle size={14} />}
                <span>ヒント</span>
            </button>

            {showHint && (
                <div className="absolute bottom-full right-0 mb-2 w-64 bg-amber-50 rounded-lg shadow-xl border border-amber-100 p-4 animate-in zoom-in-95 duration-200 origin-bottom-right z-50">
                    <div className="flex items-center gap-2 mb-2 text-amber-800 font-semibold text-xs uppercase tracking-wide">
                        <HelpCircle size={12} />
                        <span>ヒント</span>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed bg-white/50 p-2 rounded">
                        {hintText}
                    </p>
                    <div className="mt-2 text-[10px] text-amber-800/50 text-right">
                        Ref: REF-404-HINT
                    </div>
                </div>
            )}
        </div>
    );
};
