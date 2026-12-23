import { motion } from 'framer-motion'

export const SmartWaterPreview = () => (
  <div className="hw-preview hw-preview-water" aria-label="IoT-Based Smart Water Management System Architecture Diagram">
    <div className="hw-grid-bg" />
    <div className="hw-top-chip">
      <span className="hw-live-dot" />
      <span>IOT TELEMETRY &amp; PUMP CONTROL</span>
    </div>

    <svg className="hw-svg" viewBox="0 0 640 320" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#0284c7" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id="limeGlow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c4ff00" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#c4ff00" stopOpacity="0.04" />
        </linearGradient>
      </defs>

      {/* Connecting signal paths */}
      <path d="M148 118 H238" stroke="#22d3ee" strokeWidth="2" strokeDasharray="5 5" opacity="0.7" />
      <path d="M148 216 H238" stroke="#22d3ee" strokeWidth="2" strokeDasharray="5 5" opacity="0.7" />
      <path d="M398 118 H466" stroke="#c4ff00" strokeWidth="2" strokeDasharray="5 5" opacity="0.85" />
      <path d="M398 216 H466" stroke="#facc15" strokeWidth="2" strokeDasharray="5 5" opacity="0.75" />
      <path d="M318 158 V178" stroke="#c4ff00" strokeWidth="2" opacity="0.65" />

      {/* Animated pulse dots */}
      <motion.circle r="4" fill="#22d3ee" animate={{ cx: [148, 238] }} cy="118" transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }} />
      <motion.circle r="4" fill="#22d3ee" animate={{ cx: [148, 238] }} cy="216" transition={{ duration: 2.2, repeat: Infinity, ease: 'linear', delay: 0.4 }} />
      <motion.circle r="4" fill="#c4ff00" animate={{ cx: [398, 466] }} cy="118" transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }} />
      <motion.circle r="4" fill="#facc15" animate={{ cx: [398, 466] }} cy="216" transition={{ duration: 2, repeat: Infinity, ease: 'linear', delay: 0.3 }} />

      {/* Water Tank + Level Sensor */}
      <g>
        <rect x="34" y="68" width="114" height="96" rx="12" fill="#111116" stroke="rgba(34,211,238,0.45)" strokeWidth="1.5" />
        <rect x="46" y="106" width="90" height="46" rx="6" fill="url(#waterGrad)" />
        <path d="M46 108 Q68 100 91 108 T136 108" stroke="#67e8f9" strokeWidth="1.5" fill="none" />
        <text x="91" y="88" textAnchor="middle" fill="#67e8f9" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">LEVEL SENSOR</text>
        <text x="91" y="135" textAnchor="middle" fill="#e0f2fe" fontFamily="JetBrains Mono, monospace" fontSize="15" fontWeight="700">74%</text>
      </g>

      {/* Flow Sensor */}
      <g>
        <rect x="34" y="182" width="114" height="68" rx="12" fill="#111116" stroke="rgba(34,211,238,0.35)" strokeWidth="1.5" />
        <text x="91" y="208" textAnchor="middle" fill="#67e8f9" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">FLOW SENSOR</text>
        <text x="91" y="232" textAnchor="middle" fill="#ffffff" fontFamily="JetBrains Mono, monospace" fontSize="13" fontWeight="700">12.4 L/min</text>
      </g>

      {/* STM32 Core MCU */}
      <g>
        <rect x="238" y="68" width="160" height="90" rx="14" fill="url(#limeGlow)" stroke="#c4ff00" strokeWidth="1.8" />
        {/* Pins */}
        {[260, 284, 308, 332, 356, 376].map((x) => (
          <rect key={x} x={x} y="60" width="6" height="8" rx="1.5" fill="#c4ff00" opacity="0.7" />
        ))}
        <text x="318" y="103" textAnchor="middle" fill="#c4ff00" fontFamily="Space Grotesk, sans-serif" fontSize="19" fontWeight="800">STM32</text>
        <text x="318" y="123" textAnchor="middle" fill="#e4e4e7" fontFamily="JetBrains Mono, monospace" fontSize="9.5">MCU CONTROLLER</text>
        <text x="318" y="142" textAnchor="middle" fill="#a1a1aa" fontFamily="JetBrains Mono, monospace" fontSize="9">ADC • GPIO • PWM</text>
      </g>

      {/* ESP8266 Wi-Fi Module */}
      <g>
        <rect x="238" y="178" width="160" height="72" rx="14" fill="#121218" stroke="rgba(196,255,0,0.45)" strokeWidth="1.5" />
        <text x="318" y="207" textAnchor="middle" fill="#ffffff" fontFamily="Space Grotesk, sans-serif" fontSize="15" fontWeight="700">ESP8266 Wi-Fi</text>
        <text x="318" y="226" textAnchor="middle" fill="#c4ff00" fontFamily="JetBrains Mono, monospace" fontSize="9">UART • MQTT / HTTP</text>
        <text x="318" y="240" textAnchor="middle" fill="#71717a" fontFamily="JetBrains Mono, monospace" fontSize="8.5">CLOUD SYNC ACTIVE</text>
      </g>

      {/* Web Dashboard */}
      <g>
        <rect x="466" y="68" width="140" height="96" rx="12" fill="#111116" stroke="rgba(196,255,0,0.4)" strokeWidth="1.5" />
        <text x="536" y="90" textAnchor="middle" fill="#c4ff00" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">WEB DASHBOARD</text>
        <rect x="482" y="104" width="16" height="40" rx="3" fill="#27272a" />
        <rect x="482" y="124" width="16" height="20" rx="3" fill="#22d3ee" />
        <rect x="506" y="104" width="16" height="40" rx="3" fill="#27272a" />
        <rect x="506" y="112" width="16" height="32" rx="3" fill="#c4ff00" />
        <rect x="530" y="104" width="16" height="40" rx="3" fill="#27272a" />
        <rect x="530" y="118" width="16" height="26" rx="3" fill="#22d3ee" />
        <rect x="554" y="104" width="36" height="16" rx="4" fill="rgba(196,255,0,0.12)" stroke="rgba(196,255,0,0.4)" />
        <text x="572" y="115" textAnchor="middle" fill="#c4ff00" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">ALERTS</text>
        <rect x="554" y="126" width="36" height="18" rx="4" fill="rgba(255,255,255,0.05)" />
        <text x="572" y="138" textAnchor="middle" fill="#a1a1aa" fontFamily="JetBrains Mono, monospace" fontSize="7.5">LOGS</text>
      </g>

      {/* Relay + Water Pump */}
      <g>
        <rect x="466" y="182" width="140" height="68" rx="12" fill="#111116" stroke="rgba(250,204,21,0.45)" strokeWidth="1.5" />
        <text x="536" y="207" textAnchor="middle" fill="#facc15" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">RELAY MODULE</text>
        <text x="536" y="226" textAnchor="middle" fill="#ffffff" fontFamily="Space Grotesk, sans-serif" fontSize="12.5" fontWeight="700">Motor Pump</text>
        <text x="536" y="241" textAnchor="middle" fill="#86efac" fontFamily="JetBrains Mono, monospace" fontSize="8">AUTO-SWITCH: ON</text>
      </g>

      {/* Bottom status bar */}
      <text x="320" y="290" textAnchor="middle" fill="#71717a" fontFamily="JetBrains Mono, monospace" fontSize="9.5" letterSpacing="1.4">
        AUTOMATED TANK MONITORING • FLOW TRACKING • MOTOR PROTECTION
      </text>
    </svg>
  </div>
)

