import React from 'react';
import { X, ShieldCheck, Lock, EyeOff, Server, AlertCircle } from 'lucide-react';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 overflow-y-auto max-h-[90vh]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md shadow-emerald-600/20">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Privacy & Research Architecture</h2>
            <p className="text-xs text-slate-500">Citizen Protection Without Surveillance</p>
          </div>
        </div>

        {/* Prototype Simulation Notice */}
        <div className="p-3.5 rounded-2xl bg-cyan-50 border border-cyan-200 mb-4 text-xs text-cyan-900">
          <div className="flex items-center gap-2 font-bold mb-1 text-cyan-950">
            <AlertCircle className="w-4 h-4 text-cyan-600" />
            <span>Prototype Replay Engine (Demo Mode)</span>
          </div>
          <p className="leading-relaxed text-[11px] text-cyan-800">
            This interactive application is an AI cybersecurity research prototype demonstrating pattern detection. It simulates real-world attack vectors without accessing any live phone calls, SMS messages, or WhatsApp chats from your physical device.
          </p>
        </div>

        {/* Core Privacy Pillars */}
        <div className="space-y-3 mb-6 text-xs text-slate-700">
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/90 flex items-start gap-2.5">
            <Lock className="w-4 h-4 text-cyan-600 mt-0.5 shrink-0" />
            <div>
              <span className="font-bold text-slate-900 block mb-0.5">1. Zero Cloud Message Ingestion</span>
              <span className="text-slate-600 text-[11px] leading-relaxed block">
                The AI correlation model runs client-side using privacy-preserving metadata heuristics. Personal chat contents, photos, and voice recordings are never dispatched to remote servers.
              </span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/90 flex items-start gap-2.5">
            <EyeOff className="w-4 h-4 text-cyan-600 mt-0.5 shrink-0" />
            <div>
              <span className="font-bold text-slate-900 block mb-0.5">2. Ephemeral Behavioral Telemetry</span>
              <span className="text-slate-600 text-[11px] leading-relaxed block">
                Events expire from device memory automatically after 15 minutes of inactivity. No persistent tracking database is created.
              </span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/90 flex items-start gap-2.5">
            <Server className="w-4 h-4 text-cyan-600 mt-0.5 shrink-0" />
            <div>
              <span className="font-bold text-slate-900 block mb-0.5">3. Indian Data Protection (DPDP Act) Compliant</span>
              <span className="text-slate-600 text-[11px] leading-relaxed block">
                Designed to comply with India's Digital Personal Data Protection Act, emphasizing citizen autonomy, explicit consent, and right to forget.
              </span>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-3 border-t border-slate-100">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 transition-colors"
          >
            Acknowledge
          </button>
        </div>
      </div>
    </div>
  );
};
