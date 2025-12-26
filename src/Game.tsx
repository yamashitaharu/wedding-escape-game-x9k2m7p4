import type { FC } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useGameState } from './hooks/useGameState';
import { HINTS } from './utils/constants';

// UI Components
import { Dialog } from './components/ui/Dialog';
import { MaruMessage } from './components/ui/MaruMessage';
import { ProgressBar } from './components/ui/ProgressBar';
import { HintButton } from './components/ui/HintButton';

// View Components
import { MatsuiDeskView } from './components/views/MatsuiDeskView';
import { CenterView } from './components/views/CenterView';
import { PrinterView } from './components/views/PrinterView';
import { EntranceView } from './components/views/EntranceView';
import { SnackCornerView } from './components/views/SnackCornerView';
import { MeetingRoomView } from './components/views/MeetingRoomView';
import { ExitView } from './components/views/ExitView';

// Phases (Inline for scope simplicty, can be extracted further)
import { TitlePhase } from './components/phases/TitlePhase';
import { OpeningPhase } from './components/phases/OpeningPhase';
import { PasswordPhase } from './components/phases/PasswordPhase';
import { SecurityPhase } from './components/phases/SecurityPhase';
import { FilePhase } from './components/phases/FilePhase';
import { FinalPhase } from './components/phases/FinalPhase';
import { EndingPhase } from './components/phases/EndingPhase';

const EscapeGame: FC = () => {
  const { state, dispatch } = useGameState();
  const { currentView, phase } = state;

  const renderCurrentView = () => {
    const props = { state, dispatch };
    switch (currentView) {
      case 'matsui-desk': return <MatsuiDeskView {...props} />;
      case 'center': return <CenterView {...props} />;
      case 'printer': return <PrinterView {...props} />;
      case 'entrance': return <EntranceView {...props} />;
      case 'snack-corner': return <SnackCornerView {...props} />;
      case 'meeting-room': return <MeetingRoomView {...props} />;
      case 'exit': return <ExitView {...props} />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 font-sans text-slate-800">
      <div className="w-full max-w-5xl bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-300 flex flex-col min-h-[700px] relative">

        {/* System Header */}
        <header className="bg-slate-800 text-white p-3 flex justify-between items-center shadow-md z-10 shrink-0">
          <div className="flex items-center space-x-3">
            <div className="flex space-x-1.5 mr-2">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
            </div>
            <div className="h-4 w-[1px] bg-slate-600 mx-2"></div>
            <h1 className="font-mono text-sm tracking-wider text-slate-300 font-semibold">
              Zenofficeからの脱出〜新婚さんはお早めに〜
            </h1>
          </div>
          <div className="flex items-center gap-4 text-sm font-mono text-slate-300">
            <div className="flex items-center gap-2 bg-slate-700/50 px-3 py-1 rounded">
              <span>時刻:</span>
              <span className="text-white font-bold">{state.currentTime}</span>
            </div>
            <button
              onClick={() => dispatch({ type: 'TOGGLE_BGM' })}
              className="p-1.5 hover:bg-slate-700 rounded-md transition-colors text-slate-400 hover:text-white"
            >
              {state.bgmEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>
          </div>
        </header>

        {/* Progress Bar Area */}
        <div className="bg-slate-50 px-6 py-3 border-b border-slate-200">
          <ProgressBar progress={state.progress} />
        </div>

        {/* Main Workspace */}
        <main className="flex-1 relative bg-slate-50/50 p-6 overflow-y-auto flex flex-col">
          {/* Background Grid Pattern */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{ backgroundImage: 'radial-gradient(#0f172a 1px, transparent 1px)', backgroundSize: '16px 16px' }}>
          </div>

          <div className="relative z-0 max-w-4xl mx-auto w-full flex-1 flex flex-col gap-6">

            {/* Maru's Message Area - Always visible if needed, styled as a notification */}
            <div className="w-full">
              <MaruMessage
                messages={state.maruMessages}
                showNotif={state.showMaruNotif}
                isEndingOrFile={phase === 'ending'} // Fixed: Allow notifications in 'file' phase
              />
            </div>

            {/* Game Viewport - The "Screen" */}
            <div className="flex-1 bg-white rounded-lg shadow-sm border border-slate-200 p-6 relative overflow-hidden ring-1 ring-black/5">
              {phase === 'title' && <TitlePhase dispatch={dispatch} />}
              {phase === 'opening' && <OpeningPhase dispatch={dispatch} />}
              {phase === 'password' && <PasswordPhase state={state} dispatch={dispatch} renderView={renderCurrentView} />}
              {phase === 'security' && <SecurityPhase state={state} dispatch={dispatch} renderView={renderCurrentView} />}
              {phase === 'file' && <FilePhase state={state} dispatch={dispatch} renderView={renderCurrentView} />}
              {phase === 'final' && <FinalPhase state={state} dispatch={dispatch} renderView={renderCurrentView} />}
              {phase === 'ending' && <EndingPhase currentTime={state.currentTime} />}
            </div>
          </div>
        </main>

        {/* Footer / Status Bar */}
        <footer className="bg-white border-t border-slate-200 p-3 sm:px-6 flex justify-between items-center text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-mono">システムステータス: 稼働中</span>
          </div>

          {phase !== 'opening' && phase !== 'ending' && (
            <HintButton
              showHint={state.showHint}
              onToggle={() => dispatch({ type: 'TOGGLE_HINT' })}
              hintText={HINTS[phase as keyof typeof HINTS] || ''}
            />
          )}
        </footer>

        {/* Global Dialog Overlay */}
        <Dialog
          isOpen={state.showDialog}
          content={state.dialogContent}
          speaker={state.dialogSpeaker}
          onClose={() => dispatch({ type: 'CLOSE_DIALOG' })}
        />

      </div>
    </div>
  );
};

export default EscapeGame;