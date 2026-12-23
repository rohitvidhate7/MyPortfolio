import { motion } from 'framer-motion'

export const NexusAIPreview = () => (
  <div className="hw-preview sw-preview-nexus" aria-label="NexusAI Project Management Architecture Diagram">
    <div className="hw-grid-bg" />
    <div className="hw-top-chip">
      <span className="hw-live-dot" />
      <span>AI WORKSPACE &amp; REAL-TIME SYNC</span>
    </div>

    <svg className="hw-svg" viewBox="0 0 640 320" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="nexusCoreGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c4ff00" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#c4ff00" stopOpacity="0.04" />
        </linearGradient>
        <linearGradient id="geminiGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.08" />
        </linearGradient>
      </defs>

      {/* Signal lines */}
      <path d="M168 118 H234" stroke="#38bdf8" strokeWidth="2" strokeDasharray="5 5" opacity="0.75" />
      <path d="M168 214 H234" stroke="#a78bfa" strokeWidth="2" strokeDasharray="5 5" opacity="0.75" />
      <path d="M398 118 H466" stroke="#c4ff00" strokeWidth="2" strokeDasharray="5 5" opacity="0.85" />
      <path d="M398 214 H466" stroke="#22c55e" strokeWidth="2" strokeDasharray="5 5" opacity="0.75" />
      <path d="M316 158 V178" stroke="#c4ff00" strokeWidth="2" opacity="0.65" />

      {/* Animated data pulses */}
      <motion.circle r="4" fill="#38bdf8" animate={{ cx: [168, 234] }} cy="118" transition={{ duration: 1.7, repeat: Infinity, ease: 'linear' }} />
      <motion.circle r="4" fill="#a78bfa" animate={{ cx: [168, 234] }} cy="214" transition={{ duration: 2.1, repeat: Infinity, ease: 'linear', delay: 0.35 }} />
      <motion.circle r="4" fill="#c4ff00" animate={{ cx: [398, 466] }} cy="118" transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }} />
      <motion.circle r="4" fill="#22c55e" animate={{ cx: [398, 466] }} cy="214" transition={{ duration: 2, repeat: Infinity, ease: 'linear', delay: 0.2 }} />

      {/* React Client / Kanban UI */}
      <g>
        <rect x="34" y="68" width="134" height="96" rx="12" fill="#111116" stroke="rgba(56,189,248,0.45)" strokeWidth="1.5" />
        <text x="101" y="90" textAnchor="middle" fill="#38bdf8" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">REACT CLIENT</text>
        <rect x="48" y="102" width="30" height="46" rx="4" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.08)" />
        <rect x="52" y="108" width="22" height="8" rx="2" fill="#38bdf8" opacity="0.8" />
        <rect x="52" y="120" width="22" height="8" rx="2" fill="#27272a" />
        <rect x="86" y="102" width="30" height="46" rx="4" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.08)" />
        <rect x="90" y="108" width="22" height="8" rx="2" fill="#c4ff00" opacity="0.85" />
        <rect x="90" y="120" width="22" height="12" rx="2" fill="#27272a" />
        <rect x="124" y="102" width="30" height="46" rx="4" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.08)" />
        <rect x="128" y="108" width="22" height="8" rx="2" fill="#22c55e" opacity="0.8" />
      </g>

      {/* Gemini AI Assistant */}
      <g>
        <rect x="34" y="182" width="134" height="68" rx="12" fill="url(#geminiGrad)" stroke="rgba(167,139,250,0.55)" strokeWidth="1.5" />
        <motion.circle
          cx="58"
          cy="216"
          r="6"
          fill="#c4ff00"
          animate={{ scale: [0.85, 1.25, 0.85], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ transformOrigin: '58px 216px' }}
        />
        <text x="108" y="210" textAnchor="middle" fill="#c4b5fd" fontFamily="Space Grotesk, sans-serif" fontSize="13.5" fontWeight="700">Gemini AI</text>
        <text x="108" y="228" textAnchor="middle" fill="#a1a1aa" fontFamily="JetBrains Mono, monospace" fontSize="8">SMART TASK ASSIST</text>
      </g>

      {/* Node.js + Express Core */}
      <g>
        <rect x="234" y="68" width="164" height="90" rx="14" fill="url(#nexusCoreGrad)" stroke="#c4ff00" strokeWidth="1.8" />
        <text x="316" y="104" textAnchor="middle" fill="#c4ff00" fontFamily="Space Grotesk, sans-serif" fontSize="17" fontWeight="800">NODE + EXPRESS</text>
        <text x="316" y="124" textAnchor="middle" fill="#e4e4e7" fontFamily="JetBrains Mono, monospace" fontSize="9">REST API GATEWAY</text>
        <text x="316" y="142" textAnchor="middle" fill="#a1a1aa" fontFamily="JetBrains Mono, monospace" fontSize="8.5">JWT AUTH • RBAC • CRUD</text>
      </g>

      {/* Socket.IO Realtime Layer */}
      <g>
        <rect x="234" y="178" width="164" height="72" rx="14" fill="#121218" stroke="rgba(196,255,0,0.45)" strokeWidth="1.5" />
        <text x="316" y="207" textAnchor="middle" fill="#ffffff" fontFamily="Space Grotesk, sans-serif" fontSize="15" fontWeight="700">Socket.IO</text>
        <text x="316" y="226" textAnchor="middle" fill="#c4ff00" fontFamily="JetBrains Mono, monospace" fontSize="8.8">WS • LIVE COLLABORATION</text>
        <text x="316" y="240" textAnchor="middle" fill="#71717a" fontFamily="JetBrains Mono, monospace" fontSize="8">PRESENCE &amp; UPDATES</text>
      </g>

      {/* Cloudinary Media */}
      <g>
        <rect x="466" y="68" width="140" height="96" rx="12" fill="#111116" stroke="rgba(196,255,0,0.4)" strokeWidth="1.5" />
        <text x="536" y="92" textAnchor="middle" fill="#c4ff00" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">CLOUDINARY</text>
        <rect x="490" y="106" width="92" height="20" rx="5" fill="rgba(196,255,0,0.1)" stroke="rgba(196,255,0,0.35)" />
        <text x="536" y="119" textAnchor="middle" fill="#e4e4e7" fontFamily="JetBrains Mono, monospace" fontSize="8">ASSET PIPELINE</text>
        <text x="536" y="144" textAnchor="middle" fill="#a1a1aa" fontFamily="JetBrains Mono, monospace" fontSize="8">DOCS • AVATARS</text>
      </g>

      {/* MongoDB Database */}
      <g>
        <rect x="466" y="182" width="140" height="68" rx="12" fill="#111116" stroke="rgba(34,197,94,0.48)" strokeWidth="1.5" />
        <text x="536" y="207" textAnchor="middle" fill="#4ade80" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">MONGODB ATLAS</text>
        <text x="536" y="226" textAnchor="middle" fill="#ffffff" fontFamily="Space Grotesk, sans-serif" fontSize="12" fontWeight="700">Workspaces DB</text>
        <text x="536" y="241" textAnchor="middle" fill="#86efac" fontFamily="JetBrains Mono, monospace" fontSize="8">TASKS • DEPENDENCIES</text>
      </g>

      <text x="320" y="290" textAnchor="middle" fill="#71717a" fontFamily="JetBrains Mono, monospace" fontSize="9.5" letterSpacing="1.4">
        WORKSPACES • SUBTASKS • GEMINI AI • REAL-TIME COLLABORATION
      </text>
    </svg>
  </div>
)

