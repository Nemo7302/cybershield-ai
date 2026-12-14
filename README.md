# CyberShield AI - Citizen Cyber Defense Assistant

A lightweight, mobile-first cybersecurity assistant prototype tailored for citizens in India. It simulates real-time fraud replay, behavior-aware trust scoring, multi-vector threat correlation, and plain-language explainability (XAI) to defend against scam calls, forged WhatsApp warrants, sideloaded malicious APKs, banking app launches, and OTP interceptions.

---

## 🚀 Quick Start (Run Locally)

### Prerequisites
- [Node.js](https://nodejs.org/) (version 18 or higher)
- npm or pnpm or yarn

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Development Server
```bash
npm run dev
```

Open your browser at `http://localhost:3000` (or the port shown in your terminal) to view CyberShield AI.

### 3. Build for Production
```bash
npm run build
npm run preview
```

---

## 🛡️ Core Features

1. **Multi-Vector Threat Correlation:**
   - Correlates isolated, low-risk signals (e.g., an unverified incoming call + WhatsApp message + untrusted APK + banking launch + OTP) into an active fraud incident alert.
   - Shows both **Single Event Risk** and **Correlated Risk** with the behavioral multiplier.

2. **Simulated Real-Time Replay Engine:**
   - **FedEx Customs & Sideloaded APK Scam:** Phone call → WhatsApp document → Sideloaded `.apk` → SBI YONO opened → OTP capture alert.
   - **Electricity Bill Cutoff Scare:** Urgency SMS warning power cut at 9:30 PM → bogus officer contact → screen-sharing APK → UPI PIN danger.
   - **Digital Arrest Extortion:** Fake police video call → forged Supreme Court warrant → coerced RTGS deposit attempt.
   - Interactive playback controls: Auto-Play, Step Forward/Back, Reset, and Speed toggle (0.75x, 1x, 2x).

3. **Plain-Language Explainable AI (XAI):**
   - Toggle between **Citizen Plain Speak** (simple, consumer-friendly explanation of why the action combination is hazardous) and **AI Correlation Math** (feature weights, graph weights, and temporal decay parameters).

4. **India Citizen Emergency Toolkit:**
   - **National Cyber Helpline 1930 Guide:** Explains the "Golden Hour" protocol for freezing money in recipient mule accounts before withdrawal.
   - **UPI & NetBanking Lockdown Guide:** Detailed steps for `*99#` USSD deactivation and bank emergency helpline contacts.
   - Interactive Multi-Vector Graph Topology modal.

---

## 🔒 Privacy & Simulation Architecture

- This is an educational and research simulation prototype. It does not access live phone calls, SMS, WhatsApp, or bank credentials.
- Demonstrates on-device, privacy-preserving behavioral heuristics compliant with India's Digital Personal Data Protection (DPDP) Act principles.