export const IrAutomationPreview = () => (
  <div className="hw-preview hw-preview-ir" aria-label="Light and Fan Control Using IR Sensor Architecture Diagram">
    <div className="hw-grid-bg" />
    <div className="hw-top-chip">
      <span className="hw-live-dot" />
      <span>IR HOME AUTOMATION</span>
    </div>

    <svg className="hw-svg" viewBox="0 0 640 320" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="arduinoGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00979d" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#00979d" stopOpacity="0.06" />
        </linearGradient>
      </defs>

      {/* IR wave arcs */}
      <motion.path
        d="M118 148 Q134 164 118 180"
        stroke="#c4ff00"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        animate={{ opacity: [0.2, 1, 0.2] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
      <motion.path
        d="M128 140 Q150 164 128 188"
        stroke="#c4ff00"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        animate={{ opacity: [0.15, 0.9, 0.15] }}
        transition={{ duration: 1.5, repeat: Infinity, delay: 0.25 }}
      />

      {/* Signal lines */}
      <path d="M236 164 H270" stroke="#c4ff00" strokeWidth="2" strokeDasharray="4 4" opacity="0.8" />
      <path d="M402 164 H442" stroke="#facc15" strokeWidth="2" strokeDasharray="4 4" opacity="0.8" />
      <path d="M518 134 V114 H536" stroke="#c4ff00" strokeWidth="2" opacity="0.7" />
      <path d="M518 194 V214 H536" stroke="#38bdf8" strokeWidth="2" opacity="0.7" />

      <motion.circle r="3.5" fill="#c4ff00" animate={{ cx: [236, 270] }} cy="164" transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }} />
      <motion.circle r="3.5" fill="#facc15" animate={{ cx: [402, 442] }} cy="164" transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }} />

      {/* IR Remote */}
      <g>
        <rect x="34" y="102" width="76" height="124" rx="14" fill="#141419" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
        <circle cx="72" cy="122" r="7" fill="#ef4444" opacity="0.85" />
        {[145, 165, 185].map((y) => (
          <g key={y}>
            <rect x="49" y={y} width="12" height="10" rx="2.5" fill="#27272a" />
            <rect x="66" y={y} width="12" height="10" rx="2.5" fill="#27272a" />
            <rect x="83" y={y} width="12" height="10" rx="2.5" fill="#27272a" />
          </g>
        ))}
        <text x="72" y="213" textAnchor="middle" fill="#a1a1aa" fontFamily="JetBrains Mono, monospace" fontSize="8">IR REMOTE</text>
      </g>

      {/* IR Receiver Module */}
      <g>
        <rect x="150" y="122" width="86" height="84" rx="12" fill="#111116" stroke="rgba(196,255,0,0.45)" strokeWidth="1.5" />
        <circle cx="193" cy="154" r="14" fill="#1f1f27" stroke="#c4ff00" strokeWidth="1.5" />
        <circle cx="193" cy="154" r="6" fill="#c4ff00" opacity="0.85" />
        <text x="193" y="185" textAnchor="middle" fill="#c4ff00" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">IR SENSOR</text>
        <text x="193" y="198" textAnchor="middle" fill="#71717a" fontFamily="JetBrains Mono, monospace" fontSize="7.5">38 kHz RX</text>
      </g>

      {/* Arduino Board */}
      <g>
        <rect x="270" y="100" width="132" height="128" rx="14" fill="url(#arduinoGrad)" stroke="#2dd4bf" strokeWidth="1.8" />
        <text x="336" y="144" textAnchor="middle" fill="#5eead4" fontFamily="Space Grotesk, sans-serif" fontSize="18" fontWeight="800">ARDUINO</text>
        <text x="336" y="164" textAnchor="middle" fill="#ffffff" fontFamily="JetBrains Mono, monospace" fontSize="9.5">ATmega328P</text>
        <rect x="292" y="178" width="88" height="28" rx="6" fill="rgba(0,0,0,0.35)" stroke="rgba(45,212,191,0.35)" />
        <text x="336" y="196" textAnchor="middle" fill="#99f6e4" fontFamily="JetBrains Mono, monospace" fontSize="8.5">DECODE &amp; SWITCH</text>
      </g>

      {/* Relay Module */}
      <g>
        <rect x="442" y="122" width="76" height="84" rx="12" fill="#111116" stroke="rgba(250,204,21,0.45)" strokeWidth="1.5" />
        <rect x="456" y="138" width="48" height="22" rx="4" fill="#1e293b" stroke="#facc15" strokeWidth="1.2" />
        <text x="480" y="153" textAnchor="middle" fill="#facc15" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">CH 1 • 2</text>
        <text x="480" y="182" textAnchor="middle" fill="#ffffff" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">RELAY</text>
        <text x="480" y="196" textAnchor="middle" fill="#71717a" fontFamily="JetBrains Mono, monospace" fontSize="7.5">5V MODULE</text>
      </g>

      {/* Light Load */}
      <g>
        <rect x="536" y="80" width="72" height="68" rx="12" fill="rgba(196,255,0,0.08)" stroke="#c4ff00" strokeWidth="1.4" />
        <circle cx="572" cy="106" r="11" fill="#c4ff00" opacity="0.9" />
        <text x="572" y="134" textAnchor="middle" fill="#e4e4e7" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">LIGHT</text>
      </g>

      {/* Fan Load */}
      <g>
        <rect x="536" y="180" width="72" height="68" rx="12" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" strokeWidth="1.4" />
        <motion.g
          style={{ transformOrigin: '572px 206px' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        >
          <circle cx="572" cy="206" r="3" fill="#38bdf8" />
          <ellipse cx="572" cy="197" rx="3" ry="6" fill="#38bdf8" opacity="0.85" />
          <ellipse cx="580" cy="210" rx="6" ry="3" fill="#38bdf8" opacity="0.85" />
          <ellipse cx="564" cy="210" rx="6" ry="3" fill="#38bdf8" opacity="0.85" />
        </motion.g>
        <text x="572" y="234" textAnchor="middle" fill="#e4e4e7" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">FAN</text>
      </g>

      {/* Bottom status bar */}
      <text x="320" y="290" textAnchor="middle" fill="#71717a" fontFamily="JetBrains Mono, monospace" fontSize="9.5" letterSpacing="1.4">
        REMOTE SIGNAL DECODING • RELAY SWITCHING • HOME AUTOMATION
      </text>
    </svg>
  </div>
)
