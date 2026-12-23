import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { 
  FaGraduationCap, 
  FaBriefcase, 
  FaAward, 
  FaArrowRight,
  FaReact,
  FaNodeJs,
  FaDocker,
  FaGitAlt,
  FaPython,
  FaMicrochip,
  FaWifi,
  FaBolt,
  FaCode,
  FaLaptopCode,
  FaProjectDiagram,
  FaUsers
} from 'react-icons/fa'
import { 
  SiNextdotjs, 
  SiTypescript, 
  SiJavascript, 
  SiMongodb, 
  SiTailwindcss, 
  SiExpress, 
  SiRedux, 
  SiFirebase, 
  SiMysql,
  SiFramer,
  SiArduino,
  SiEspressif,
  SiStmicroelectronics,
  SiCplusplus
} from 'react-icons/si'
import rohit2 from '../../Assets/aboutrohit-img.png'
import './About.css'

const hardwareBadges = [
  { name: 'STM32', role: '32-bit MCU', accent: '#38bdf8', icon: <SiStmicroelectronics color="#38bdf8" /> },
  { name: 'ESP8266', role: 'Wi-Fi SoC', accent: '#c4ff00', icon: <SiEspressif color="#c4ff00" /> },
  { name: 'Arduino', role: 'Embedded', accent: '#2dd4bf', icon: <SiArduino color="#2dd4bf" /> },
  { name: 'Sensors & Relays', role: 'Hardware', accent: '#facc15', icon: <FaBolt color="#facc15" /> },
  { name: 'PCB Fundamentals', role: 'Circuitry', accent: '#c4ff00', icon: <FaMicrochip color="#c4ff00" /> },
  { name: 'IoT Applications', role: 'Telemetry', accent: '#22d3ee', icon: <FaWifi color="#22d3ee" /> },
  { name: 'C++', role: 'Firmware', accent: '#60a5fa', icon: <SiCplusplus color="#60a5fa" /> },
  { name: 'Python', role: 'Scripting', accent: '#38bdf8', icon: <FaPython color="#38bdf8" /> },
]

const softwareBadges = [
  { name: 'React.js', role: 'Frontend', accent: '#61dafb', icon: <FaReact color="#61dafb" /> },
  { name: 'Next.js', role: 'Framework', accent: '#e4e4e7', icon: <SiNextdotjs color="#ffffff" /> },
  { name: 'TypeScript', role: 'Language', accent: '#3178c6', icon: <SiTypescript color="#60a5fa" /> },
  { name: 'JavaScript', role: 'Language', accent: '#facc15', icon: <SiJavascript color="#facc15" /> },
  { name: 'Node.js', role: 'Runtime', accent: '#68a063', icon: <FaNodeJs color="#86efac" /> },
  { name: 'Express.js', role: 'Backend', accent: '#e4e4e7', icon: <SiExpress color="#ffffff" /> },
  { name: 'MongoDB', role: 'Database', accent: '#47a248', icon: <SiMongodb color="#4ade80" /> },
  { name: 'Tailwind CSS', role: 'Styling', accent: '#38bdf8', icon: <SiTailwindcss color="#38bdf8" /> },
  { name: 'Framer Motion', role: 'Motion', accent: '#f472b6', icon: <SiFramer color="#f472b6" /> },
  { name: 'Docker', role: 'DevOps', accent: '#2496ed', icon: <FaDocker color="#38bdf8" /> },
  { name: 'Redux Toolkit', role: 'State', accent: '#a78bfa', icon: <SiRedux color="#a78bfa" /> },
  { name: 'MySQL', role: 'Database', accent: '#4479a1', icon: <SiMysql color="#60a5fa" /> },
  { name: 'Firebase', role: 'Cloud', accent: '#fbbf24', icon: <SiFirebase color="#fbbf24" /> },
  { name: 'Git & GitHub', role: 'Version Ctrl', accent: '#fb7185', icon: <FaGitAlt color="#fb7185" /> },
]

