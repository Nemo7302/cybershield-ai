import React from 'react';
import { X, PhoneCall, Clock, CheckCircle2, AlertOctagon, ExternalLink } from 'lucide-react';

interface HelplineGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelplineGuideModal: React.FC<HelplineGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 overflow-y-auto max-h-[90vh]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-rose-600 text-white flex items-center justify-center font-extrabold text-xl shadow-md shadow-rose-600/20">
            1930
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">National Cyber Crime Helpline (India)</h2>
            <p className="text-xs text-slate-500">Citizen Financial Cyber Fraud Reporting System (I4C · MHA)</p>
          </div>
        </div>

        {/* The Golden Hour Rule */}
        <div className="mb-4 p-3.5 rounded-2xl bg-amber-50 border border-amber-200">
          <div className="flex items-center gap-2 text-amber-900 font-bold text-sm mb-1">
            <Clock className="w-4 h-4 text-amber-600" />
            <span>The "Golden Hour" Protocol (Crucial First 2 Hours)</span>
          </div>
          <p className="text-xs text-amber-800 leading-relaxed">
            If money has left your bank account, call <strong>1930 immediately</strong>. When reported within 1 to 2 hours of the fraudulent transaction, cyber police dispatch automatic API stop-payment signals directly to the recipient banks, freezing funds in mule accounts before fraudsters can withdraw cash at ATMs.
          </p>
        </div>

        {/* What to have ready */}
        <div className="space-y-3 mb-5">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
            Information You Must Keep Ready Before Calling:
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
              <span className="font-semibold text-slate-800 block mb-0.5">1. Bank Account Details</span>
              <span className="text-slate-600">Your Bank Name, Account Number, and registered mobile number.</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
              <span className="font-semibold text-slate-800 block mb-0.5">2. Transaction ID (UTR)</span>
              <span className="text-slate-600">12-digit UPI reference number or IMPS/NEFT UTR from your bank SMS.</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
              <span className="font-semibold text-slate-800 block mb-0.5">3. Exact Time & Amount</span>
              <span className="text-slate-600">Precise amount debited (e.g. Rs 98,500) and timestamp.</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
              <span className="font-semibold text-slate-800 block mb-0.5">4. Scammer's Identifier</span>
              <span className="text-slate-600">Mobile number, WhatsApp profile, or APK file link received.</span>
            </div>
          </div>
        </div>

        {/* Step-by-Step Flow */}
        <div className="space-y-2 mb-6">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
            What Happens When You Dial 1930:
          </h3>
          <div className="space-y-1.5 text-xs text-slate-700">
            <div className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-cyan-100 text-cyan-800 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">1</span>
              <span>Police operator records transaction details and raises a ticket in the National Portal (CFCFRMS).</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-cyan-100 text-cyan-800 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">2</span>
              <span>An automated alert fires to nodal officers at the destination bank/wallet (Paytm, PhonePe, SBI, ICICI, etc.).</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-cyan-100 text-cyan-800 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">3</span>
              <span>Target mule account is frozen; you receive an SMS with an Acknowledgement Number to file your full FIR.</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
          <a
            href="https://cybercrime.gov.in"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors flex items-center gap-1.5"
          >
            <span>Official Portal (cybercrime.gov.in)</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 transition-colors"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
};
