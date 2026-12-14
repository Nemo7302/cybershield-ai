import React, { useState } from 'react';
import { Phone, MessageSquare, Download, Landmark, Key, ChevronDown, ChevronUp, AlertCircle, ShieldAlert, Sparkles, ExternalLink } from 'lucide-react';
import { ThreatEvent, EventType } from '../types';

interface ThreatTimelineProps {
  events: ThreatEvent[];
  activeStepIndex: number;
  onSelectStep: (index: number) => void;
}

export const ThreatTimeline: React.FC<ThreatTimelineProps> = ({
  events,
  activeStepIndex,
  onSelectStep,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const getEventIcon = (type: EventType) => {
    switch (type) {
      case 'call':
        return Phone;
      case 'whatsapp':
        return MessageSquare;
      case 'apk':
        return Download;
      case 'bank_app':
        return Landmark;
      case 'otp':
      case 'sms':
        return Key;
      default:
        return AlertCircle;
    }
  };

  const getTierBadge = (tier: string) => {
    switch (tier) {
      case 'critical':
        return 'text-rose-600 bg-rose-50 border-rose-200';
      case 'dangerous':
        return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'suspicious':
        return 'text-sky-600 bg-sky-50 border-sky-200';
      default:
        return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-cyan-600" />
          <span>Event Chain & Fraud Replay</span>
        </h3>
        <span className="text-[11px] text-slate-400 font-mono">
          Interactive Timeline
        </span>
      </div>

      <div className="relative pl-3 space-y-3 before:absolute before:left-[19px] before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200">
        {events.map((event, idx) => {
          const Icon = getEventIcon(event.type);
          const isCurrent = idx === activeStepIndex;
          const isPassed = idx < activeStepIndex;
          const isExpanded = expandedId === event.id || (isCurrent && expandedId === null);

          return (
            <div
              key={event.id}
              onClick={() => onSelectStep(idx)}
              className={`relative pl-7 transition-all duration-300 cursor-pointer group`}
            >
              {/* Timeline Connector Dot */}
              <div
                className={`absolute left-0 top-3.5 -translate-x-1/2 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 z-10 ${
                  isCurrent
                    ? 'bg-cyan-600 text-white ring-4 ring-cyan-100 shadow-sm scale-110'
                    : isPassed
                    ? 'bg-slate-800 text-white'
                    : 'bg-white text-slate-400 border border-slate-300'
                }`}
              >
                <Icon className="w-3 h-3" />
              </div>

              {/* Event Card */}
              <div
                className={`p-3 rounded-2xl transition-all duration-300 border ${
                  isCurrent
                    ? 'bg-white border-cyan-400/80 shadow-md ring-1 ring-cyan-200/50'
                    : 'bg-white/80 hover:bg-white border-slate-200/80 hover:border-slate-300 shadow-xs'
                }`}
              >
                {/* Header line: Time, Channel, Risk Badge */}
                <div className="flex items-center justify-between gap-2 mb-1.5 text-xs">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="font-mono text-[11px] text-slate-400 tabular-nums shrink-0">
                      {event.timestamp}
                    </span>
                    <span className="text-slate-300">·</span>
                    <span className="font-semibold text-slate-700 truncate text-[11px]">
                      {event.channel}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold border tabular-nums ${getTierBadge(
                        event.riskTier
                      )}`}
                    >
                      {event.correlatedRisk}% Risk
                    </span>
                  </div>
                </div>

                {/* Event Title */}
                <h4 className="text-xs font-bold text-slate-900 group-hover:text-cyan-700 transition-colors">
                  {event.title}
                </h4>

                {/* Short Summary */}
                <p className="text-[12px] text-slate-600 mt-1 leading-relaxed">
                  {event.summary}
                </p>

                {/* Simulated Payload / Device Action Preview Card */}
                {isCurrent && (
                  <div className="mt-2.5 p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px]">
                    <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1 flex items-center justify-between">
                      <span>Simulated Device Intercept</span>
                      <span className="text-cyan-600 font-semibold font-mono">{event.timeOffset}</span>
                    </div>

                    {/* WhatsApp Chat Preview */}
                    {event.type === 'whatsapp' && (
                      <div className="bg-[#e7f8ee] p-2 rounded-lg border border-emerald-200 text-slate-800">
                        <div className="font-semibold text-[11px] text-emerald-800 mb-0.5">
                          {event.payloadMock.sender}
                        </div>
                        <p className="text-[11px] text-slate-700 leading-snug">
                          {event.payloadMock.message}
                        </p>
                      </div>
                    )}

                    {/* Call Alert Preview */}
                    {event.type === 'call' && (
                      <div className="bg-amber-50/70 p-2 rounded-lg border border-amber-200 text-slate-800">
                        <div className="flex justify-between items-center text-[10px] text-amber-800 font-semibold mb-0.5">
                          <span>{event.payloadMock.callerLocation}</span>
                          <span>{event.payloadMock.callDuration}</span>
                        </div>
                        <p className="italic text-slate-700">
                          {event.payloadMock.message}
                        </p>
                      </div>
                    )}

                    {/* APK Download / Permission Preview */}
                    {event.type === 'apk' && (
                      <div className="bg-rose-50/70 p-2 rounded-lg border border-rose-200 text-slate-800">
                        <div className="flex justify-between font-mono font-semibold text-rose-800 mb-1">
                          <span>{event.payloadMock.fileName}</span>
                          <span>{event.payloadMock.fileSize}</span>
                        </div>
                        <div className="text-[10px] text-slate-600">
                          <span className="font-semibold text-rose-700">Abnormal Permissions Requested:</span>
                          <ul className="list-disc pl-4 mt-0.5 space-y-0.5">
                            {event.payloadMock.permissions?.map((p, pIdx) => (
                              <li key={pIdx} className="font-mono text-[10px] text-slate-700">{p}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    {/* Bank App Launch Preview */}
                    {event.type === 'bank_app' && (
                      <div className="bg-blue-50/70 p-2 rounded-lg border border-blue-200 text-slate-800">
                        <div className="font-semibold text-blue-900 mb-0.5">
                          Target Banking App: {event.payloadMock.appName}
                        </div>
                        <p className="text-slate-600 text-[10px]">
                          Foreground lifecycle changed while unverified session was active.
                        </p>
                      </div>
                    )}

                    {/* OTP SMS Alert Preview */}
                    {event.type === 'otp' && (
                      <div className="bg-rose-50 p-2 rounded-lg border border-rose-300 text-slate-900">
                        <div className="font-semibold text-rose-900 flex items-center justify-between mb-1">
                          <span>{event.payloadMock.otpService}</span>
                          <span className="bg-rose-600 text-white text-[9px] px-1.5 py-0.2 rounded font-mono font-bold">URGENT</span>
                        </div>
                        <p className="font-mono text-[11px] bg-white p-1.5 rounded border border-rose-200 text-slate-800">
                          {event.payloadMock.message}
                        </p>
                        <p className="text-[10px] text-rose-700 font-bold mt-1">
                          ⚠️ {event.payloadMock.otpWarning}
                        </p>
                      </div>
                    )}

                    {/* SMS Utility Preview */}
                    {event.type === 'sms' && (
                      <div className="bg-slate-100 p-2 rounded-lg border border-slate-200 text-slate-800">
                        <div className="font-semibold text-slate-800 mb-0.5">
                          {event.payloadMock.sender}
                        </div>
                        <p className="text-slate-700 text-[11px]">
                          {event.payloadMock.message}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Collapsible Deep Signals */}
                <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setExpandedId(isExpanded ? null : event.id);
                    }}
                    className="text-cyan-700 hover:text-cyan-800 font-medium flex items-center gap-1"
                  >
                    <span>{isExpanded ? 'Hide Technical Signals' : `View ${event.signals.length} Signals`}</span>
                    {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                  </button>

                  <div className="text-[10px] text-slate-400">
                    Isolated: <span className="font-semibold font-mono text-slate-600">{event.isolatedRisk}%</span>
                  </div>
                </div>

                {isExpanded && (
                  <div className="mt-2 p-2 rounded-lg bg-slate-50/90 border border-slate-200/70 text-[10px] space-y-1">
                    <div className="font-semibold text-slate-700 mb-1">Feature Extraction Signals:</div>
                    {event.signals.map((sig, sIdx) => (
                      <div key={sIdx} className="flex items-start gap-1.5 text-slate-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-1 shrink-0" />
                        <span>{sig}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