const skillDomains = [
  {
    id: '01',
    group: 'hardware',
    tag: 'Hardware',
    accent: '#facc15',
    icon: <FaBolt />,
    title: 'Electronics Fundamentals',
    subtitle: 'Circuit basics, components, relay switching, and PCB concepts.',
    items: ['Electronic Components', 'Sensors', 'Relays', 'PCB Fundamentals', 'Basic Circuit Concepts']
  },
  {
    id: '02',
    group: 'hardware',
    tag: 'Embedded & IoT',
    accent: '#22d3ee',
    icon: <FaMicrochip />,
    title: 'Embedded Systems & IoT',
    subtitle: 'Microcontroller programming, sensor interfacing, and smart automation.',
    items: ['STM32', 'ESP8266', 'Arduino', 'Microcontrollers', 'Ultrasonic Sensors', 'IR Sensors', 'Flow Sensors', 'Sensor Interfacing', 'IoT Applications']
  },
  {
    id: '03',
    group: 'software',
    tag: 'Software',
    accent: '#c4ff00',
    icon: <FaCode />,
    title: 'Programming & Software Dev',
    subtitle: 'End-to-end web development with modern JavaScript and REST APIs.',
    items: ['JavaScript', 'C++', 'Java (Basic)', 'HTML5', 'CSS3', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Bootstrap']
  },
  {
    id: '04',
    group: 'software',
    tag: 'Platforms',
    accent: '#a78bfa',
    icon: <FaLaptopCode />,
    title: 'Tools & Platforms',
    subtitle: 'Version control, real-time sockets, AI APIs, and cloud deployment.',
    items: ['Git', 'GitHub', 'VS Code', 'Socket.IO', 'Cloudinary', 'Gemini AI', 'Vercel', 'Render']
  },
  {
    id: '05',
    group: 'foundations',
    tag: 'CS Core',
    accent: '#38bdf8',
    icon: <FaProjectDiagram />,
    title: 'Core Computer Science',
    subtitle: 'Strong engineering fundamentals for scalable problem solving.',
    items: ['DSA', 'OOP', 'DBMS', 'Computer Networks', 'Operating Systems', 'SDLC', 'Debugging']
  },
  {
    id: '06',
    group: 'foundations',
    tag: 'Interpersonal',
    accent: '#4ade80',
    icon: <FaUsers />,
    title: 'Soft Skills',
    subtitle: 'Collaborative engineering mindset across teams and deadlines.',
    items: ['Problem Solving', 'Analytical Thinking', 'Communication', 'Team Collaboration', 'Leadership', 'Adaptability']
  }
]

const skillFilters = [
  { id: 'all', label: 'All (6)' },
  { id: 'hardware', label: 'Hardware & IoT' },
  { id: 'software', label: 'Software & Tools' },
  { id: 'foundations', label: 'Core & Soft Skills' }
]

const educationList = [
  {
    period: 'Aug 2023 – May 2027',
    degree: 'B.E. — Electronics & Computer Engineering',
    institution: 'Sir Visvesvaraya Institute of Technology, Nashik (SPPU)',
    score: 'CGPA: 7.5 / 10'
  },
  {
    period: 'Jun 2021 – Mar 2023',
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Maharashtra State Board',
    score: 'Percentage: 53.67%'
  },
  {
    period: 'Jun 2019 – Mar 2021',
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Maharashtra State Board',
    score: 'Percentage: 77.80%'
  }
]

const experienceList = [
  {
    period: 'Jan 2026 – Feb 2026',
    mode: 'Offline',
    role: 'Full Stack Developer Intern',
    company: 'Pravara Infotech, Sangamner',
    summary: 'Developed responsive full-stack web apps using HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB. Designed databases, implemented CRUD operations, and collaborated on debugging and optimization.'
  },
  {
    period: 'Nov 2025 – Dec 2025',
    mode: 'Remote',
    role: 'Web Development Intern',
    company: 'Web Stack Academy',
    summary: 'Built responsive websites using HTML, CSS, JavaScript, and Bootstrap while applying modern practices for performance, usability, and cross-browser compatibility.'
  },
  {
    period: 'Sep 2025 – Oct 2025',
    mode: 'Remote',
    role: 'Frontend Developer Intern',
    company: 'CodeAlpha',
    summary: 'Developed interactive and responsive user interfaces using HTML5, CSS3, and JavaScript. Debugged frontend issues and improved website functionality.'
  }
]

const About = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 })
  const [skillFilter, setSkillFilter] = useState('all')

  const visibleDomains = skillFilter === 'all'
    ? skillDomains
    : skillDomains.filter((d) => d.group === skillFilter)

  return (
    <section id="about" className="about-section" ref={sectionRef}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <span className="tag-dot" />
            <span>01 / Overview</span>
          </div>
          <h2 className="section-title">
            Bridging <span className="neon-text">Hardware</span> &amp; <span className="metallic-text">Software</span>
          </h2>
          <p className="section-subtitle">
            An Electronics &amp; Computer Engineering undergraduate combining embedded systems, IoT prototyping, and modern full-stack web development.
          </p>
        </div>

        {/* Two-Column Split Layout */}
        <div className="about-split-layout">
          {/* Left Column: Professional Photo Card */}
          <motion.div 
            className="about-photo-col"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="about-photo-frame">
              <img 
                src={rohit2} 
                alt="Rohit Vidhate" 
                className="about-portrait-img" 
              />
              <div className="photo-corner-decor tl" />
              <div className="photo-corner-decor tr" />
              <div className="photo-corner-decor bl" />
              <div className="photo-corner-decor br" />
              
              {/* Floating Status Card */}
              <div className="photo-status-badge">
                <span className="status-live-dot" />
                <div>
                  <span className="status-mini-label">Status</span>
                  <span className="status-main-text">Open for Software, Embedded &amp; IoT Roles</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Intro Card */}
          <motion.div 
            className="about-info-col"
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="intro-card glass-card">
              <h3 className="intro-heading">
                Hello, I'm <span className="neon-text">Rohit Sandip Vidhate</span> — building at the intersection of embedded electronics and full-stack software.
              </h3>
              
              <div className="intro-paragraphs">
                <p>
                  Final-year <strong>Electronics &amp; Computer Engineering</strong> undergraduate at Sir Visvesvaraya Institute of Technology, Nashik (SPPU, Aug 2023 – May 2027), with hands-on knowledge of electronics fundamentals, <strong>microcontrollers (STM32, ESP8266, Arduino)</strong>, sensors, relays, PCB fundamentals, and IoT applications.
                </p>
                <p>
                  Alongside hardware, I build responsive full-stack web applications using the <strong>MERN stack</strong> across three internships and academic projects. I enjoy integrating real-world hardware with intuitive web dashboards, solving debugging challenges, and shipping dependable systems.
                </p>
              </div>

              {/* Quick Info Grid */}
              <div className="intro-highlights">
                <div className="highlight-item">
                  <div className="highlight-icon"><FaGraduationCap /></div>
                  <div>
                    <span className="highlight-label">Degree</span>
                    <span className="highlight-value">B.E. Electronics &amp; Computer Eng.</span>
                  </div>
                </div>

                <div className="highlight-item">
                  <div className="highlight-icon"><FaBriefcase /></div>
                  <div>
                    <span className="highlight-label">Focus Areas</span>
                    <span className="highlight-value">Embedded IoT &amp; Full Stack</span>
                  </div>
                </div>

                <div className="highlight-item">
                  <div className="highlight-icon"><FaAward /></div>
                  <div>
                    <span className="highlight-label">Track Record</span>
                    <span className="highlight-value">3 Internships &amp; SIH Hackathon</span>
                  </div>
                </div>
              </div>

              {/* Stats Row */}
              <div className="about-stats-row">
                <div className="stat-pill">
                  <span className="stat-num">7.5</span>
                  <span className="stat-label">B.E. CGPA / 10</span>
                </div>
                <div className="stat-pill">
                  <span className="stat-num">3</span>
                  <span className="stat-label">Internships Completed</span>
                </div>
                <div className="stat-pill">
                  <span className="stat-num">10+</span>
                  <span className="stat-label">Hardware &amp; Web Projects</span>
                </div>
              </div>

              {/* Call to action */}
              <div className="intro-actions">
                <a href="#projects" className="btn-neon">
                  <span>View Hardware &amp; Web Work</span>
                  <FaArrowRight />
                </a>
                <a href="#contact" className="btn-dark">
                  <span>Get in Touch</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Education & Experience Grid */}
        <div className="career-dual-grid">
          {/* Experience Column */}
          <motion.div
            className="career-panel glass-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
          >
            <div className="career-panel-header">
              <div className="career-icon-box">
                <FaLaptopCode />
              </div>
              <div>
                <span className="career-panel-tag">Career Path</span>
                <h3 className="career-panel-title">Experience &amp; Internships</h3>
              </div>
            </div>

            <div className="career-timeline">
              {experienceList.map((exp, idx) => (
                <div key={idx} className="timeline-item">
                  <span className="timeline-dot" />
                  <div className="timeline-meta">
                    <span className="timeline-period">{exp.period}</span>
                    {exp.mode && <span className="timeline-score">{exp.mode}</span>}
                  </div>
                  <h4 className="timeline-heading">{exp.role}</h4>
                  <p className="timeline-sub">{exp.company}</p>
                  <p className="timeline-desc">{exp.summary}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Education Column */}
          <motion.div
            className="career-panel glass-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="career-panel-header">
              <div className="career-icon-box">
                <FaGraduationCap />
              </div>
              <div>
                <span className="career-panel-tag">Academic Background</span>
                <h3 className="career-panel-title">Education</h3>
              </div>
            </div>

            <div className="career-timeline">
              {educationList.map((edu, idx) => (
                <div key={idx} className="timeline-item">
                  <span className="timeline-dot" />
                  <div className="timeline-meta">
                    <span className="timeline-period">{edu.period}</span>
                    <span className="timeline-score">{edu.score}</span>
                  </div>
                  <h4 className="timeline-heading">{edu.degree}</h4>
                  <p className="timeline-sub">{edu.institution}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Hardware, Embedded & Software Skills Matrix */}
        <div className="skills-domains-wrapper">
          <div className="skills-matrix-header">
            <div className="skills-matrix-heading">
              <span className="career-panel-tag">Technical Matrix</span>
              <h3 className="skills-matrix-title">
                Hardware, Embedded &amp; <span className="neon-text">Software</span> Skillset
              </h3>
              <p className="skills-matrix-subtitle">
                Cross-disciplinary expertise spanning circuit fundamentals, microcontrollers, full-stack development, and cloud deployment.
              </p>
            </div>

            <div className="skills-filter-bar" role="tablist" aria-label="Filter skill categories">
              {skillFilters.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={skillFilter === filter.id}
                  onClick={() => setSkillFilter(filter.id)}
                  className={`skills-filter-chip ${skillFilter === filter.id ? 'is-active' : ''}`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          <motion.div className="skills-domains-grid" layout>
            <AnimatePresence mode="popLayout">
              {visibleDomains.map((domain) => (
                <motion.article
                  key={domain.id}
                  layout
                  className="domain-skill-card glass-card"
                  style={{ '--domain-accent': domain.accent }}
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="domain-top-accent" aria-hidden="true" />

                  <div className="domain-card-top">
                    <div className="domain-icon">{domain.icon}</div>
                    <div className="domain-meta-right">
                      <span className="domain-tag-badge">{domain.tag}</span>
                      <span className="domain-index">{domain.id}</span>
                    </div>
                  </div>

                  <h4 className="domain-title">{domain.title}</h4>
                  <p className="domain-subtitle">{domain.subtitle}</p>

                  <div className="domain-divider" />

                  <div className="domain-pill-list">
                    {domain.items.map((item, iIdx) => (
                      <span key={iIdx} className="domain-pill">
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="domain-card-footer">
                    <span className="domain-count-dot" />
                    <span>{domain.items.length} core competencies</span>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Infinite Tech Stack Ecosystem Showcase */}
        <motion.div
          className="marquee-wrapper"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
        >
          <div className="skills-matrix-header ecosystem-header">
            <div className="skills-matrix-heading">
              <span className="career-panel-tag">Tech Ecosystem</span>
              <h3 className="skills-matrix-title">
                Core Technologies, <span className="neon-text">Microcontrollers</span> &amp; Ecosystem
              </h3>
              <p className="skills-matrix-subtitle">
                Every hardware board, sensor protocol, framework, and platform I build with across embedded and web engineering.
              </p>
            </div>

            <div className="ecosystem-status-pill">
              <span className="status-live-dot" />
              <span>{hardwareBadges.length + softwareBadges.length} Technologies</span>
            </div>
          </div>

          <div className="ecosystem-stage glass-card">
            <div className="domain-top-accent" style={{ '--domain-accent': '#c4ff00' }} aria-hidden="true" />
            <div className="ecosystem-grid-bg" aria-hidden="true" />

            {/* Row 1: Hardware & Embedded */}
            <div className="ecosystem-row-group">
              <div className="ecosystem-row-label">
                <span className="ecosystem-row-dot" style={{ background: '#22d3ee', boxShadow: '0 0 8px #22d3ee' }} />
                <span>Hardware, Microcontrollers &amp; Firmware</span>
              </div>
              <div className="marquee-container">
                <div className="marquee-track marquee-slow">
                  {[...hardwareBadges, ...hardwareBadges].map((badge, idx) => (
                    <div
                      key={`hw-${idx}`}
                      className="tech-marquee-badge"
                      style={{ '--tech-accent': badge.accent }}
                    >
                      <span className="tech-icon">{badge.icon}</span>
                      <div className="tech-meta">
                        <span className="tech-name">{badge.name}</span>
                        <span className="tech-role">{badge.role}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="ecosystem-row-divider" />

            {/* Row 2: Software & Ecosystem */}
            <div className="ecosystem-row-group">
              <div className="ecosystem-row-label">
                <span className="ecosystem-row-dot" style={{ background: '#c4ff00', boxShadow: '0 0 8px #c4ff00' }} />
                <span>Full-Stack Web, Databases &amp; Cloud Tools</span>
              </div>
              <div className="marquee-container">
                <div className="marquee-track marquee-reverse">
                  {[...softwareBadges, ...softwareBadges].map((badge, idx) => (
                    <div
                      key={`sw-${idx}`}
                      className="tech-marquee-badge"
                      style={{ '--tech-accent': badge.accent }}
                    >
                      <span className="tech-icon">{badge.icon}</span>
                      <div className="tech-meta">
                        <span className="tech-name">{badge.name}</span>
                        <span className="tech-role">{badge.role}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
