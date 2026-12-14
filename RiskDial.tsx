import React from 'react';
import { ShieldAlert, ShieldCheck, Shield, AlertTriangle } from 'lucide-react';
import { RiskTier } from '../types';

interface RiskDialProps {
  score: number;
  isolatedScore: number;
  tier: RiskTier;
  stepNumber: number;
  totalSteps: number;
  scenarioTitle: string;
}

export const RiskDial: React.FC<RiskDialProps> = ({
  score,
  isolatedScore,
  tier,
  stepNumber,
  totalSteps,
}) => {
  // SVG circular gauge geometry
  const size = 180;
  const strokeWidth = 12;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  // 240 degree arc gauge for speedometer style
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getTierColors = (t: RiskTier) => {
    switch (t) {
      case 'critical':
        return {
          stroke: '#e11d48',
          bgGlow: 'from-rose-500/20 to-orange-500/10',
          textColor: 'text-rose-600',
          badgeBg: 'bg-rose-50 text-rose-700 border-rose-200',
          label: 'CRITICAL MULTI-VECTOR ATTACK',
          subLabel: 'Immediate Interception Recommended',
          icon: ShieldAlert
        };
      case 'dangerous':
        return {
          stroke: '#ea580c',
          bgGlow: 'from-orange-500/20 to-amber-500/10',
          textColor: 'text-orange-600',
          badgeBg: 'bg-orange-50 text-orange-700 border-orange-200',
          label: 'HIGH SUSPICION DETECTED',
          subLabel: 'Dangerous Pattern Unfolding',
          icon: AlertTriangle
        };
      case 'suspicious':
        return {
          stroke: '#0284c7',
          bgGlow: 'from-cyan-500/20 to-blue-500/10',
          textColor: 'text-sky-600',
          badgeBg: 'bg-sky-50 text-sky-700 border-sky-200',
          label: 'ELEVATED CORRELATION',
          subLabel: 'Cross-Channel Contact Active',
          icon: Shield
        };
      case 'low':
      case 'safe':
      default:
        return {
          stroke: '#059669',
          bgGlow: 'from-emerald-500/20 to-teal-500/10',
          textColor: 'text-emerald-600',
          badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          label: 'GUARDED / MONITORING',
          subLabel: 'Single Unverified Event',
          icon: ShieldCheck
        };
    }
  };

  const style = getTierColors(tier);
  const StatusIcon = style.icon;

  return (
    <div className="relative flex flex-col items-center justify-center p-4 rounded-3xl bg-gradient-to-b from-white/95 to-slate-50/80 border border-slate-200/90 shadow-sm backdrop-blur-md">
      {/* Background ambient radar glow */}
      <div className={`absolute inset-4 -z-10 rounded-full blur-2xl opacity-60 bg-gradient-to-tr ${style.bgGlow} transition-all duration-700`} />

      {/* Dial Header Info */}
      <div className="w-full flex items-center justify-between px-2 mb-2 text-xs">
        <div className="flex items-center gap-1.5 text-slate-500 font-medium">
          <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping" />
          <span>Real-Time Threat Dial</span>
        </div>
        <div className="text-slate-400 font-mono text-[11px] tabular-nums">
          Event {stepNumber} of {totalSteps}
        </div>
      </div>

      {/* Circular Gauge Graphic */}
      <div className="relative flex items-center justify-center my-1">
        <svg
          width={size}
          height={size}
          className="transform -rotate-90 transition-transform duration-500"
        >
          {/* Subtle background track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="#e2e8f0"
            strokeWidth={strokeWidth}
            strokeDasharray="4 6"
            className="opacity-70"
          />

          {/* Isolated Risk Marker (faint comparison ring) */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius - 8}
            fill="transparent"
            stroke="#94a3b8"
            strokeWidth={3}
            strokeDasharray={circumference}
            strokeDashoffset={circumference - (isolatedScore / 100) * circumference}
            strokeLinecap="round"
            className="transition-all duration-700 opacity-40"
          />

          {/* Main Correlated Risk Progress Arc */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke={style.stroke}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-700 ease-out"
          />
        </svg>

        {/* Center Display: Numeric Score and Status */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <div className="flex items-center justify-center p-2 rounded-2xl bg-white/90 shadow-sm border border-slate-100 mb-0.5">
            <StatusIcon className={`w-5 h-5 ${style.textColor} transition-colors duration-500`} />
          </div>
          <div className="flex items-baseline justify-center">
            <span className={`text-3xl font-extrabold tracking-tight font-mono tabular-nums ${style.textColor} transition-colors duration-500`}>
              {score}
            </span>
            <span className="text-xs font-semibold text-slate-400 ml-0.5">/100</span>
          </div>
          <span className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
            Correlated Risk
          </span>
        </div>
      </div>

      {/* Status Tier Banner */}
      <div className="mt-2 text-center w-full px-2">
        <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold shadow-xs ${style.badgeBg} transition-all duration-300`}>
          <span className="w-1.5 h-1.5 rounded-full bg-current" />
          <span>{style.label}</span>
        </div>
        <p className="text-[12px] text-slate-500 mt-1 font-medium line-clamp-1">
          {style.subLabel}
        </p>
      </div>

      {/* Research Contrast Strip: Isolated Risk vs Correlated Risk */}
      <div className="w-full mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] px-1 text-slate-600">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-slate-400/80" />
          <span className="text-slate-500">Single Event Risk:</span>
          <span className="font-mono font-semibold text-slate-700 tabular-nums">{isolatedScore}%</span>
        </div>
        <div className="flex items-center gap-1 text-cyan-700 font-medium">
          <span className="font-semibold">+{(score - isolatedScore > 0 ? score - isolatedScore : 0)}%</span>
          <span className="text-[10px] text-cyan-600 bg-cyan-50 px-1.5 py-0.5 rounded border border-cyan-100">
            Chain Multiplier
          </span>
        </div>
      </div>
    </div>
  );
};
