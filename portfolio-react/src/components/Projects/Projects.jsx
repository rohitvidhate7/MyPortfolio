import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt, FaMicrochip, FaCheckCircle } from 'react-icons/fa'
import { SmartWaterPreview, IrAutomationPreview } from './HardwarePreviews'
import { NexusAIPreview, HospitalPreview, RestaurantPreview } from './SoftwarePreviews'
import './Projects.css'

const projects = [
  {
    id: "01",
    type: 'software',
    title: 'NexusAI – AI-Powered Project Management Platform',
    category: 'Full Stack MERN',
    urlLabel: 'rohit.dev/projects/01',
    description: 'Developed a full-stack project management platform with workspaces, team collaboration, task management, and project tracking using the MERN stack.',
    highlights: [
      'Integrated Gemini AI, Google and GitHub OAuth, OTP verification, and role-based access control.',
      'Built REST APIs with MongoDB, Socket.IO, and Cloudinary; deployed using Vercel and Render.'
    ],
    customPreview: <NexusAIPreview />,
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Gemini AI', 'Socket.IO', 'Cloudinary'],
    liveLink: 'https://nexusai-pm.vercel.app/auth/login',
    githubLink: 'https://github.com/rohitvidhate7/NexusAI'
  },
  {
    id: "02",
    type: 'hardware',
    title: 'AquaMonitor – IoT-Based Smart Water Management System',
    category: 'Embedded Systems & IoT',
    urlLabel: 'hardware://stm32-esp8266/aquamonitor',
    description: 'Designed an IoT-based water management system for automated water tank monitoring and motor control, combining embedded sensors and relays with the MERN stack.',
    highlights: [
      'Integrated STM32, water-level sensors, flow sensors, and relay modules for tank monitoring and pump operation.',
      'Planned real-time water consumption tracking, tank status monitoring, and alerts through a web dashboard.'
    ],
    customPreview: <SmartWaterPreview />,
    tags: ['STM32', 'ESP8266', 'Sensors', 'Relay Modules', 'MERN Stack', 'IoT'],
    githubLink: 'https://github.com/rohitvidhate7'
  },
  {
    id: "03",
    type: 'hardware',
    title: 'Light & Fan Control Using IR Sensor',
    category: 'Embedded Home Automation',
    urlLabel: 'hardware://arduino/ir-automation',
    description: 'Developed an embedded home automation system to control lights and fans wirelessly using an IR sensor, remote control, and relay module.',
    highlights: [
      'Integrated Arduino with an IR receiver sensor and relay modules for reliable appliance switching.',
      'Demonstrated core home automation, signal decoding, and embedded circuit control concepts.'
    ],
    customPreview: <IrAutomationPreview />,
    tags: ['Arduino', 'IR Sensor', 'Relay Module', 'Remote Control', 'Embedded Systems'],
    githubLink: 'https://github.com/rohitvidhate7'
  },
  {
    id: "04",
    type: 'software',
    title: 'Hospital Management System',
    category: 'Full Stack Web App',
    urlLabel: 'rohit.dev/projects/04',
    description: 'Developed a web application to manage patients, doctors, appointments, and billing with a responsive user interface.',
    highlights: [
      'Designed MongoDB collections and implemented CRUD operations across patients, staff, and billing workflows.'
    ],
    customPreview: <HospitalPreview />,
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JavaScript'],
    liveLink: 'https://github.com/rohitvidhate7/Hospital-Management-System',
    githubLink: 'https://github.com/rohitvidhate7/Hospital-Management-System'
  },
  {
    id: "05",
    type: 'software',
    title: 'Restaurant Management System',
    category: 'Full Stack Web App',
    urlLabel: 'rohit.dev/projects/05',
    description: 'Developed a restaurant management system for handling orders, billing, inventory, and menu management with MongoDB.',
    customPreview: <RestaurantPreview />,
    tags: ['React', 'Express', 'MongoDB', 'Node.js', 'REST API'],
    liveLink: 'https://github.com/rohitvidhate7/React-Restaurant-Project',
    githubLink: 'https://github.com/rohitvidhate7/React-Restaurant-Project'
  }
]

