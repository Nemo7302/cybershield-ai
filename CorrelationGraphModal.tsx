import React from 'react';
import { X, Network, ArrowRight, ShieldCheck, Zap, AlertTriangle } from 'lucide-react';
import { ThreatEvent, ScenarioVerdict } from '../types';

interface CorrelationGraphModalProps {
  isOpen: boolean;
  onClose: () => void;
  events: ThreatEvent[];
  activeStepIndex: number;
  verdict: ScenarioVerdict;
}

export const CorrelationGraphModal: React.FC<CorrelationGraphModalProps> = ({
  isOpen,
  onClose,
  events,
  activeStepIndex,
  verdict,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 overflow-y-auto max-h-[90vh]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-cyan-600 text-white flex items-center justify-center shadow-md shadow-cyan-600/20">
            <Network className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Multi-Vector Threat Correlation Graph</h2>
            <p className="text-xs text-slate-500">Research Architecture: Combining Low-Risk Dispersed Signals into One Fraud Incident</p>
          </div>
        </div>

        {/* Concept Banner */}
        <div className="p-3.5 rounded-2xl bg-cyan-50/80 border border-cyan-200/80 mb-5 text-xs text-cyan-900 leading-relaxed">
          <span className="font-bold text-cyan-950 block mb-0.5">The Behavioral Correlation Breakthrough:</span>
          Most traditional security apps look at events in isolation. If a user receives an unknown phone call, risk is low (18%). If they open their own SBI banking app, risk is zero. But CyberShield AI monitors the <strong>temporal graph topology</strong>: connecting caller identity, instant messaging transfer, sideloaded file installation, and banking triggers in under 4 minutes.
        </div>

        {/* Visual Graph Nodes */}
        <div className="space-y-3 mb-6">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
            Sequential Graph Nodes & Risk Evolution
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-2">
            {events.map((ev, idx) => {
              const isPastOrCurrent = idx <= activeStepIndex;
              const isCurrent = idx === activeStepIndex;

              return (
                <div
                  key={ev.id}
                  className={`p-3 rounded-2xl border flex flex-col justify-between transition-all ${
                    isCurrent
                      ? 'bg-rose-50 border-rose-300 ring-2 ring-rose-200 shadow-sm'
                      : isPastOrCurrent
                      ? 'bg-white border-slate-300'
                      : 'bg-slate-50 border-slate-200 opacity-50'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-1">
                      <span>Node {idx + 1}</span>
                      <span className="font-semibold text-slate-700">{ev.timeOffset}</span>
                    </div>
                    <div className="font-bold text-xs text-slate-900 mb-1 line-clamp-1">
                      {ev.channel.split(' ')[0]}
                    </div>
                    <p className="text-[10px] text-slate-600 line-clamp-2">
                      {ev.title}
                    </p>
                  </div>

                  <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px]">
                    <span className="text-slate-400">Isolated: {ev.isolatedRisk}%</span>
                    <span className="font-mono font-bold text-cyan-700">{ev.correlatedRisk}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Graph Correlation Equation */}
        <div className="p-4 rounded-2xl bg-slate-900 text-white text-xs font-mono space-y-2 mb-6">
          <div className="text-cyan-400 font-bold flex items-center justify-between text-[11px]">
            <span>TEMPORAL WEIGHTING EQUATION:</span>
            <span>R_incident(t) = ∑ W_i * S_i + β * Π(Δt_ij &lt; τ)</span>
          </div>
          <div className="text-slate-300 text-[11px] leading-relaxed">
            Where isolated signal weights (W_i) sum to 42%, but temporal proximity factor (β * Π) amplifies cumulative incident risk to <span className="text-rose-400 font-bold">99.4% Critical Confidence</span> due to rapid cross-vector sequence execution.
          </div>
        </div>

        <div className="flex justify-end pt-3 border-t border-slate-100">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 transition-colors"
          >
            Close Graph View
          </button>
        </div>
      </div>
    </div>
  );
};