export const HospitalPreview = () => (
  <div className="hw-preview sw-preview-hms" aria-label="Hospital Management System Architecture Diagram">
    <div className="hw-grid-bg" />
    <div className="hw-top-chip">
      <span className="hw-live-dot" />
      <span>FULL-STACK HOSPITAL SYSTEM</span>
    </div>

    <svg className="hw-svg" viewBox="0 0 640 320" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="hmsCoreGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      {/* Signal lines */}
      <path d="M168 118 H238" stroke="#38bdf8" strokeWidth="2" strokeDasharray="5 5" opacity="0.8" />
      <path d="M168 216 H238" stroke="#c4ff00" strokeWidth="2" strokeDasharray="5 5" opacity="0.75" />
      <path d="M402 118 H466" stroke="#c4ff00" strokeWidth="2" strokeDasharray="5 5" opacity="0.85" />
      <path d="M402 216 H466" stroke="#4ade80" strokeWidth="2" strokeDasharray="5 5" opacity="0.8" />
      <path d="M320 158 V178" stroke="#38bdf8" strokeWidth="2" opacity="0.7" />

      {/* Animated pulses */}
      <motion.circle r="4" fill="#38bdf8" animate={{ cx: [168, 238] }} cy="118" transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }} />
      <motion.circle r="4" fill="#c4ff00" animate={{ cx: [168, 238] }} cy="216" transition={{ duration: 2.1, repeat: Infinity, ease: 'linear', delay: 0.3 }} />
      <motion.circle r="4" fill="#c4ff00" animate={{ cx: [402, 466] }} cy="118" transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }} />
      <motion.circle r="4" fill="#4ade80" animate={{ cx: [402, 466] }} cy="216" transition={{ duration: 2.2, repeat: Infinity, ease: 'linear', delay: 0.25 }} />

      {/* Patients Portal */}
      <g>
        <rect x="34" y="68" width="134" height="96" rx="12" fill="#111116" stroke="rgba(56,189,248,0.45)" strokeWidth="1.5" />
        {/* Medical Cross */}
        <rect x="96" y="84" width="10" height="28" rx="2" fill="#38bdf8" />
        <rect x="87" y="93" width="28" height="10" rx="2" fill="#38bdf8" />
        <text x="101" y="131" textAnchor="middle" fill="#ffffff" fontFamily="Space Grotesk, sans-serif" fontSize="13" fontWeight="700">Patients</text>
        <text x="101" y="148" textAnchor="middle" fill="#7dd3fc" fontFamily="JetBrains Mono, monospace" fontSize="8">RECORDS &amp; PORTAL</text>
      </g>

      {/* Doctors & Schedules */}
      <g>
        <rect x="34" y="182" width="134" height="68" rx="12" fill="#111116" stroke="rgba(196,255,0,0.4)" strokeWidth="1.5" />
        <text x="101" y="208" textAnchor="middle" fill="#c4ff00" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">DOCTORS</text>
        <text x="101" y="226" textAnchor="middle" fill="#ffffff" fontFamily="Space Grotesk, sans-serif" fontSize="12" fontWeight="700">Appointments</text>
        <text x="101" y="241" textAnchor="middle" fill="#a1a1aa" fontFamily="JetBrains Mono, monospace" fontSize="7.8">LIVE SCHEDULING</text>
      </g>

      {/* React Dashboard Core */}
      <g>
        <rect x="238" y="68" width="164" height="90" rx="14" fill="url(#hmsCoreGrad)" stroke="#38bdf8" strokeWidth="1.8" />
        <text x="320" y="102" textAnchor="middle" fill="#7dd3fc" fontFamily="Space Grotesk, sans-serif" fontSize="17" fontWeight="800">REACT PORTAL</text>
        <text x="320" y="122" textAnchor="middle" fill="#e4e4e7" fontFamily="JetBrains Mono, monospace" fontSize="9">ADMIN &amp; STAFF UI</text>
        <motion.path
          d="M272 139 H298 L306 128 L316 147 L324 134 L331 139 H368"
          stroke="#c4ff00"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          animate={{ opacity: [0.45, 1, 0.45] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />
      </g>

      {/* Node / Express REST API */}
      <g>
        <rect x="238" y="178" width="164" height="72" rx="14" fill="#121218" stroke="rgba(196,255,0,0.45)" strokeWidth="1.5" />
        <text x="320" y="207" textAnchor="middle" fill="#c4ff00" fontFamily="Space Grotesk, sans-serif" fontSize="15" fontWeight="700">Express API</text>
        <text x="320" y="226" textAnchor="middle" fill="#e4e4e7" fontFamily="JetBrains Mono, monospace" fontSize="8.8">NODE.JS • REST ENDPOINTS</text>
        <text x="320" y="240" textAnchor="middle" fill="#71717a" fontFamily="JetBrains Mono, monospace" fontSize="8">AUTH &amp; VALIDATION</text>
      </g>

      {/* Billing & Invoices */}
      <g>
        <rect x="466" y="68" width="140" height="96" rx="12" fill="#111116" stroke="rgba(196,255,0,0.4)" strokeWidth="1.5" />
        <text x="536" y="92" textAnchor="middle" fill="#c4ff00" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">BILLING MODULE</text>
        <rect x="484" y="106" width="104" height="10" rx="3" fill="rgba(255,255,255,0.08)" />
        <rect x="484" y="122" width="76" height="10" rx="3" fill="rgba(196,255,0,0.28)" />
        <rect x="484" y="138" width="90" height="10" rx="3" fill="rgba(56,189,248,0.25)" />
      </g>

      {/* MongoDB Database */}
      <g>
        <rect x="466" y="182" width="140" height="68" rx="12" fill="#111116" stroke="rgba(74,222,128,0.48)" strokeWidth="1.5" />
        <text x="536" y="207" textAnchor="middle" fill="#4ade80" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">MONGODB</text>
        <text x="536" y="226" textAnchor="middle" fill="#ffffff" fontFamily="Space Grotesk, sans-serif" fontSize="12" fontWeight="700">Hospital Data</text>
        <text x="536" y="241" textAnchor="middle" fill="#86efac" fontFamily="JetBrains Mono, monospace" fontSize="8">SECURED RECORDS</text>
      </g>

      <text x="320" y="290" textAnchor="middle" fill="#71717a" fontFamily="JetBrains Mono, monospace" fontSize="9.5" letterSpacing="1.4">
        PATIENT RECORDS • APPOINTMENTS • DOCTOR MANAGEMENT • BILLING
      </text>
    </svg>
  </div>
)

export const RestaurantPreview = () => (
  <div className="hw-preview sw-preview-rms" aria-label="Restaurant Management System Architecture Diagram">
    <div className="hw-grid-bg" />
    <div className="hw-top-chip">
      <span className="hw-live-dot" />
      <span>RESTAURANT OPS &amp; POS ENGINE</span>
    </div>

    <svg className="hw-svg" viewBox="0 0 640 320" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="rmsCoreGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#facc15" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#f97316" stopOpacity="0.06" />
        </linearGradient>
      </defs>

      {/* Signal lines */}
      <path d="M168 118 H238" stroke="#facc15" strokeWidth="2" strokeDasharray="5 5" opacity="0.8" />
      <path d="M168 216 H238" stroke="#38bdf8" strokeWidth="2" strokeDasharray="5 5" opacity="0.75" />
      <path d="M402 118 H466" stroke="#c4ff00" strokeWidth="2" strokeDasharray="5 5" opacity="0.85" />
      <path d="M402 216 H466" stroke="#4ade80" strokeWidth="2" strokeDasharray="5 5" opacity="0.8" />
      <path d="M320 158 V178" stroke="#facc15" strokeWidth="2" opacity="0.7" />

      {/* Animated pulses */}
      <motion.circle r="4" fill="#facc15" animate={{ cx: [168, 238] }} cy="118" transition={{ duration: 1.7, repeat: Infinity, ease: 'linear' }} />
      <motion.circle r="4" fill="#38bdf8" animate={{ cx: [168, 238] }} cy="216" transition={{ duration: 2.0, repeat: Infinity, ease: 'linear', delay: 0.3 }} />
      <motion.circle r="4" fill="#c4ff00" animate={{ cx: [402, 466] }} cy="118" transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }} />
      <motion.circle r="4" fill="#4ade80" animate={{ cx: [402, 466] }} cy="216" transition={{ duration: 2.1, repeat: Infinity, ease: 'linear', delay: 0.25 }} />

      {/* Menu & Catalog */}
      <g>
        <rect x="34" y="68" width="134" height="96" rx="12" fill="#111116" stroke="rgba(250,204,21,0.45)" strokeWidth="1.5" />
        <text x="101" y="92" textAnchor="middle" fill="#facc15" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">DIGITAL MENU</text>
        <rect x="52" y="106" width="98" height="11" rx="3" fill="rgba(250,204,21,0.22)" />
        <rect x="52" y="123" width="76" height="11" rx="3" fill="rgba(255,255,255,0.08)" />
        <rect x="52" y="140" width="88" height="11" rx="3" fill="rgba(196,255,0,0.22)" />
      </g>

      {/* Live Orders */}
      <g>
        <rect x="34" y="182" width="134" height="68" rx="12" fill="#111116" stroke="rgba(56,189,248,0.4)" strokeWidth="1.5" />
        <text x="101" y="208" textAnchor="middle" fill="#38bdf8" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">ORDER QUEUE</text>
        <text x="101" y="226" textAnchor="middle" fill="#ffffff" fontFamily="Space Grotesk, sans-serif" fontSize="12" fontWeight="700">Table &amp; POS</text>
        <text x="101" y="241" textAnchor="middle" fill="#7dd3fc" fontFamily="JetBrains Mono, monospace" fontSize="7.8">REAL-TIME TICKETS</text>
      </g>

      {/* React POS Console */}
      <g>
        <rect x="238" y="68" width="164" height="90" rx="14" fill="url(#rmsCoreGrad)" stroke="#facc15" strokeWidth="1.8" />
        <text x="320" y="103" textAnchor="middle" fill="#facc15" fontFamily="Space Grotesk, sans-serif" fontSize="17" fontWeight="800">REACT POS UI</text>
        <text x="320" y="123" textAnchor="middle" fill="#e4e4e7" fontFamily="JetBrains Mono, monospace" fontSize="9">ORDER &amp; MENU CONTROL</text>
        <text x="320" y="142" textAnchor="middle" fill="#a1a1aa" fontFamily="JetBrains Mono, monospace" fontSize="8.5">FAST BILLING FLOW</text>
      </g>

      {/* Express Backend */}
      <g>
        <rect x="238" y="178" width="164" height="72" rx="14" fill="#121218" stroke="rgba(196,255,0,0.45)" strokeWidth="1.5" />
        <text x="320" y="207" textAnchor="middle" fill="#c4ff00" fontFamily="Space Grotesk, sans-serif" fontSize="15" fontWeight="700">Express API</text>
        <text x="320" y="226" textAnchor="middle" fill="#e4e4e7" fontFamily="JetBrains Mono, monospace" fontSize="8.8">NODE.JS • REST SERVICES</text>
        <text x="320" y="240" textAnchor="middle" fill="#71717a" fontFamily="JetBrains Mono, monospace" fontSize="8">SYNC &amp; INVENTORY</text>
      </g>

      {/* Billing & Analytics */}
      <g>
        <rect x="466" y="68" width="140" height="96" rx="12" fill="#111116" stroke="rgba(196,255,0,0.4)" strokeWidth="1.5" />
        <text x="536" y="90" textAnchor="middle" fill="#c4ff00" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">BILLING STATS</text>
        <rect x="484" y="106" width="18" height="40" rx="3" fill="#27272a" />
        <motion.rect x="484" width="18" rx="3" fill="#facc15" animate={{ y: [128, 118, 128], height: [18, 28, 18] }} transition={{ duration: 2.2, repeat: Infinity }} />
        <rect x="512" y="106" width="18" height="40" rx="3" fill="#27272a" />
        <motion.rect x="512" width="18" rx="3" fill="#c4ff00" animate={{ y: [114, 124, 114], height: [32, 22, 32] }} transition={{ duration: 2, repeat: Infinity }} />
        <rect x="540" y="106" width="18" height="40" rx="3" fill="#27272a" />
        <motion.rect x="540" width="18" rx="3" fill="#38bdf8" animate={{ y: [122, 112, 122], height: [24, 34, 24] }} transition={{ duration: 2.4, repeat: Infinity }} />
        <rect x="568" y="106" width="18" height="40" rx="3" fill="#27272a" />
        <rect x="568" y="116" width="18" height="30" rx="3" fill="#4ade80" />
      </g>

      {/* MongoDB Inventory */}
      <g>
        <rect x="466" y="182" width="140" height="68" rx="12" fill="#111116" stroke="rgba(74,222,128,0.48)" strokeWidth="1.5" />
        <text x="536" y="207" textAnchor="middle" fill="#4ade80" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">MONGODB</text>
        <text x="536" y="226" textAnchor="middle" fill="#ffffff" fontFamily="Space Grotesk, sans-serif" fontSize="12" fontWeight="700">Inventory DB</text>
        <text x="536" y="241" textAnchor="middle" fill="#86efac" fontFamily="JetBrains Mono, monospace" fontSize="8">STOCK • ORDERS</text>
      </g>

      <text x="320" y="290" textAnchor="middle" fill="#71717a" fontFamily="JetBrains Mono, monospace" fontSize="9.5" letterSpacing="1.4">
        MENU MANAGEMENT • ORDER TRACKING • BILLING • INVENTORY
      </text>
    </svg>
  </div>
)