const filterTabs = [
  { id: 'all', label: 'All Projects' },
  { id: 'hardware', label: 'Hardware & IoT' },
  { id: 'software', label: 'Full Stack' }
]

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all')

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter((project) => project.type === activeFilter)

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <span className="tag-dot" />
            <span>03 / Selected Work</span>
          </div>
          <h2 className="section-title">
            Featured <span className="neon-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            A curated mix of full-stack web applications, embedded hardware prototypes, and IoT automation systems.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="projects-filter-tabs">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveFilter(tab.id)}
              className={`projects-filter-btn ${activeFilter === tab.id ? 'is-active' : ''}`}
            >
              {tab.id === 'hardware' && <FaMicrochip className="filter-tab-icon" />}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Alternating Zigzag Project Showcase */}
        <div className="projects-zigzag-container">
          {filteredProjects.map((project, index) => {
            const isReversed = index % 2 !== 0
            const primaryHref = project.liveLink || project.githubLink

            return (
              <motion.article 
                key={project.id}
                className={`project-zigzag-item ${isReversed ? 'is-reversed' : ''}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Mockup Preview Column */}
                <div className="project-preview-col">
                  <a 
                    href={primaryHref} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="preview-browser-frame is-hardware-frame"
                  >
                    <div className="browser-header">
                      <div className="browser-dots">
                        <span className="dot dot-red" />
                        <span className="dot dot-yellow" />
                        <span className="dot dot-green" />
                      </div>
                      <span className="browser-url">{project.urlLabel}</span>
                    </div>

                    <div className="preview-image-wrapper">
                      {project.customPreview ? (
                        project.customPreview
                      ) : (
                        <img 
                          src={project.image} 
                          alt={project.title} 
                          className="preview-img" 
                        />
                      )}
                      <div className="preview-hover-overlay">
                        <span className="preview-view-btn">
                          {project.type === 'hardware' ? 'Explore Profile' : 'View Project'} <FaExternalLinkAlt />
                        </span>
                      </div>
                    </div>
                  </a>
                </div>

                {/* Content & Details Column */}
                <div className="project-details-col">
                  <div className="project-meta-top">
                    <span className="project-counter-tag">{project.id}</span>
                    <span className={`project-category-badge ${project.type === 'hardware' ? 'is-hw-badge' : ''}`}>
                      {project.type === 'hardware' && <FaMicrochip />}
                      {project.category}
                    </span>
                  </div>

                  <h3 className="project-main-title">
                    <a href={primaryHref} target="_blank" rel="noopener noreferrer">
                      {project.title}
                    </a>
                  </h3>

                  <div className="project-desc-card">
                    <p>{project.description}</p>
                    {project.highlights && (
                      <ul className="project-highlights-list">
                        {project.highlights.map((item, hIdx) => (
                          <li key={hIdx}>
                            <FaCheckCircle className="hw-check-icon" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Tech stack pills */}
                  <div className="project-pills-list">
                    {project.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="tech-pill">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="project-actions-row">
                    {project.liveLink ? (
                      <>
                        <a 
                          href={project.liveLink} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="btn-neon project-cta"
                        >
                          <span>Live Demo</span>
                          <FaExternalLinkAlt className="cta-icon" />
                        </a>

                        <a 
                          href={project.githubLink} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="btn-dark project-github-cta"
                        >
                          <FaGithub className="cta-icon" />
                          <span>GitHub</span>
                        </a>
                      </>
                    ) : (
                      <>
                        <span className="btn-hw-tag">
                          <FaMicrochip className="cta-icon" />
                          <span>Hardware &amp; IoT Build</span>
                        </span>
                        <a 
                          href={project.githubLink} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="btn-dark project-github-cta"
                        >
                          <FaGithub className="cta-icon" />
                          <span>GitHub Profile</span>
                        </a>
                      </>
                    )}
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Projects
