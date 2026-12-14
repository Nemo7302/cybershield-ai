import React, { useState, useEffect, useRef } from 'react';
import {
  Shield,
  ShieldAlert,
  ShieldCheck,
  Radio,
  Volume2,
  VolumeX,
  Smartphone,
  Maximize2,
  Minimize2,
  Network,
  HelpCircle,
  Clock,
  History,
  Lock,
  PhoneCall,
  Sparkles,
  Info,
  ChevronRight,
  Layers,
  Activity,
  Cpu,
  RefreshCw,
  Download,
} from 'lucide-react';
import { SCENARIOS } from './data/scenarios';
import { FraudScenario, RiskTier } from './types';
import { RiskDial } from './components/RiskDial';
import { PipelineVisualizer } from './components/PipelineVisualizer';
import { LiveReplayControls } from './components/LiveReplayControls';
import { ThreatTimeline } from './components/ThreatTimeline';
import { ExplainablePanel } from './components/ExplainablePanel';
import { ActionPanel } from './components/ActionPanel';
import { RecentScans } from './components/RecentScans';
import { PhoneContainer } from './components/PhoneContainer';
import { HelplineGuideModal } from './components/HelplineGuideModal';
import { UpiLockGuideModal } from './components/UpiLockGuideModal';
import { CorrelationGraphModal } from './components/CorrelationGraphModal';
import { PrivacyModal } from './components/PrivacyModal';
import { DownloadModal } from './components/DownloadModal';
import { soundEffects } from './utils/audio';

