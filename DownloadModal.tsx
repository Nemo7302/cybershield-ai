import React, { useState } from 'react';
import { X, Download, Terminal, Check, FolderArchive, Github, Laptop, Sparkles, ExternalLink } from 'lucide-react';
import { downloadProjectZip } from '../utils/exporter';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DownloadModal: React.FC<DownloadModalProps> = ({ isOpen, onClose }) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [progressMsg, setProgressMsg] = useState('');
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleDownload = async () => {
    setIsDownloading(true);
    setProgressMsg('Preparing archive...');
    try {
      await downloadProjectZip((msg) => setProgressMsg(msg));
      setDownloadSuccess(true);
    } catch (err) {
      setProgressMsg('Download failed. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  const copyToClipboard = (cmd: string, id: string) => {
    navigator.clipboard.writeText(cmd);
    setCopiedCmd(id);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="relative w-full max-w-xl bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 overflow-y-auto max-h-[92vh]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-600 to-teal-500 text-white flex items-center justify-center shadow-md shadow-cyan-600/20">
            <Download className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Download CyberShield AI</h2>
            <p className="text-xs text-slate-500">Full source code package for local development & deployment</p>
          </div>
        </div>

        {/* Primary Download Button Card */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-50 to-teal-50 border border-cyan-200/80 mb-5 text-center">
          <h3 className="text-sm font-bold text-slate-900 mb-1">
            Instant One-Click ZIP Download
          </h3>
          <p className="text-xs text-slate-600 mb-3 max-w-md mx-auto">
            Includes all React 19 components, Tailwind CSS styling, TypeScript schemas, sound synthesizers, and realistic Indian cyber fraud scenarios.
          </p>

          <button
            onClick={handleDownload}
            disabled={isDownloading}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md shadow-slate-900/20 flex items-center justify-center gap-2 mx-auto transition-all disabled:opacity-60"
          >
            {isDownloading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>{progressMsg || 'Generating ZIP archive...'}</span>
              </>
            ) : downloadSuccess ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Downloaded! Click to Download Again</span>
              </>
            ) : (
              <>
                <FolderArchive className="w-4 h-4 text-cyan-400" />
                <span>Download Complete Project (.ZIP)</span>
              </>
            )}
          </button>
        </div>

        {/* How to Run Locally Guide */}
        <div className="space-y-3 mb-5">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-800 uppercase tracking-wider">
            <Terminal className="w-4 h-4 text-cyan-600" />
            <span>How to Run Locally on Your Computer</span>
          </div>

          <div className="space-y-2 text-xs">
            {/* Step 1 */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="font-semibold text-slate-800 mb-1">
                1. Unzip the downloaded file and open a terminal in the folder
              </div>
              <div className="flex items-center justify-between bg-slate-900 text-cyan-400 p-2 rounded-lg font-mono text-[11px]">
                <code>cd cybershield-ai-prototype</code>
                <button
                  onClick={() => copyToClipboard('cd cybershield-ai-prototype', 'cd')}
                  className="text-slate-400 hover:text-white"
                >
                  {copiedCmd === 'cd' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : 'Copy'}
                </button>
              </div>
            </div>

            {/* Step 2 */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="font-semibold text-slate-800 mb-1">
                2. Install all required dependencies
              </div>
              <div className="flex items-center justify-between bg-slate-900 text-cyan-400 p-2 rounded-lg font-mono text-[11px]">
                <code>npm install</code>
                <button
                  onClick={() => copyToClipboard('npm install', 'install')}
                  className="text-slate-400 hover:text-white"
                >
                  {copiedCmd === 'install' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : 'Copy'}
                </button>
              </div>
            </div>

            {/* Step 3 */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="font-semibold text-slate-800 mb-1">
                3. Start the Vite local development server
              </div>
              <div className="flex items-center justify-between bg-slate-900 text-emerald-400 p-2 rounded-lg font-mono text-[11px]">
                <code>npm run dev</code>
                <button
                  onClick={() => copyToClipboard('npm run dev', 'dev')}
                  className="text-slate-400 hover:text-white"
                >
                  {copiedCmd === 'dev' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : 'Copy'}
                </button>
              </div>
              <p className="text-[11px] text-slate-500 mt-1.5">
                Open <strong>http://localhost:3000</strong> in your browser to view the application.
              </p>
            </div>
          </div>
        </div>

        {/* Alternative: Google AI Studio UI Export */}
        <div className="p-3.5 rounded-2xl bg-slate-100/80 border border-slate-200/90 text-xs text-slate-700">
          <div className="font-bold text-slate-900 flex items-center gap-1.5 mb-1">
            <Sparkles className="w-3.5 h-3.5 text-cyan-600" />
            <span>Google AI Studio Platform Options:</span>
          </div>
          <p className="text-slate-600 text-[11px] leading-relaxed">
            You can also export this repository directly to <strong>GitHub</strong> or download a zip via the Google AI Studio top-right toolbar or project settings menu.
          </p>
        </div>

        {/* Modal Footer */}
        <div className="flex justify-end pt-4 border-t border-slate-100 mt-4">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
