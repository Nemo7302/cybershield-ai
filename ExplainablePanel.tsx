import React, { useState } from 'react';
import { HelpCircle, CheckCircle2, AlertTriangle, ShieldAlert, Cpu, Sparkles, Layers } from 'lucide-react';
import { ThreatEvent, ScenarioVerdict } from '../types';

interface ExplainablePanelProps {
  currentEvent: ThreatEvent;
  verdict: ScenarioVerdict;
  allEventsUpToCurrent: ThreatEvent[];
}

export const ExplainablePanel: React.FC<ExplainablePanelProps> = ({
  currentEvent,
  verdict,
  allEventsUpToCurrent,
}) => {
  const [viewMode, setViewMode] = useState<'plain' | 'technical'>('plain');

  // Collect all why flagged reasons up to the current event
  const accumulatedReasons = allEventsUpToCurrent.flatMap((ev) => ev.whyFlaggedReasons);

  return (
    <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-3">
      {/* Panel Header with Plain vs Technical toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <HelpCircle className="w-4 h-4 text-cyan-600" />
          <h3 className="text-xs font-bold text-slate-800">Why was this flagged?</h3>
        </div>

        {/* View toggle */}
        <div className="flex items-center bg-slate-100 p-0.5 rounded-lg text-[10px] font-medium text-slate-600">
          <button
            onClick={() => setViewMode('plain')}
            className={`px-2 py-0.5 rounded-md transition-colors ${
              viewMode === 'plain' ? 'bg-white text-slate-900 shadow-xs font-semibold' : 'hover:text-slate-900'
            }`}
          >
            Citizen Plain Speak
          </button>
          <button
            onClick={() => setViewMode('technical')}
            className={`px-2 py-0.5 rounded-md transition-colors ${
              viewMode === 'technical' ? 'bg-white text-slate-900 shadow-xs font-semibold' : 'hover:text-slate-900'
            }`}
          >
            AI Correlation Math
          </button>
        </div>
      </div>

      {/* Primary Human Explanation Card */}
      {viewMode === 'plain' ? (
        <div className="space-y-2">
          {accumulatedReasons.map((reason, idx) => (
            <div
              key={idx}
              className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-2.5 transition-all hover:bg-slate-50/80"
            >
              <div className="mt-0.5 shrink-0">
                {reason.severity === 'severe' ? (
                  <ShieldAlert className="w-4 h-4 text-rose-500" />
                ) : reason.severity === 'high' ? (
                  <AlertTriangle className="w-4 h-4 text-orange-500" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-cyan-600" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1 mb-0.5">
                  <span className="text-xs font-bold text-slate-800 truncate">
                    {reason.factor}
                  </span>
                  <span className="text-[10px] font-mono font-semibold text-slate-500 bg-white px-1.5 py-0.2 rounded border border-slate-200">
                    {reason.confidence}% Confidence
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 leading-snug">
                  {reason.explanation}
                </p>
              </div>
            </div>
          ))}

          {/* Research Insight Callout */}
          <div className="mt-2 p-2.5 rounded-xl bg-cyan-50/80 border border-cyan-200/70 text-[11px] text-cyan-900">
            <div className="font-bold flex items-center gap-1 mb-1 text-cyan-950">
              <Sparkles className="w-3.5 h-3.5 text-cyan-600" />
              <span>How CyberShield AI Protects You</span>
            </div>
            <p className="text-cyan-800 leading-relaxed text-[11px]">
              Individually, an unknown phone call or launching your bank app is not a crime. But when an unknown caller urges you to download a file and your bank app is opened within 90 seconds, CyberShield AI detects the <strong>coordinated extortion trap</strong> before funds are lost.
            </p>
          </div>
        </div>
      ) : (
        /* Technical Correlation Breakdown */
        <div className="space-y-2.5 text-xs">
          <div className="p-2.5 rounded-xl bg-slate-900 text-slate-200 font-mono text-[11px] space-y-1.5">
            <div className="flex justify-between border-b border-slate-800 pb-1 text-cyan-400 font-bold">
              <span>PATTERN MATCH:</span>
              <span>{verdict.patternId}</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Classifier:</span>
              <span className="text-white">Multi-Vector Graph ConvNet</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Temporal Window:</span>
              <span className="text-white">{verdict.totalTimeSpan}</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Correlated Confidence:</span>
              <span className="text-emerald-400 font-bold">{verdict.confidenceScore}%</span>
            </div>
          </div>

          {/* Feature Weights List */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">
              Feature Importance & Cross-Vector Weight
            </span>
            <div className="space-y-1 text-[11px]">
              <div className="flex justify-between items-center bg-slate-50 p-1.5 rounded border border-slate-200">
                <span className="text-slate-700">Cross-channel caller reuse (VoIP → WhatsApp)</span>
                <span className="font-mono font-bold text-cyan-700">+32%</span>
              </div>
              <div className="flex justify-between items-center bg-slate-50 p-1.5 rounded border border-slate-200">
                <span className="text-slate-700">Untrusted APK Sideload (SMS listener permission)</span>
                <span className="font-mono font-bold text-cyan-700">+38%</span>
              </div>
              <div className="flex justify-between items-center bg-slate-50 p-1.5 rounded border border-slate-200">
                <span className="text-slate-700">Temporal proximity to banking session (&lt; 2 min)</span>
                <span className="font-mono font-bold text-cyan-700">+24%</span>
              </div>
              <div className="flex justify-between items-center bg-slate-50 p-1.5 rounded border border-slate-200">
                <span className="text-slate-700">Financial OTP broadcast during active hook</span>
                <span className="font-mono font-bold text-rose-600">+45% (Critical)</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
