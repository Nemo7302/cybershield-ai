import React from 'react';
import { Radio, Cpu, Activity, Network, FileCheck, ShieldCheck } from 'lucide-react';

interface PipelineVisualizerProps {
  currentStage: number; // 1 to 6
  stepTitle: string;
}

const STAGES = [
  { id: 1, label: 'Event Ingest', short: 'Ingest', icon: Radio, desc: 'Call / WhatsApp / APK / Bank' },
  { id: 2, label: 'Feature Extraction', short: 'Signals', icon: Cpu, desc: 'VoIP, Intent, Permissions' },
  { id: 3, label: 'Behavior Scoring', short: 'Scoring', icon: Activity, desc: 'Temporal clustering & pacing' },
  { id: 4, label: 'Threat Correlation', short: 'Correlation', icon: Network, desc: 'Multi-vector attack graph' },
  { id: 5, label: 'Explainable Verdict', short: 'Verdict', icon: FileCheck, desc: 'Plain-language consumer reasoning' },
  { id: 6, label: 'Citizen Safeguard', short: 'Action', icon: ShieldCheck, desc: 'Block, Delete, 1930 Helpline' },
];

export const PipelineVisualizer: React.FC<PipelineVisualizerProps> = ({ currentStage, stepTitle }) => {
  return (
    <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-xs">
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
          <h3 className="text-xs font-bold text-slate-800 tracking-tight">AI Correlation Pipeline</h3>
        </div>
        <span className="text-[11px] font-mono text-cyan-700 bg-cyan-50 px-2 py-0.5 rounded-full border border-cyan-100 font-medium">
          Step {Math.min(currentStage, 6)}/6 Active
        </span>
      </div>

      {/* Horizontal Step Flow Indicator */}
      <div className="grid grid-cols-6 gap-1 relative items-center py-1">
        {STAGES.map((st) => {
          const Icon = st.icon;
          const isActive = currentStage >= st.id;
          const isCurrent = currentStage === st.id;

          return (
            <div key={st.id} className="flex flex-col items-center group relative">
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-300 relative ${
                  isCurrent
                    ? 'bg-gradient-to-tr from-cyan-600 to-teal-500 text-white shadow-sm ring-2 ring-cyan-400 ring-offset-1 scale-105'
                    : isActive
                    ? 'bg-cyan-50 text-cyan-700 border border-cyan-200'
                    : 'bg-slate-100 text-slate-400 border border-slate-200/60'
                }`}
                title={`${st.label}: ${st.desc}`}
              >
                <Icon className="w-4 h-4" />
                {isCurrent && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-white animate-ping" />
                )}
              </div>
              <span
                className={`text-[9px] mt-1 font-semibold text-center truncate w-full ${
                  isCurrent ? 'text-cyan-800 font-bold' : isActive ? 'text-slate-700' : 'text-slate-400'
                }`}
              >
                {st.short}
              </span>
            </div>
          );
        })}
      </div>

      {/* Current Active Pipeline Step Explanation */}
      <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-600">
        <span className="text-slate-500 truncate mr-2">
          {STAGES[Math.min(currentStage, 6) - 1]?.label}: <span className="font-semibold text-slate-800">{STAGES[Math.min(currentStage, 6) - 1]?.desc}</span>
        </span>
        <span className="font-mono text-[10px] text-slate-400 shrink-0">
          Latency &lt;45ms
        </span>
      </div>
    </div>
  );
};
