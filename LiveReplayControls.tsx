import React from 'react';
import { Play, Pause, SkipForward, SkipBack, RotateCcw, FastForward, Shield, Zap } from 'lucide-react';
import { FraudScenario } from '../types';

interface LiveReplayControlsProps {
  scenarios: FraudScenario[];
  currentScenario: FraudScenario;
  onSelectScenario: (scenario: FraudScenario) => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onStepNext: () => void;
  onStepPrev: () => void;
  onReset: () => void;
  currentStepIndex: number;
  totalSteps: number;
  speed: number;
  onToggleSpeed: () => void;
}

export const LiveReplayControls: React.FC<LiveReplayControlsProps> = ({
  scenarios,
  currentScenario,
  onSelectScenario,
  isPlaying,
  onTogglePlay,
  onStepNext,
  onStepPrev,
  onReset,
  currentStepIndex,
  totalSteps,
  speed,
  onToggleSpeed,
}) => {
  return (
    <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-3">
      {/* Scenario Dropdown Header */}
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5 shrink-0">
          <Zap className="w-3.5 h-3.5 text-cyan-600" />
          <span>Simulated Scenario</span>
        </label>
        
        <select
          value={currentScenario.id}
          onChange={(e) => {
            const found = scenarios.find((s) => s.id === e.target.value);
            if (found) onSelectScenario(found);
          }}
          className="text-xs font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-hidden focus:ring-2 focus:ring-cyan-500 max-w-[210px] truncate"
        >
          {scenarios.map((s) => (
            <option key={s.id} value={s.id}>
              {s.title}
            </option>
          ))}
        </select>
      </div>

      {/* Scenario Victim Meta & Progress Strip */}
      <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/60 text-xs">
        <div className="flex items-center justify-between text-slate-500 mb-1.5 text-[11px]">
          <span className="font-medium text-slate-700 truncate">
            Target: <span className="font-normal text-slate-600">{currentScenario.victimPersona}</span>
          </span>
          <span className="font-mono text-cyan-700 font-semibold shrink-0">
            {currentStepIndex + 1}/{totalSteps} Events
          </span>
        </div>

        {/* Progress bar with step ticks */}
        <div className="relative w-full h-2 bg-slate-200 rounded-full overflow-hidden flex">
          {Array.from({ length: totalSteps }).map((_, idx) => (
            <div
              key={idx}
              className={`h-full flex-1 border-r border-white/50 transition-colors duration-300 ${
                idx <= currentStepIndex
                  ? idx === totalSteps - 1
                    ? 'bg-rose-500'
                    : 'bg-cyan-500'
                  : 'bg-slate-200'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Main Playback Buttons */}
      <div className="flex items-center justify-between gap-2 pt-0.5">
        <div className="flex items-center gap-1">
          <button
            onClick={onReset}
            title="Reset to beginning"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          
          <button
            onClick={onStepPrev}
            disabled={currentStepIndex === 0}
            title="Step Back"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-100 disabled:opacity-40 transition-colors"
          >
            <SkipBack className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Primary Play / Pause Button */}
        <button
          onClick={onTogglePlay}
          className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-xl text-xs font-bold transition-all shadow-sm ${
            isPlaying
              ? 'bg-amber-500 hover:bg-amber-600 text-white shadow-amber-500/20'
              : currentStepIndex === totalSteps - 1
              ? 'bg-cyan-600 hover:bg-cyan-700 text-white shadow-cyan-600/20'
              : 'bg-slate-900 hover:bg-slate-800 text-white shadow-slate-900/20'
          }`}
        >
          {isPlaying ? (
            <>
              <Pause className="w-4 h-4 fill-current" />
              <span>Pause Replay</span>
            </>
          ) : currentStepIndex === totalSteps - 1 ? (
            <>
              <RotateCcw className="w-4 h-4" />
              <span>Replay Attack Chain</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              <span>Auto-Play Sequence</span>
            </>
          )}
        </button>

        <div className="flex items-center gap-1">
          <button
            onClick={onStepNext}
            disabled={currentStepIndex >= totalSteps - 1}
            title="Step Forward"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-100 disabled:opacity-40 transition-colors"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </button>

          {/* Speed Toggle */}
          <button
            onClick={onToggleSpeed}
            title="Toggle playback speed"
            className="px-2 h-8 rounded-lg flex items-center gap-1 text-[11px] font-mono font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
          >
            <FastForward className="w-3 h-3 text-cyan-600" />
            <span>{speed}x</span>
          </button>
        </div>
      </div>
    </div>
  );
};
