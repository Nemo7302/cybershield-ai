import React from 'react';
import { X, Lock, Smartphone, ShieldCheck, Phone, CheckCircle2 } from 'lucide-react';

interface UpiLockGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UpiLockGuideModal: React.FC<UpiLockGuideModalProps> = ({ isOpen, onClose }) => {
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
          <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-md">
            <Lock className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">How to Freeze UPI & NetBanking</h2>
            <p className="text-xs text-slate-500">Emergency Citizen Lockdown Steps in India</p>
          </div>
        </div>

        <div className="space-y-3.5 mb-6 text-xs text-slate-700">
          {/* Method 1 */}
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/90">
            <div className="flex items-center gap-2 font-bold text-slate-900 mb-1">
              <span className="w-5 h-5 rounded-full bg-cyan-600 text-white flex items-center justify-center text-[10px]">1</span>
              <span>NPCI USSD Quick Deactivation (*99#)</span>
            </div>
            <p className="text-slate-600 leading-relaxed mb-2">
              From your registered SIM, dial <strong>*99#</strong>. Select <em>Option 7 (My Profile)</em>, then select <em>Option 4 (Disable UPI)</em>. This immediately de-links your bank account from Google Pay, PhonePe, and Paytm at the national switch level.
            </p>
          </div>

          {/* Method 2 */}
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/90">
            <div className="flex items-center gap-2 font-bold text-slate-900 mb-1">
              <span className="w-5 h-5 rounded-full bg-cyan-600 text-white flex items-center justify-center text-[10px]">2</span>
              <span>Direct Bank Emergency Toll-Free Numbers</span>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-1.5 font-mono text-[11px]">
              <div className="p-2 rounded-lg bg-white border border-slate-200">
                <span className="font-bold text-slate-900 block font-sans">SBI (State Bank)</span>
                <span className="text-cyan-700">1800 1234 / 1800 2100</span>
              </div>
              <div className="p-2 rounded-lg bg-white border border-slate-200">
                <span className="font-bold text-slate-900 block font-sans">HDFC Bank</span>
                <span className="text-cyan-700">1800 1600 / 1800 2600</span>
              </div>
              <div className="p-2 rounded-lg bg-white border border-slate-200">
                <span className="font-bold text-slate-900 block font-sans">ICICI Bank</span>
                <span className="text-cyan-700">1800 1080</span>
              </div>
              <div className="p-2 rounded-lg bg-white border border-slate-200">
                <span className="font-bold text-slate-900 block font-sans">Axis Bank</span>
                <span className="text-cyan-700">1800 419 5959</span>
              </div>
            </div>
          </div>

          {/* Method 3 */}
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/90">
            <div className="flex items-center gap-2 font-bold text-slate-900 mb-1">
              <span className="w-5 h-5 rounded-full bg-cyan-600 text-white flex items-center justify-center text-[10px]">3</span>
              <span>Kill Background Sideloaded APKs</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Open Android <em>Settings → Apps → See all apps</em>. Look for any application installed in the last 15 minutes that you did not download from Google Play Store (e.g. FedEx KYC, Bijli Mitra). Tap <strong>Force Stop</strong> and <strong>Uninstall</strong> immediately.
            </p>
          </div>
        </div>

        <div className="flex justify-end pt-3 border-t border-slate-100">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 transition-colors"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
};
