import type { FC } from 'react';
import type { ViewProps } from './types';

export const CenterView: FC<ViewProps> = ({ dispatch }) => {
    const navItems = [
        { id: 'entrance', label: 'エントランス', icon: '🚪', view: 'entrance', color: 'bg-emerald-500' },
        { id: 'printer', label: 'プリンター', icon: '🖨️', view: 'printer', color: 'bg-blue-500' },
        { id: 'matsui-desk', label: '松井のデスク', icon: '🪑', view: 'matsui-desk', color: 'bg-amber-500' },
        { id: 'meeting-room', label: '共有スペース', icon: '👥', view: 'meeting-room', color: 'bg-indigo-500' },
        { id: 'exit', label: '出口', icon: '🏃', view: 'exit', color: 'bg-slate-600' },
    ];

    return (
        <div className="relative w-full h-[500px] bg-slate-50 rounded-lg p-8 flex flex-col items-center justify-center">
            <h2 className="text-2xl font-bold text-slate-800 mb-8 tracking-tight">オフィス フロアマップ</h2>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-3xl">
                {navItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => dispatch({ type: 'SET_VIEW', payload: item.view as any })}
                        className="group relative bg-white border border-slate-200 p-6 rounded-xl shadow-sm hover:shadow-md transition-all hover:-translate-y-1 flex flex-col items-center justify-center gap-3"
                    >
                        <div className={`w-12 h-12 rounded-full ${item.color} text-white flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform`}>
                            {item.icon}
                        </div>
                        <span className="font-medium text-slate-700">{item.label}</span>
                        <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-slate-200 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </button>
                ))}
            </div>
        </div>
    );
};
