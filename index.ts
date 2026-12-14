export type EventType = 'call' | 'whatsapp' | 'apk' | 'bank_app' | 'otp' | 'sms' | 'qr_code';

export type RiskTier = 'safe' | 'low' | 'suspicious' | 'dangerous' | 'critical';

export interface ThreatEvent {
  id: string;
  stepNumber: number;
  timestamp: string;
  timeOffset: string;
  type: EventType;
  channel: string;
  title: string;
  summary: string;
  isolatedRisk: number; // 0 to 100 (risk if viewed completely alone)
  correlatedRisk: number; // 0 to 100 (risk when correlated with previous events)
  riskTier: RiskTier;
  payloadMock: {
    sender?: string;
    senderNumber?: string;
    message?: string;
    callDuration?: string;
    callerLocation?: string;
    fileName?: string;
    fileSize?: string;
    permissions?: string[];
    appName?: string;
    otpService?: string;
    otpWarning?: string;
  };
  whyFlaggedReasons: {
    factor: string;
    explanation: string;
    confidence: number;
    severity: 'mild' | 'moderate' | 'high' | 'severe';
  }[];
  signals: string[];
}

export interface ScenarioVerdict {
  patternId: string;
  patternName: string;
  confidenceScore: number;
  threatSummary: string;
  attackChainLength: number;
  totalTimeSpan: string;
  modisOperandi: string;
  primaryVectors: string[];
}

export interface RecommendedAction {
  id: string;
  priority: 'immediate' | 'high' | 'caution';
  actionName: string;
  instruction: string;
  iconType: 'phone_off' | 'trash' | 'lock' | 'shield_alert' | 'external_link';
  targetUrl?: string;
  hotkey?: string;
}

export interface FraudScenario {
  id: string;
  title: string;
  badgeLabel: string;
  shortDesc: string;
  victimPersona: string;
  targetAppOrEntity: string;
  events: ThreatEvent[];
  finalVerdict: ScenarioVerdict;
  recommendedActions: RecommendedAction[];
}
