import { FraudScenario } from '../types';

export const SCENARIOS: FraudScenario[] = [
  {
    id: 'fedex-customs-apk',
    title: 'FedEx Customs Parcel & Sideloaded APK Scam',
    badgeLabel: 'Most Frequent in India',
    shortDesc: 'Unknown call claiming seized courier parcel leading to forged WhatsApp warrant, APK download, and UPI theft attempt.',
    victimPersona: 'Rahul Sharma (42, Salaried Professional, Pune)',
    targetAppOrEntity: 'FedEx India / SBI YONO / WhatsApp',
    events: [
      {
        id: 'ev-1',
        stepNumber: 1,
        timestamp: '14:02:18',
        timeOffset: '+00:00',
        type: 'call',
        channel: 'Voice Call (+91 98210-44912)',
        title: 'Incoming Call from Unverified VOIP Gateway',
        summary: 'Caller claimed to be FedEx Mumbai Hub, asserting a parcel with illegal contraband in victim\'s Aadhaar name was seized.',
        isolatedRisk: 18,
        correlatedRisk: 18,
        riskTier: 'low',
        payloadMock: {
          sender: '+91 98210-44912 (Unsaved)',
          callerLocation: 'VoIP Virtual Routing (Mumbai/Virtual)',
          callDuration: '1m 45s (Call abruptly transferred to WhatsApp)',
          message: '"Sir, FedEx Mumbai Security here. An international courier under your Aadhaar card contains prohibited items. Stay on the line or you will face immediate arrest."'
        },
        whyFlaggedReasons: [
          {
            factor: 'Unverified Number Pattern',
            explanation: 'Number prefix matches known bulk VoIP virtual routing commonly abused in call-spoofing.',
            confidence: 82,
            severity: 'mild'
          },
          {
            factor: 'Short Coercive Call',
            explanation: 'Sudden high-pressure claim followed by request to switch communication to WhatsApp.',
            confidence: 76,
            severity: 'mild'
          }
        ],
        signals: [
          'Unsaved caller (+91 98210-XXXXX)',
          'Telecom Carrier: Virtual PBX / VoIP gateway',
          'Urgency intent keyword: "immediate arrest / parcel seizure"',
          'Isolated Threat Level: Normal caution'
        ]
      },
      {
        id: 'ev-2',
        stepNumber: 2,
        timestamp: '14:03:05',
        timeOffset: '+00:47',
        type: 'whatsapp',
        channel: 'WhatsApp Messenger',
        title: 'WhatsApp Follow-up from Same Unknown Identity',
        summary: 'Received WhatsApp message from the identical mobile number displaying fake Mumbai Police / Customs crest.',
        isolatedRisk: 32,
        correlatedRisk: 48,
        riskTier: 'suspicious',
        payloadMock: {
          sender: '+91 98210-44912 ("Customs Investigation Dept")',
          message: 'URGENT NOTICE: Case Ref #MH-88219/CBI. Attached is your official seizure notice. You must complete immediate identity verification before 14:30 or local police will be dispatched to your residence.'
        },
        whyFlaggedReasons: [
          {
            factor: 'Cross-Channel Identity Reuse',
            explanation: 'The same unknown number from the voice call contacted the user via WhatsApp within 47 seconds.',
            confidence: 94,
            severity: 'moderate'
          },
          {
            factor: 'Legal Intimidation Tactics',
            explanation: 'Contains high-frequency extortion keywords ("official seizure", "police dispatched", "immediate verification").',
            confidence: 91,
            severity: 'high'
          }
        ],
        signals: [
          'Cross-channel transition: Voice Call → WhatsApp in 47 seconds',
          'Same unverified number reused (+91 98210-44912)',
          'Urgent deadline imposed: "< 25 minutes left"',
          'Forged institutional letterhead badge detected'
        ]
      },
      {
        id: 'ev-3',
        stepNumber: 3,
        timestamp: '14:04:12',
        timeOffset: '+01:54',
        type: 'apk',
        channel: 'File System (WhatsApp Download)',
        title: 'Suspicious Untrusted APK File Received & Downloaded',
        summary: 'File "FedEx_Customs_Clearance_KYC.apk" was received and downloaded from outside the official Google Play Store.',
        isolatedRisk: 42,
        correlatedRisk: 74,
        riskTier: 'dangerous',
        payloadMock: {
          fileName: 'FedEx_Customs_Clearance_KYC.apk',
          fileSize: '4.8 MB (Unsigned APK package)',
          permissions: [
            'RECEIVE_SMS (Read incoming text messages)',
            'BIND_ACCESSIBILITY_SERVICE (Screen monitoring)',
            'READ_PHONE_STATE',
            'SYSTEM_ALERT_WINDOW (Draw over bank apps)'
          ]
        },
        whyFlaggedReasons: [
          {
            factor: 'Sideloaded APK from Untrusted Source',
            explanation: 'Package received via instant messaging instead of Google Play Protect verified repository.',
            confidence: 98,
            severity: 'high'
          },
          {
            factor: 'Dangerous Android Permissions',
            explanation: 'App requests background SMS reading and Accessibility Services, classic signs of an Android banking trojan.',
            confidence: 96,
            severity: 'severe'
          }
        ],
        signals: [
          'Untrusted third-party APK installation source',
          'Dangerous SMS intercept permission requested',
          'Accessibility overlay permission requested',
          'Temporal anomaly: Sideloaded 67s after WhatsApp threat'
        ]
      },
      {
        id: 'ev-4',
        stepNumber: 4,
        timestamp: '14:05:02',
        timeOffset: '+02:44',
        type: 'bank_app',
        channel: 'App Manager / Foreground Activity',
        title: 'Banking App "SBI YONO" Launched in High-Risk Context',
        summary: 'Victim opened their mobile banking application directly following instructions from the fraudulent caller.',
        isolatedRisk: 10,
        correlatedRisk: 88,
        riskTier: 'dangerous',
        payloadMock: {
          appName: 'SBI YONO (State Bank of India)',
          sender: 'Foreground Process: com.sbi.lotus'
        },
        whyFlaggedReasons: [
          {
            factor: 'High-Risk Temporal Proximity',
            explanation: 'Opening your own bank app is normally 100% safe, but doing so within 50s of downloading an unverified APK matches an active theft vector.',
            confidence: 93,
            severity: 'high'
          },
          {
            factor: 'Active External Coercion Context',
            explanation: 'Bank application opened while a suspicious incoming contact session remains active.',
            confidence: 95,
            severity: 'severe'
          }
        ],
        signals: [
          'Legitimate banking app opened in compromised window',
          'Active overlay permission granted to untrusted background APK',
          'Victim complying with caller direction to verify bank balances'
        ]
      },
      {
        id: 'ev-5',
        stepNumber: 5,
        timestamp: '14:05:48',
        timeOffset: '+03:30',
        type: 'otp',
        channel: 'System SMS Broadcast Interception',
        title: 'Sensitive Financial OTP Detected During Active Sideload Session',
        summary: 'SMS containing high-value transaction authorization OTP arrived while suspicious APK had background read listeners.',
        isolatedRisk: 25,
        correlatedRisk: 99,
        riskTier: 'critical',
        payloadMock: {
          otpService: 'SBI-INB (State Bank of India)',
          message: '683921 is your OTP for beneficiary addition / fund transfer of Rs 98,500 to A/C XX4910. Do NOT share this OTP with anyone, including bank officials.',
          otpWarning: 'High Risk: Active background app is listening to SMS broadcasts!'
        },
        whyFlaggedReasons: [
          {
            factor: 'Multi-Vector Attack Correlation',
            explanation: 'Unknown Call + Urgent WhatsApp + Unsigned APK + Bank Launch + Inbound OTP = 99.4% correlation with known Indian financial siphon malware.',
            confidence: 99,
            severity: 'severe'
          },
          {
            factor: 'Imminent Fund Drain Threat',
            explanation: 'Transfer OTP arrived for Rs 98,500. Sideloaded APK has permissions to read and forward this OTP automatically without your intervention.',
            confidence: 99,
            severity: 'severe'
          }
        ],
        signals: [
          'High-value transfer OTP generated (Rs 98,500)',
          'Malicious APK active in memory with SMS read capability',
          'Attack chain complete: 5 distinct signals correlated in 3m 30s',
          'CRITICAL ACTION REQUIRED: Disconnect immediately'
        ]
      }
    ],
    finalVerdict: {
      patternId: 'CS-IND-2026-V8',
      patternName: 'Multi-Vector Financial Impersonation & Trojan Chain',
      confidenceScore: 99.4,
      threatSummary: 'The attacker combined phone coercion, WhatsApp document forgery, a malicious APK screen-stealer, and timing-coordinated banking launch to siphon funds via OTP theft.',
      attackChainLength: 5,
      totalTimeSpan: '3 minutes 30 seconds',
      modisOperandi: 'Digital parcel arrest trap with sideloaded Android remote access trojan (RAT).',
      primaryVectors: ['VoIP Spoofing', 'Social Engineering', 'Malicious APK Sideload', 'SMS/OTP Interception']
    },
    recommendedActions: [
      {
        id: 'act-1',
        priority: 'immediate',
        actionName: 'Do Not Share OTP / Delete APK File',
        instruction: 'Never tell the caller the 6-digit code. Immediately uninstall the downloaded file from your Files/Downloads folder.',
        iconType: 'trash'
      },
      {
        id: 'act-2',
        priority: 'immediate',
        actionName: 'Disconnect Call & Block Number',
        instruction: 'Hang up the call immediately. No genuine police or FedEx official will demand money or install an APK file.',
        iconType: 'phone_off'
      },
      {
        id: 'act-3',
        priority: 'high',
        actionName: 'Call National Cyber Helpline 1930',
        instruction: 'Dial 1930 immediately to register a Golden Hour freeze on suspected fraud transactions with citizen cyber police.',
        iconType: 'shield_alert',
        hotkey: '1930'
      },
      {
        id: 'act-4',
        priority: 'high',
        actionName: 'Lock UPI & NetBanking Temporarily',
        instruction: 'Open your official bank app settings or dial your bank\'s customer care to freeze online transactions temporarily.',
        iconType: 'lock'
      },
      {
        id: 'act-5',
        priority: 'caution',
        actionName: 'Report Incident at cybercrime.gov.in',
        instruction: 'Submit caller phone number and screenshots to Ministry of Home Affairs National Cyber Crime Reporting Portal.',
        iconType: 'external_link',
        targetUrl: 'https://cybercrime.gov.in'
      }
    ]
  },
  {
    id: 'electricity-bill-sms',
    title: 'Urgent Electricity Disconnection & QuickSupport APK',
    badgeLabel: 'Widespread SMS Scam',
    shortDesc: 'Threat of power disconnection at 9:30 PM with bogus officer contact, leading to remote-control app install and UPI siphon.',
    victimPersona: 'Sunita Mehra (58, Homemaker, Bengaluru)',
    targetAppOrEntity: 'BESCOM / Mahavitaran / Google Pay',
    events: [
      {
        id: 'ev-e1',
        stepNumber: 1,
        timestamp: '19:40:10',
        timeOffset: '+00:00',
        type: 'sms',
        channel: 'SMS (Header: VM-POWER9)',
        title: 'High-Urgency Electricity Disconnection SMS',
        summary: 'SMS claiming power will be disconnected at 9:30 PM tonight due to previous month bill non-update.',
        isolatedRisk: 22,
        correlatedRisk: 22,
        riskTier: 'low',
        payloadMock: {
          sender: 'VM-POWER9 (+91 74819-20119)',
          message: 'Dear Consumer, Your electricity power will be disconnected tonight at 9:30 PM from the electric office because your previous month bill was not updated. Please immediately contact our officer at 7481920119. - Electricity Dept'
        },
        whyFlaggedReasons: [
          {
            factor: 'Unregistered SMS Sender',
            explanation: 'Government discoms never send disconnection notices via personal 10-digit mobile numbers.',
            confidence: 96,
            severity: 'moderate'
          },
          {
            factor: 'Manufactured Panic Deadline',
            explanation: 'Claims imminent disconnection in < 2 hours to prevent victim from consulting family or official utility portal.',
            confidence: 90,
            severity: 'moderate'
          }
        ],
        signals: [
          'Impersonation of state electricity board',
          'Urgent evening disconnection scare (9:30 PM)',
          'Asks victim to dial private 10-digit mobile number'
        ]
      },
      {
        id: 'ev-e2',
        stepNumber: 2,
        timestamp: '19:42:15',
        timeOffset: '+02:05',
        type: 'call',
        channel: 'Voice Call (Victim dialed scammer)',
        title: 'Victim Connected with Bogus Electricity Executive',
        summary: 'Caller claimed payment was held up due to software server change and instructed victim to install "Discom Support" tool.',
        isolatedRisk: 25,
        correlatedRisk: 42,
        riskTier: 'suspicious',
        payloadMock: {
          sender: '+91 74819-20119',
          callDuration: '2m 10s',
          message: '"Madam, don\'t worry. Pay only Rs 10 update fee on our portal to clear the notice. I am sending you the official Discom QuickApp link."'
        },
        whyFlaggedReasons: [
          {
            factor: 'Micro-Payment Trap (Rs 10)',
            explanation: 'Scammers frequently request trivial amounts (Rs 1 or Rs 10) to entice users to enter confidential UPI PINs.',
            confidence: 95,
            severity: 'high'
          }
        ],
        signals: [
          'Call linked directly to prior fraud SMS',
          'Request to install custom utility support app',
          'Nominal payment lure (Rs 10 test charge)'
        ]
      },
      {
        id: 'ev-e3',
        stepNumber: 3,
        timestamp: '19:43:40',
        timeOffset: '+03:30',
        type: 'apk',
        channel: 'WhatsApp / Web Download',
        title: 'Remote Support APK "Bijli_Mitra_Help.apk" Pushed',
        summary: 'Victim guided to download repackaged screen-sharing tool disguised as government electricity utility.',
        isolatedRisk: 45,
        correlatedRisk: 78,
        riskTier: 'dangerous',
        payloadMock: {
          fileName: 'Bijli_Mitra_Help.apk (RustDesk/AnyDesk repack)',
          fileSize: '7.2 MB',
          permissions: ['RECORD_AUDIO', 'CAPTURE_VIDEO_OUTPUT', 'QUERY_ALL_PACKAGES']
        },
        whyFlaggedReasons: [
          {
            factor: 'Screen-Mirroring Utility Disguise',
            explanation: 'APK contains open-source screen sharing code configured to stream phone screen live to attacker.',
            confidence: 97,
            severity: 'severe'
          }
        ],
        signals: [
          'Repackaged remote control utility',
          'Requests live screen capture permissions',
          'Zero cryptographic match with official BESCOM/Discom app'
        ]
      },
      {
        id: 'ev-e4',
        stepNumber: 4,
        timestamp: '19:44:50',
        timeOffset: '+04:40',
        type: 'bank_app',
        channel: 'UPI Payment App (Google Pay)',
        title: 'Google Pay Opened with Active Remote Screen Broadcast',
        summary: 'Victim opened Google Pay while screen sharing tool was streaming frame buffer in background.',
        isolatedRisk: 15,
        correlatedRisk: 96,
        riskTier: 'critical',
        payloadMock: {
          appName: 'Google Pay (UPI)',
          message: 'Active background screen capture session detected during UPI PIN authorization prompt!'
        },
        whyFlaggedReasons: [
          {
            factor: 'Screen-Broadcast + UPI Exposure',
            explanation: 'Attacker can view account balance, UPI ID, and payment sequences in real time.',
            confidence: 99,
            severity: 'severe'
          }
        ],
        signals: [
          'UPI PIN keypad rendered during active screen mirror',
          'Attacker ready to intercept transaction authorization'
        ]
      }
    ],
    finalVerdict: {
      patternId: 'CS-IND-2026-E4',
      patternName: 'Utility Disconnection & Remote Screen Stealer',
      confidenceScore: 98.7,
      threatSummary: 'The attacker exploited fears of utility service cutoff to trick victim into installing a remote screen-mirroring tool, then guided them to complete a Rs 10 UPI payment to capture PIN and bank details.',
      attackChainLength: 4,
      totalTimeSpan: '4 minutes 40 seconds',
      modisOperandi: 'Electricity disconnection threat with social engineering and AnyDesk-style APK takeover.',
      primaryVectors: ['SMS Phishing (Smishing)', 'Impersonation of Discom', 'Remote Screen Sharing Trojan', 'UPI PIN Capture']
    },
    recommendedActions: [
      {
        id: 'act-e1',
        priority: 'immediate',
        actionName: 'Turn Off WiFi & Mobile Data',
        instruction: 'Instantly toggle Airplane Mode to cut the scammer\'s remote screen stream and prevent data exfiltration.',
        iconType: 'shield_alert'
      },
      {
        id: 'act-e2',
        priority: 'immediate',
        actionName: 'Delete "Bijli_Mitra_Help.apk"',
        instruction: 'Go to Settings → Apps, locate the newly installed utility, and tap Force Stop then Uninstall.',
        iconType: 'trash'
      },
      {
        id: 'act-e3',
        priority: 'high',
        actionName: 'Call 1930 Cyber Helpline',
        instruction: 'Inform law enforcement about the fraudulent phone number and utility impersonation message.',
        iconType: 'phone_off',
        hotkey: '1930'
      },
      {
        id: 'act-e4',
        priority: 'caution',
        actionName: 'Verify via Official Electricity App',
        instruction: 'Check genuine bill status directly on your official electricity board website or electricity consumer helpline.',
        iconType: 'external_link'
      }
    ]
  },
  {
    id: 'digital-arrest-court',
    title: 'Digital Arrest & Supreme Court Warrant Extortion',
    badgeLabel: 'High-Value Psychological Coercion',
    shortDesc: 'Threatening video call from fake CBI/Supreme Court officers forcing victim into hours of "digital isolation" to transfer funds.',
    victimPersona: 'Dr. Arvind Kulkarni (64, Retired Professor, Delhi)',
    targetAppOrEntity: 'CBI / Supreme Court Impersonation / HDFC Netbanking',
    events: [
      {
        id: 'ev-d1',
        stepNumber: 1,
        timestamp: '11:15:00',
        timeOffset: '+00:00',
        type: 'whatsapp',
        channel: 'WhatsApp Video Call',
        title: 'Video Call from Fake "CBI Cyber Cell Officer"',
        summary: 'Attacker in police uniform seated in front of forged emblem warned victim of a money laundering FIR.',
        isolatedRisk: 30,
        correlatedRisk: 30,
        riskTier: 'suspicious',
        payloadMock: {
          sender: '+91 91024-88391 ("Senior Inspector Cyber Mumbai")',
          callDuration: '4m 12s',
          message: '"You are placed under immediate digital arrest under Section 120B/420 IPC. You are forbidden from leaving camera view or informing anyone."'
        },
        whyFlaggedReasons: [
          {
            factor: 'Concept of "Digital Arrest" is Non-Existent in Indian Law',
            explanation: 'The Supreme Court and MHA have clarified repeatedly: No police or court conducts arrests or trials over WhatsApp or Skype.',
            confidence: 100,
            severity: 'severe'
          }
        ],
        signals: [
          'Fake police uniform in video feed',
          'Coercive isolation order ("Digital Arrest")',
          'Prohibition on speaking to family members'
        ]
      },
      {
        id: 'ev-d2',
        stepNumber: 2,
        timestamp: '11:18:20',
        timeOffset: '+03:20',
        type: 'whatsapp',
        channel: 'WhatsApp PDF Document',
        title: 'Forged Supreme Court Seal & Non-Bailable Warrant',
        summary: 'Received PDF document with fake Chief Justice signature and bogus Reserve Bank of India verification order.',
        isolatedRisk: 38,
        correlatedRisk: 64,
        riskTier: 'dangerous',
        payloadMock: {
          fileName: 'SupremeCourt_ArrestWarrant_SCN_0921.pdf',
          fileSize: '1.4 MB',
          message: '"Subject: Supreme Court Order for Asset Verification in Canara Bank Scam Case #8819."'
        },
        whyFlaggedReasons: [
          {
            factor: 'Forged Judicial Warrants via Instant Messaging',
            explanation: 'Indian courts never serve arrest warrants or seizure notices via WhatsApp chat.',
            confidence: 99,
            severity: 'high'
          }
        ],
        signals: [
          'Bogus Supreme Court / RBI emblem watermark',
          'Fabricated judge signature',
          'Demands financial secrecy'
        ]
      },
      {
        id: 'ev-d3',
        stepNumber: 3,
        timestamp: '11:21:40',
        timeOffset: '+06:40',
        type: 'bank_app',
        channel: 'HDFC Mobile Banking',
        title: 'Instruction to Open Bank App for "RBI Escrow Transfer"',
        summary: 'Scammer instructed victim to log into bank and transfer life savings to a "Secret Government Escrow Account" for verification.',
        isolatedRisk: 20,
        correlatedRisk: 98,
        riskTier: 'critical',
        payloadMock: {
          appName: 'HDFC MobileBanking',
          message: 'Demanding immediate RTGS/IMPS transfer of Rs 4,50,000 to unverified third-party current account.'
        },
        whyFlaggedReasons: [
          {
            factor: 'Classic Digital Arrest Financial Extortion',
            explanation: 'RBI never operates personal escrow accounts for criminal investigations. Any demand to transfer money to prove innocence is 100% fraud.',
            confidence: 100,
            severity: 'severe'
          }
        ],
        signals: [
          'Demand for fund transfer under threat of imprisonment',
          'Unverified individual mule account provided as "RBI Escrow"',
          'Extreme psychological coercion detected'
        ]
      }
    ],
    finalVerdict: {
      patternId: 'CS-IND-2026-DA1',
      patternName: 'Digital Arrest Psychological Coercion Scheme',
      confidenceScore: 99.8,
      threatSummary: 'The attacker used a fake police uniform, forged judicial seals, and threats of immediate imprisonment to induce panic, forcing the victim to transfer funds to an alleged government escrow account.',
      attackChainLength: 3,
      totalTimeSpan: '6 minutes 40 seconds',
      modisOperandi: 'Digital arrest coercion exploiting fear of law enforcement to execute large bank wire transfers.',
      primaryVectors: ['Video Impersonation', 'Forged Warrants', 'Psychological Isolation', 'RTGS/IMPS Wire Fraud']
    },
    recommendedActions: [
      {
        id: 'act-d1',
        priority: 'immediate',
        actionName: 'End Video Call Immediately',
        instruction: 'Cut the call without fear. Indian police and courts NEVER issue digital arrests or arrest people via webcam.',
        iconType: 'phone_off'
      },
      {
        id: 'act-d2',
        priority: 'immediate',
        actionName: 'Do Not Transfer Any Money',
        instruction: 'Never transfer funds to any "police verification" or "RBI clearance" account. There is no such system.',
        iconType: 'shield_alert'
      },
      {
        id: 'act-d3',
        priority: 'high',
        actionName: 'Dial 1930 / Contact Nearest Police Station',
        instruction: 'Inform the cyber crime division immediately. They will confirm the warrant is completely fabricated.',
        iconType: 'phone_off',
        hotkey: '1930'
      },
      {
        id: 'act-d4',
        priority: 'caution',
        actionName: 'Inform Family or Trusted Friend',
        instruction: 'Scammers thrive on isolating you. Talk to family immediately to break the psychological panic loop.',
        iconType: 'external_link'
      }
    ]
  }
];
