import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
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

const techBadges = [
  { name: 'STM32', icon: <SiStmicroelectronics color="#38BDF8" /> },
  { name: 'ESP8266', icon: <SiEspressif color="#c4ff00" /> },
  { name: 'Arduino', icon: <SiArduino color="#00979D" /> },
  { name: 'Sensors & Relays', icon: <FaBolt color="#FACC15" /> },
  { name: 'PCB Fundamentals', icon: <FaMicrochip color="#c4ff00" /> },
  { name: 'IoT Applications', icon: <FaWifi color="#22D3EE" /> },
  { name: 'C++', icon: <SiCplusplus color="#00599C" /> },
  { name: 'React.js', icon: <FaReact color="#61DAFB" /> },
  { name: 'Next.js', icon: <SiNextdotjs color="#ffffff" /> },
  { name: 'TypeScript', icon: <SiTypescript color="#3178C6" /> },
  { name: 'JavaScript', icon: <SiJavascript color="#F7DF1E" /> },
  { name: 'Node.js', icon: <FaNodeJs color="#68A063" /> },
  { name: 'Express', icon: <SiExpress color="#ffffff" /> },
  { name: 'MongoDB', icon: <SiMongodb color="#47A248" /> },
  { name: 'Tailwind CSS', icon: <SiTailwindcss color="#38BDF8" /> },
  { name: 'Framer Motion', icon: <SiFramer color="#EA4C89" /> },
  { name: 'Docker', icon: <FaDocker color="#2496ED" /> },
  { name: 'Redux Toolkit', icon: <SiRedux color="#764ABC" /> },
  { name: 'MySQL', icon: <SiMysql color="#4479A1" /> },
  { name: 'Firebase', icon: <SiFirebase color="#FFCA28" /> },
  { name: 'Python', icon: <FaPython color="#3776AB" /> },
  { name: 'Git & GitHub', icon: <FaGitAlt color="#F05032" /> },
]

const skillDomains = [
  {
    icon: <FaBolt />,
    title: 'Electronics Fundamentals',
    items: ['Electronic Components', 'Sensors', 'Relays', 'PCB Fundamentals', 'Basic Circuit Concepts']
  },
  {
    icon: <FaMicrochip />,
    title: 'Embedded Systems & IoT',
    items: ['Microcontrollers', 'STM32', 'ESP8266', 'Arduino', 'Sensor Interfacing', 'IoT Applications']
  },
  {
    icon: <FaCode />,
    title: 'Software & Web Stack',
    items: ['Java (Basic)', 'C++', 'JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs']
  },
  {
    icon: <FaProjectDiagram />,
    title: 'Core Computer Science',
    items: ['DSA', 'OOP', 'DBMS', 'Computer Networks', 'Operating Systems', 'SDLC', 'Debugging']
  },
  {
    icon: <FaUsers />,
    title: 'Soft Skills',
    items: ['Problem Solving', 'Analytical Thinking', 'Communication', 'Team Collaboration', 'Leadership', 'Adaptability']
  }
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
    role: 'Full Stack Developer Intern',
    company: 'Pravara Infotech, Sangamner',
    summary: 'Developed responsive full-stack web apps using HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB. Designed databases, implemented CRUD operations, and collaborated on debugging and optimization.'
  },
  {
    period: 'Nov 2025 – Dec 2025',
    role: 'Web Development Intern',
    company: 'Web Stack Academy, Remote',
    summary: 'Built responsive websites using HTML, CSS, JavaScript, and Bootstrap while applying modern practices for performance, usability, and cross-browser compatibility.'
  },
  {
    period: 'Sep 2025 – Oct 2025',
    role: 'Frontend Developer Intern',
    company: 'CodeAlpha, Remote',
    summary: 'Developed interactive and responsive user interfaces using HTML5, CSS3, and JavaScript. Debugged frontend issues and improved website functionality.'
  }
]

const About = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 })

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
          <div className="marquee-header">
            <span className="marquee-label">Hardware, Embedded &amp; Software Skillset</span>
            <div className="marquee-line" />
          </div>

          <div className="skills-domains-grid">
            {skillDomains.map((domain, idx) => (
              <motion.div
                key={idx}
                className="domain-skill-card glass-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
              >
                <div className="domain-card-head">
                  <span className="domain-icon">{domain.icon}</span>
                  <h4 className="domain-title">{domain.title}</h4>
                </div>
                <div className="domain-pill-list">
                  {domain.items.map((item, iIdx) => (
                    <span key={iIdx} className="domain-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Infinite Tech Stack Marquee */}
        <div className="marquee-wrapper">
          <div className="marquee-header">
            <span className="marquee-label">Core Technologies, Microcontrollers &amp; Ecosystem</span>
            <div className="marquee-line" />
          </div>

          <div className="marquee-container">
            <div className="marquee-track">
              {/* Track set 1 */}
              {techBadges.map((badge, idx) => (
                <div key={`track1-${idx}`} className="tech-marquee-badge">
                  <span className="tech-icon">{badge.icon}</span>
                  <span className="tech-name">{badge.name}</span>
                </div>
              ))}
              {/* Duplicate track set 2 for seamless infinite loop */}
              {techBadges.map((badge, idx) => (
                <div key={`track2-${idx}`} className="tech-marquee-badge">
                  <span className="tech-icon">{badge.icon}</span>
                  <span className="tech-name">{badge.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
