import React from 'react';
import { ShieldAlert, ShieldCheck, History, ArrowRight } from 'lucide-react';

interface RecentScansProps {
  onSelectKnownScenario: (scenarioId: string) => void;
}

const PAST_INCIDENTS = [
  {
    id: 'fedex-customs-apk',
    time: 'Today, 14:02',
    name: 'FedEx Parcel & KYC APK Scam',
    vector: 'VoIP Call → WhatsApp → Sideloaded APK',
    verdict: 'Critical Threat Intercepted',
    threatLevel: 'critical',
    score: 99,
  },
  {
    id: 'electricity-bill-sms',
    time: 'Yesterday, 19:40',
    name: 'Electricity Cutoff Power Scare',
    vector: 'Urgent SMS → Remote Screen Share → UPI PIN',
    verdict: 'Prevented Screen Mirroring',
    threatLevel: 'dangerous',
    score: 96,
  },
  {
    id: 'digital-arrest-court',
    time: '14 Oct, 11:15',
    name: 'Digital Arrest CBI Coercion',
    vector: 'WhatsApp Video Call → Forged SC Warrant',
    verdict: 'Coercive RTGS Transfer Blocked',
    threatLevel: 'critical',
    score: 98,
  },
  {
    id: 'benign-courier',
    time: '12 Oct, 16:30',
    name: 'Amazon India OTP for Delivery',
    vector: 'Standard Delivery Agent PIN Verification',
    verdict: 'Safe / Normal Transaction',
    threatLevel: 'safe',
    score: 12,
  },
];

export const RecentScans: React.FC<RecentScansProps> = ({ onSelectKnownScenario }) => {
  return (
    <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-2.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <History className="w-3.5 h-3.5 text-cyan-600" />
          <h3 className="text-xs font-bold text-slate-800">Recent Incident History</h3>
        </div>
        <span className="text-[10px] font-mono text-slate-400">Past 7 Days</span>
      </div>

      <div className="space-y-1.5">
        {PAST_INCIDENTS.map((item) => (
          <div
            key={item.id}
            onClick={() => {
              if (item.id !== 'benign-courier') {
                onSelectKnownScenario(item.id);
              }
            }}
            className={`p-2.5 rounded-xl border transition-all text-xs flex items-center justify-between gap-2 ${
              item.id === 'benign-courier'
                ? 'bg-slate-50 border-slate-200/60 opacity-80 cursor-default'
                : 'bg-white hover:bg-slate-50 border-slate-200 cursor-pointer group'
            }`}
          >
            <div className="flex items-start gap-2 min-w-0">
              <div className="mt-0.5 shrink-0">
                {item.threatLevel === 'safe' ? (
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                ) : (
                  <ShieldAlert className="w-4 h-4 text-rose-600" />
                )}
              </div>
              <div className="min-w-0">
                <div className="font-bold text-slate-900 truncate group-hover:text-cyan-700 transition-colors">
                  {item.name}
                </div>
                <div className="text-[10px] text-slate-500 truncate">
                  {item.vector}
                </div>
              </div>
            </div>

            <div className="text-right shrink-0">
              <span
                className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${
                  item.threatLevel === 'safe'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-rose-50 text-rose-700 border-rose-200'
                }`}
              >
                {item.score}% Risk
              </span>
              <div className="text-[9px] text-slate-400 mt-0.5 font-mono">
                {item.time}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