export default function App() {
  const [currentScenario, setCurrentScenario] = useState<FraudScenario>(SCENARIOS[0]);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(1);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isFramed, setIsFramed] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'timeline' | 'explain' | 'toolkit'>('dashboard');

  // Modals state
  const [showHelplineModal, setShowHelplineModal] = useState<boolean>(false);
  const [showUpiModal, setShowUpiModal] = useState<boolean>(false);
  const [showGraphModal, setShowGraphModal] = useState<boolean>(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState<boolean>(false);
  const [showDownloadModal, setShowDownloadModal] = useState<boolean>(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const totalSteps = currentScenario.events.length;
  const currentEvent = currentScenario.events[currentStepIndex];
  const allEventsUpToCurrent = currentScenario.events.slice(0, currentStepIndex + 1);

  // Dynamic pipeline stage (maps 0..totalSteps-1 to 1..6)
  const currentPipelineStage = Math.min(Math.round(((currentStepIndex + 1) / totalSteps) * 6), 6);

  // Sound triggering on step change
  useEffect(() => {
    if (currentEvent) {
      if (currentEvent.riskTier === 'critical') {
        soundEffects.criticalAlert(soundEnabled);
      } else if (currentEvent.riskTier === 'dangerous' || currentEvent.riskTier === 'suspicious') {
        soundEffects.warningChime(soundEnabled);
      } else {
        soundEffects.stepForward(soundEnabled);
      }
    }
  }, [currentStepIndex, currentScenario.id]);

  // Auto-replay interval
  useEffect(() => {
    if (isPlaying) {
      const intervalMs = Math.round(3200 / speed);
      timerRef.current = setInterval(() => {
        setCurrentStepIndex((prev) => {
          if (prev >= totalSteps - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, intervalMs);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, speed, totalSteps]);

  const handleTogglePlay = () => {
    soundEffects.softClick(soundEnabled);
    if (currentStepIndex >= totalSteps - 1) {
      setCurrentStepIndex(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  const handleStepNext = () => {
    soundEffects.softClick(soundEnabled);
    setIsPlaying(false);
    if (currentStepIndex < totalSteps - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    }
  };

  const handleStepPrev = () => {
    soundEffects.softClick(soundEnabled);
    setIsPlaying(false);
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  const handleReset = () => {
    soundEffects.softClick(soundEnabled);
    setIsPlaying(false);
    setCurrentStepIndex(0);
  };

  const handleToggleSpeed = () => {
    soundEffects.softClick(soundEnabled);
    setSpeed((prev) => (prev === 1 ? 2 : prev === 2 ? 0.75 : 1));
  };

  const handleSelectScenario = (scenario: FraudScenario) => {
    soundEffects.softClick(soundEnabled);
    setIsPlaying(false);
    setCurrentScenario(scenario);
    setCurrentStepIndex(0);
  };

  const handleSelectKnownScenarioById = (id: string) => {
    const found = SCENARIOS.find((s) => s.id === id);
    if (found) {
      handleSelectScenario(found);
      setActiveTab('dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-sky-50/40 to-slate-100 text-slate-800 antialiased flex flex-col selection:bg-cyan-100 selection:text-cyan-900">
      {/* Top Application Bar */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-slate-200/80 px-4 lg:px-8 py-3 transition-colors">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-600 via-teal-500 to-emerald-500 flex items-center justify-center text-white shadow-sm shadow-cyan-600/30">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base tracking-tight text-slate-900">
                  CyberShield<span className="text-cyan-600"> AI</span>
                </span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-cyan-50 text-cyan-800 border border-cyan-200">
                  Citizen Defense Assistant
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                On-device behavioral correlation & plain-language explainable fraud protection
              </p>
            </div>
          </div>

          {/* Controls: Audio mute, Device frame toggle, Privacy & Help */}
          <div className="flex items-center gap-2">
            {/* Audio Toggle */}
            <button
              onClick={() => setSoundEnabled((prev) => !prev)}
              title={soundEnabled ? 'Mute audio cues' : 'Enable audio cues'}
              className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200/80 transition-colors"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-cyan-600" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
            </button>

            {/* Frame toggle for desktop users */}
            <button
              onClick={() => setIsFramed((prev) => !prev)}
              title={isFramed ? 'Switch to Full Screen View' : 'Switch to Smartphone Chassis'}
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 border border-slate-200/80 transition-colors"
            >
              <Smartphone className="w-3.5 h-3.5 text-cyan-600" />
              <span>{isFramed ? 'Expanded View' : 'Device Frame'}</span>
            </button>

            {/* Download Code Button */}
            <button
              onClick={() => setShowDownloadModal(true)}
              className="px-3 py-1.5 rounded-xl text-xs font-bold text-slate-800 bg-cyan-100 hover:bg-cyan-200 border border-cyan-300 flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <Download className="w-3.5 h-3.5 text-cyan-700" />
              <span>Download Code</span>
            </button>

            {/* Helpline quick button */}
            <button
              onClick={() => setShowHelplineModal(true)}
              className="px-3 py-1.5 rounded-xl text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <PhoneCall className="w-3.5 h-3.5 text-rose-600" />
              <span>Helpline 1930</span>
            </button>

            {/* Privacy info button */}
            <button
              onClick={() => setShowPrivacyModal(true)}
              title="Privacy & Simulation Transparency"
              className="p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 border border-slate-200/80 transition-colors"
            >
              <Info className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area: Responsive Grid on Desktop, Centered on Mobile */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-2 sm:p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left / Center: The Mobile Phone Simulation Display (Span 7 on desktop) */}
        <div className={`lg:col-span-7 flex flex-col items-center w-full`}>
          <PhoneContainer
            isFramed={isFramed}
            onToggleFrame={() => setIsFramed((prev) => !prev)}
            activeTime={currentEvent?.timestamp?.slice(0, 5) || '14:05'}
          >
            {/* Phone Internal App Content */}
            <div className="p-3.5 sm:p-4 space-y-3.5">
              {/* Internal In-App Header */}
              <div className="flex items-center justify-between pb-1 border-b border-slate-200/60">
                <div className="flex items-center gap-1.5">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-cyan-600 to-teal-500 flex items-center justify-center text-white">
                    <Shield className="w-4 h-4" />
                  </div>
                  <span className="font-extrabold text-sm text-slate-900 tracking-tight">
                    CyberShield<span className="text-cyan-600"> AI</span>
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Active Guard</span>
                  </span>
                </div>
              </div>

              {/* Mode Tabs inside the Mobile App */}
              <div className="grid grid-cols-4 gap-1 p-1 bg-slate-200/70 rounded-xl text-xs font-semibold text-slate-600">
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`py-1.5 px-1 rounded-lg text-center transition-all ${
                    activeTab === 'dashboard'
                      ? 'bg-white text-slate-900 shadow-xs font-bold'
                      : 'hover:text-slate-900'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('timeline')}
                  className={`py-1.5 px-1 rounded-lg text-center transition-all ${
                    activeTab === 'timeline'
                      ? 'bg-white text-slate-900 shadow-xs font-bold'
                      : 'hover:text-slate-900'
                  }`}
                >
                  Replay
                </button>
                <button
                  onClick={() => setActiveTab('explain')}
                  className={`py-1.5 px-1 rounded-lg text-center transition-all ${
                    activeTab === 'explain'
                      ? 'bg-white text-slate-900 shadow-xs font-bold'
                      : 'hover:text-slate-900'
                  }`}
                >
                  Why Flagged
                </button>
                <button
                  onClick={() => setActiveTab('toolkit')}
                  className={`py-1.5 px-1 rounded-lg text-center transition-all ${
                    activeTab === 'toolkit'
                      ? 'bg-white text-slate-900 shadow-xs font-bold'
                      : 'hover:text-slate-900'
                  }`}
                >
                  Citizen SOS
                </button>
              </div>

              {/* TAB 1: DASHBOARD OVERVIEW */}
              {activeTab === 'dashboard' && (
                <div className="space-y-3.5">
                  {/* Hero Risk Dial Component */}
                  <RiskDial
                    score={currentEvent?.correlatedRisk || 18}
                    isolatedScore={currentEvent?.isolatedRisk || 18}
                    tier={currentEvent?.riskTier || 'low'}
                    stepNumber={currentStepIndex + 1}
                    totalSteps={totalSteps}
                    scenarioTitle={currentScenario.title}
                  />

                  {/* Live Replay Controls Card */}
                  <LiveReplayControls
                    scenarios={SCENARIOS}
                    currentScenario={currentScenario}
                    onSelectScenario={handleSelectScenario}
                    isPlaying={isPlaying}
                    onTogglePlay={handleTogglePlay}
                    onStepNext={handleStepNext}
                    onStepPrev={handleStepPrev}
                    onReset={handleReset}
                    currentStepIndex={currentStepIndex}
                    totalSteps={totalSteps}
                    speed={speed}
                    onToggleSpeed={handleToggleSpeed}
                  />

                  {/* AI Pipeline Visualizer */}
                  <PipelineVisualizer
                    currentStage={currentPipelineStage}
                    stepTitle={currentEvent?.title || ''}
                  />

                  {/* Threat Timeline Preview */}
                  <ThreatTimeline
                    events={currentScenario.events}
                    activeStepIndex={currentStepIndex}
                    onSelectStep={(idx) => {
                      soundEffects.softClick(soundEnabled);
                      setIsPlaying(false);
                      setCurrentStepIndex(idx);
                    }}
                  />

                  {/* Explainable Panel Preview */}
                  <ExplainablePanel
                    currentEvent={currentEvent}
                    verdict={currentScenario.finalVerdict}
                    allEventsUpToCurrent={allEventsUpToCurrent}
                  />

                  {/* Action Guidance Panel */}
                  <ActionPanel
                    actions={currentScenario.recommendedActions}
                    riskTier={currentEvent?.riskTier || 'low'}
                    onOpenHelplineGuide={() => setShowHelplineModal(true)}
                    onOpenUpiLockGuide={() => setShowUpiModal(true)}
                  />

                  {/* Recent Scans Archive */}
                  <RecentScans onSelectKnownScenario={handleSelectKnownScenarioById} />
                </div>
              )}

              {/* TAB 2: FULL REPLAY & TIMELINE VIEW */}
              {activeTab === 'timeline' && (
                <div className="space-y-3.5">
                  <LiveReplayControls
                    scenarios={SCENARIOS}
                    currentScenario={currentScenario}
                    onSelectScenario={handleSelectScenario}
                    isPlaying={isPlaying}
                    onTogglePlay={handleTogglePlay}
                    onStepNext={handleStepNext}
                    onStepPrev={handleStepPrev}
                    onReset={handleReset}
                    currentStepIndex={currentStepIndex}
                    totalSteps={totalSteps}
                    speed={speed}
                    onToggleSpeed={handleToggleSpeed}
                  />

                  <ThreatTimeline
                    events={currentScenario.events}
                    activeStepIndex={currentStepIndex}
                    onSelectStep={(idx) => {
                      soundEffects.softClick(soundEnabled);
                      setIsPlaying(false);
                      setCurrentStepIndex(idx);
                    }}
                  />
                </div>
              )}

              {/* TAB 3: WHY FLAGGED EXPLAINABILITY */}
              {activeTab === 'explain' && (
                <div className="space-y-3.5">
                  <div className="p-3 rounded-2xl bg-gradient-to-r from-cyan-600 to-teal-600 text-white shadow-xs">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-cyan-100">
                      Explainable AI (XAI)
                    </span>
                    <h3 className="text-sm font-bold mt-0.5">Transparent Citizen Reasoning</h3>
                    <p className="text-[11px] text-cyan-50 mt-1 leading-snug">
                      CyberShield AI demystifies security by showing non-technical citizens exactly why an event chain triggered suspicion.
                    </p>
                  </div>

                  <ExplainablePanel
                    currentEvent={currentEvent}
                    verdict={currentScenario.finalVerdict}
                    allEventsUpToCurrent={allEventsUpToCurrent}
                  />

                  <button
                    onClick={() => setShowGraphModal(true)}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
                  >
                    <Network className="w-4 h-4 text-cyan-400" />
                    <span>View Interactive Attack Graph</span>
                  </button>
                </div>
              )}

              {/* TAB 4: CITIZEN SOS & HELPLINE TOOLKIT */}
              {activeTab === 'toolkit' && (
                <div className="space-y-3.5">
                  <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200">
                    <div className="flex items-center gap-2 text-rose-900 font-bold text-sm mb-1">
                      <PhoneCall className="w-4 h-4 text-rose-600" />
                      <span>National Cyber Crime Emergency</span>
                    </div>
                    <p className="text-xs text-rose-800 mb-3 leading-relaxed">
                      If you sent money, approved a UPI request, or shared an OTP under coercion:
                    </p>
                    <button
                      onClick={() => setShowHelplineModal(true)}
                      className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-md shadow-rose-600/20 flex items-center justify-center gap-2 transition-colors"
                    >
                      <PhoneCall className="w-4 h-4" />
                      <span>Open 1930 Helpline Guide</span>
                    </button>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-900 text-white shadow-xs">
                    <div className="flex items-center gap-2 font-bold text-sm mb-1">
                      <Lock className="w-4 h-4 text-cyan-400" />
                      <span>Freeze UPI & NetBanking Immediately</span>
                    </div>
                    <p className="text-xs text-slate-300 mb-3 leading-relaxed">
                      Dial *99# on your SIM card or toggle netbanking freeze in your official bank app.
                    </p>
                    <button
                      onClick={() => setShowUpiModal(true)}
                      className="w-full py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs shadow-sm flex items-center justify-center gap-2 transition-colors"
                    >
                      <Lock className="w-4 h-4" />
                      <span>View UPI Emergency Lockdown Steps</span>
                    </button>
                  </div>

                  <RecentScans onSelectKnownScenario={handleSelectKnownScenarioById} />
                </div>
              )}
            </div>
          </PhoneContainer>
        </div>

        {/* Right Side: Desktop Command Center & Research Companion (Span 5 on desktop) */}
        <div className="hidden lg:flex lg:col-span-5 flex-col space-y-4 sticky top-20">
          {/* Research Insight Card */}
          <div className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-cyan-500 animate-ping" />
                <h3 className="font-bold text-sm text-slate-900">CyberShield AI Research Model</h3>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-50 text-cyan-800 border border-cyan-200">
                v2.4 Prototype
              </span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              CyberShield AI bridges the gap between enterprise security telemetry and the everyday Indian citizen. Rather than annoying users with false alarms for normal calls or banking app launches, it maintains a <strong>sliding temporal correlation window</strong> that identifies multi-vector extortion chains before financial damage occurs.
            </p>

            {/* Live Metrics Grid */}
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500 text-[11px] block">Correlated Threat Score</span>
                <span className="text-xl font-bold font-mono text-cyan-700 tabular-nums">
                  {currentEvent?.correlatedRisk || 18}%
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500 text-[11px] block">Pattern Confidence</span>
                <span className="text-xl font-bold font-mono text-emerald-600 tabular-nums">
                  {currentScenario.finalVerdict.confidenceScore}%
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500 text-[11px] block">Active Attack Vectors</span>
                <span className="font-semibold text-slate-800 block truncate">
                  {currentScenario.finalVerdict.primaryVectors.length} Linked Channels
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500 text-[11px] block">Elapsed Simulation Window</span>
                <span className="font-mono font-semibold text-slate-800">
                  {currentEvent?.timeOffset}
                </span>
              </div>
            </div>

            {/* Quick Trigger for Correlation Graph */}
            <button
              onClick={() => setShowGraphModal(true)}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-700 hover:to-teal-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <Network className="w-4 h-4" />
              <span>Inspect Multi-Vector Graph Topology</span>
            </button>
          </div>

          {/* Quick Scenario Switcher for Demo Evaluators */}
          <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-2.5">
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Switch Fraud Scenarios
            </h4>
            <div className="space-y-1.5">
              {SCENARIOS.map((sc) => (
                <button
                  key={sc.id}
                  onClick={() => handleSelectScenario(sc)}
                  className={`w-full p-2.5 rounded-xl text-left transition-all border text-xs flex items-center justify-between ${
                    currentScenario.id === sc.id
                      ? 'bg-cyan-50/80 border-cyan-300 font-bold text-cyan-950 shadow-xs'
                      : 'bg-slate-50 hover:bg-slate-100 border-slate-200/70 text-slate-700'
                  }`}
                >
                  <div className="min-w-0 pr-2">
                    <div className="truncate">{sc.title}</div>
                    <div className="text-[10px] text-slate-500 font-normal truncate mt-0.5">
                      {sc.victimPersona}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>

          {/* Download Source Code Card */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 to-cyan-950 text-white shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs flex items-center gap-1.5 text-cyan-300">
                <Download className="w-3.5 h-3.5" />
                <span>Export & Run Locally</span>
              </span>
              <span className="text-[10px] font-mono text-slate-400">Node 18+ · React 19</span>
            </div>
            <p className="text-[11px] text-slate-300 leading-snug">
              Download the entire codebase as a self-contained ZIP file to run or deploy on your machine.
            </p>
            <button
              onClick={() => setShowDownloadModal(true)}
              className="w-full py-2 px-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Project (.ZIP)</span>
            </button>
          </div>

          {/* Indian Citizen Advisory Badge */}
          <div className="p-3.5 rounded-2xl bg-gradient-to-b from-amber-50 to-orange-50/50 border border-amber-200/80 text-xs text-amber-900 space-y-1.5">
            <div className="font-bold flex items-center gap-1.5 text-amber-950">
              <ShieldAlert className="w-4 h-4 text-amber-600" />
              <span>Key Advisory for Citizens in India</span>
            </div>
            <p className="text-[11px] text-amber-800 leading-relaxed">
              1. No court or police officer in India can place you under "Digital Arrest".<br />
              2. Electricity departments never cut off power via private WhatsApp numbers.<br />
              3. Never install APK files sent via WhatsApp or Telegram.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-8 border-t border-slate-200/80 bg-white/70 backdrop-blur-xs py-4 px-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-700">CyberShield AI</span>
            <span>·</span>
            <span>Citizen Cyber Defense Assistant</span>
            <span>·</span>
            <span className="text-cyan-700 font-medium">Research Demo Prototype</span>
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <button
              onClick={() => setShowDownloadModal(true)}
              className="text-cyan-700 hover:text-cyan-800 font-semibold transition-colors flex items-center gap-1"
            >
              <Download className="w-3 h-3" />
              <span>Download Code</span>
            </button>
            <span>·</span>
            <button
              onClick={() => setShowPrivacyModal(true)}
              className="hover:text-slate-800 transition-colors"
            >
              Privacy & On-Device Security
            </button>
            <span>·</span>
            <button
              onClick={() => setShowHelplineModal(true)}
              className="text-rose-600 hover:text-rose-700 font-semibold transition-colors"
            >
              Helpline 1930
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <HelplineGuideModal
        isOpen={showHelplineModal}
        onClose={() => setShowHelplineModal(false)}
      />
      <UpiLockGuideModal
        isOpen={showUpiModal}
        onClose={() => setShowUpiModal(false)}
      />
      <CorrelationGraphModal
        isOpen={showGraphModal}
        onClose={() => setShowGraphModal(false)}
        events={currentScenario.events}
        activeStepIndex={currentStepIndex}
        verdict={currentScenario.finalVerdict}
      />
      <PrivacyModal
        isOpen={showPrivacyModal}
        onClose={() => setShowPrivacyModal(false)}
      />
      <DownloadModal
        isOpen={showDownloadModal}
        onClose={() => setShowDownloadModal(false)}
      />
    </div>
  );
}
