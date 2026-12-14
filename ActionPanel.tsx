import React, { useState } from 'react';
import { PhoneOff, Trash2, Lock, ShieldAlert, ExternalLink, Check, PhoneCall, Info } from 'lucide-react';
import { RecommendedAction, RiskTier } from '../types';

interface ActionPanelProps {
  actions: RecommendedAction[];
  riskTier: RiskTier;
  onOpenHelplineGuide: () => void;
  onOpenUpiLockGuide: () => void;
}

export const ActionPanel: React.FC<ActionPanelProps> = ({
  actions,
  riskTier,
  onOpenHelplineGuide,
  onOpenUpiLockGuide,
}) => {
  const [completedActions, setCompletedActions] = useState<Record<string, boolean>>({});

  const toggleAction = (id: string) => {
    setCompletedActions((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const isCritical = riskTier === 'critical';

  return (
    <div className={`p-4 rounded-2xl transition-all duration-300 border ${
      isCritical
        ? 'bg-gradient-to-b from-rose-50/90 to-white border-rose-300 shadow-md ring-2 ring-rose-200/50'
        : 'bg-white border-slate-200 shadow-xs'
    }`}>
      {/* Action Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <ShieldAlert className={`w-4 h-4 ${isCritical ? 'text-rose-600' : 'text-cyan-600'}`} />
          <h3 className="text-xs font-bold text-slate-800">
            {isCritical ? 'Immediate Protective Actions' : 'Citizen Safety Guidance'}
          </h3>
        </div>
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
          isCritical ? 'bg-rose-100 text-rose-800 border border-rose-200' : 'bg-slate-100 text-slate-700'
        }`}>
          {isCritical ? 'Urgent Defense' : 'Advisory Mode'}
        </span>
      </div>

      <p className="text-[11px] text-slate-600 mb-3 leading-relaxed">
        {isCritical
          ? 'Take these immediate steps now to protect your bank balance and prevent unauthorized device access:'
          : 'Stay alert. Review these preventive steps if you suspect this communication is fraudulent:'}
      </p>

      {/* Action List */}
      <div className="space-y-2">
        {actions.map((act) => {
          const isDone = completedActions[act.id];

          return (
            <div
              key={act.id}
              className={`p-2.5 rounded-xl border transition-all duration-200 ${
                isDone
                  ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900 opacity-80'
                  : act.priority === 'immediate'
                  ? 'bg-rose-50/50 border-rose-200 hover:border-rose-300'
                  : 'bg-slate-50 border-slate-200/80 hover:border-slate-300'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2 min-w-0">
                  <div className={`mt-0.5 p-1 rounded-lg shrink-0 ${
                    isDone
                      ? 'bg-emerald-100 text-emerald-700'
                      : act.priority === 'immediate'
                      ? 'bg-rose-100 text-rose-700'
                      : 'bg-slate-200 text-slate-700'
                  }`}>
                    {act.iconType === 'phone_off' && <PhoneOff className="w-3.5 h-3.5" />}
                    {act.iconType === 'trash' && <Trash2 className="w-3.5 h-3.5" />}
                    {act.iconType === 'lock' && <Lock className="w-3.5 h-3.5" />}
                    {act.iconType === 'shield_alert' && <PhoneCall className="w-3.5 h-3.5" />}
                    {act.iconType === 'external_link' && <ExternalLink className="w-3.5 h-3.5" />}
                  </div>

                  <div className="min-w-0">
                    <h4 className={`text-xs font-bold ${isDone ? 'line-through text-slate-500' : 'text-slate-900'}`}>
                      {act.actionName}
                    </h4>
                    <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                      {act.instruction}
                    </p>
                  </div>
                </div>

                {/* Primary Interaction Buttons */}
                <div className="flex items-center gap-1 shrink-0">
                  {act.hotkey === '1930' ? (
                    <button
                      onClick={onOpenHelplineGuide}
                      className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold shadow-xs flex items-center gap-1 transition-colors"
                    >
                      <PhoneCall className="w-3 h-3" />
                      <span>1930 Guide</span>
                    </button>
                  ) : act.iconType === 'lock' ? (
                    <button
                      onClick={onOpenUpiLockGuide}
                      className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-semibold shadow-xs flex items-center gap-1 transition-colors"
                    >
                      <Lock className="w-3 h-3" />
                      <span>Lock Guide</span>
                    </button>
                  ) : act.targetUrl ? (
                    <a
                      href={act.targetUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-semibold border border-slate-200 flex items-center gap-1 transition-colors"
                    >
                      <span>Visit Portal</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <button
                      onClick={() => toggleAction(act.id)}
                      className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-all ${
                        isDone
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {isDone ? (
                        <span className="flex items-center gap-1">
                          <Check className="w-3 h-3" /> Done
                        </span>
                      ) : (
                        'Mark Done'
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick 1930 Citizen Helpline Banner */}
      <div className="mt-3 p-2.5 rounded-xl bg-gradient-to-r from-cyan-900 to-slate-900 text-white flex items-center justify-between text-xs shadow-xs">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-rose-500 flex items-center justify-center font-bold text-white text-xs">
            1930
          </div>
          <div>
            <div className="font-bold text-[11px]">National Cyber Crime Helpline (India)</div>
            <div className="text-[10px] text-slate-300">Toll-free 24x7 · Golden Hour Fund Freeze</div>
          </div>
        </div>

        <button
          onClick={onOpenHelplineGuide}
          className="px-2.5 py-1 rounded-lg bg-white/20 hover:bg-white/30 text-white text-[11px] font-semibold transition-colors flex items-center gap-1"
        >
          <span>Protocol</span>
          <Info className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};
