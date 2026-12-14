import React from 'react';
import { Wifi, BatteryMedium, Signal, Smartphone, Maximize2, Shield } from 'lucide-react';

interface PhoneContainerProps {
  children: React.ReactNode;
  isFramed: boolean;
  onToggleFrame: () => void;
  activeTime: string;
}

export const PhoneContainer: React.FC<PhoneContainerProps> = ({
  children,
  isFramed,
  onToggleFrame,
  activeTime,
}) => {
  if (!isFramed) {
    // Responsive Viewport Canvas mode (expanded)
    return (
      <div className="w-full max-w-2xl mx-auto bg-slate-50 min-h-screen border-x border-slate-200/80 shadow-xs relative pb-20">
        {children}
      </div>
    );
  }

  // Realistic Smartphone Device Chassis
  return (
    <div className="relative mx-auto my-4 transition-all duration-500 ease-out">
      {/* Outer Phone Hardware Rim */}
      <div className="relative w-[390px] sm:w-[410px] h-[844px] bg-slate-900 rounded-[52px] p-3.5 shadow-2xl ring-1 ring-slate-800/80 shadow-cyan-900/10">
        {/* Subtle bezel highlight & buttons */}
        <div className="absolute -left-1 top-24 w-1 h-8 bg-slate-700 rounded-l-xs" />
        <div className="absolute -left-1 top-36 w-1 h-12 bg-slate-700 rounded-l-xs" />
        <div className="absolute -left-1 top-52 w-1 h-12 bg-slate-700 rounded-l-xs" />
        <div className="absolute -right-1 top-32 w-1 h-16 bg-slate-700 rounded-r-xs" />

        {/* Inner Phone Screen */}
        <div className="relative w-full h-full bg-slate-50 rounded-[42px] overflow-hidden flex flex-col border border-slate-300/40">
          {/* Hardware Status Bar & Dynamic Island */}
          <div className="h-10 w-full bg-white/90 backdrop-blur-md flex items-center justify-between px-6 pt-1 shrink-0 z-30 border-b border-slate-100/60">
            {/* Clock */}
            <span className="text-[12px] font-bold text-slate-800 font-mono tracking-tight tabular-nums">
              {activeTime || '14:05'}
            </span>

            {/* Dynamic Island / Speaker punch-hole */}
            <div className="w-24 h-4.5 bg-slate-900 rounded-full flex items-center justify-center px-2">
              <div className="w-2.5 h-2.5 rounded-full bg-slate-950 ring-1 ring-slate-800 mr-2" />
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-500/80 animate-pulse" />
            </div>

            {/* Status Icons */}
            <div className="flex items-center gap-1.5 text-slate-700">
              <Signal className="w-3 h-3" />
              <Wifi className="w-3 h-3" />
              <span className="text-[10px] font-mono font-bold ml-0.5">5G</span>
              <BatteryMedium className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Main App Scrollable Viewport */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden relative scroll-smooth">
            {children}
          </div>

          {/* Bottom Home Indicator Bar */}
          <div className="h-6 w-full bg-white/80 backdrop-blur-md flex items-center justify-center shrink-0 z-30">
            <div className="w-32 h-1 bg-slate-400/80 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
};
