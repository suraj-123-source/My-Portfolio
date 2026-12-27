import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail,
  Code2, Database, Layers3, ExternalLink, X, Sparkles
} from 'lucide-react'
import Navbar from './components/Navbar'
import IntroLoader from './components/IntroLoader'
import CursorGlow from './components/CursorGlow'

type Project = {
  number: string
  name: string
  type: string
  description: string
  details: string
  tags: string[]
  accent: string
  highlights: string[]
}

const skills = [
  { title: 'Frontend', icon: Code2, items: ['React', 'TypeScript', 'JavaScript', 'HTML & CSS', 'Tailwind CSS'] },
  { title: 'Backend', icon: Layers3, items: ['Python', 'FastAPI', 'REST APIs', 'Node.js', 'Authentication'] },
  { title: 'Data & Tools', icon: Database, items: ['SQL', 'PostgreSQL', 'Pandas', 'Git & GitHub', 'Power BI'] },
]

// These are projects discussed or included in the current portfolio work.
// Add a project-specific demo/repository URL after you have deployed/published it.
const projects: Project[] = [
  {
    number: '01', name: 'AI Business Analytics Dashboard', type: 'FULL STACK · DATA ANALYTICS',
    description: 'An analytics workspace for uploading business data, monitoring KPIs and turning raw information into useful insights.',
    details: 'A full-stack dashboard concept built around spreadsheet uploads, business performance metrics, visual analytics, forecasting and AI-assisted reporting.',
    tags: ['React', 'TypeScript', 'FastAPI', 'Python', 'Pandas'], accent: 'violet',
    highlights: ['CSV and Excel data workflows', 'KPI cards and interactive charts', 'Forecasting and AI insight experience']
  },
  {
    number: '02', name: 'Desi Tadka Swaad', type: 'FOOD MARKETPLACE · FULL STACK',
    description: 'A food ordering experience connecting customers with restaurants and helping them browse menus and place orders.',
    details: 'A food marketplace project with a React and TypeScript frontend, FastAPI backend and PostgreSQL database, including restaurant listings, cart and order flow.',
    tags: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL'], accent: 'amber',
    highlights: ['Restaurant and food listings', 'Cart and checkout workflow', 'Order creation and status handling']
  },
  {
    number: '03', name: 'NexCart', type: 'E-COMMERCE · PRODUCT BUILD',
    description: 'A premium dropshipping e-commerce concept focused on a polished shopping experience and scalable foundations.',
    details: 'An e-commerce project concept exploring product discovery, storefront design, backend setup and the foundations needed for an online store.',
    tags: ['React', 'TypeScript', 'E-commerce', 'PostgreSQL'], accent: 'teal',
    highlights: ['Premium storefront direction', 'Product and catalog experience', 'Backend and database planning']
  },
  {
    number: '04', name: 'Futuristic 3D Portfolio', type: 'CREATIVE DEVELOPMENT · 3D',
    description: 'A personal portfolio combining cinematic design, interactive motion and real-time 3D visuals.',
    details: 'A responsive developer portfolio built with React, TypeScript, Three.js and React Three Fiber, with Framer Motion for transitions and scroll-based reveals.',
    tags: ['Three.js', 'React Three Fiber', 'Framer Motion', 'TypeScript'], accent: 'blue',
    highlights: ['Procedural 3D hero scene', 'Motion-led interface details', 'Responsive portfolio sections']
  },
]

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="section-label"><span />{children}</div>
}

function ScrollReveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return <motion.div
    className={className}
    initial={{ opacity: 0, y: 34, filter: 'blur(5px)' }}
    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
    viewport={{ once: false, amount: 0.18, margin: '0px 0px -55px 0px' }}
    transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
  >{children}</motion.div>
}

function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return <div className="app-shell">
    <IntroLoader />
    <CursorGlow />
    <div className="noise" />
    <Navbar />

    <main>
      <section className="hero section-pad" id="home">
        <div className="hero-copy">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} className="eyebrow">
            <span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES <span className="eyebrow-line" />
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .12, duration: .8 }}>
            Building<br /><span className="gradient-text">digital things</span><br />that move us<span className="accent-dot">.</span>
          </motion.h1>
          <motion.p className="hero-intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .35 }}>
            Hey, I’m <strong>Suraj Singh</strong> — a developer and data analyst who turns ideas into powerful web and data solutions.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .5 }}>
            <a className="button button-primary" href="#projects">Explore selected work <ArrowUpRight size={17} /></a>
            <a className="button button-ghost" href="#contact">Get in touch <Mail size={16} /></a>
          </motion.div>
          <motion.div className="hero-quick-stats" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .62, duration: .6 }}>
            <div className="quick-stat"><Code2 size={21} /><span><strong>4+</strong><small>Projects</small></span></div>
            <div className="quick-stat"><Database size={21} /><span><strong>Data</strong><small>Analytics</small></span></div>
            <div className="quick-stat"><Layers3 size={21} /><span><strong>MCA</strong><small>Education</small></span></div>
          </motion.div>
          <div className="hero-meta"><span>BASED IN INDIA</span><span className="meta-divider" /><span>DEVELOPER &amp; DATA ANALYST</span></div>
        </div>

        <motion.div className="hero-visual reference-visual" initial={{ opacity: 0, scale: .96, y: 22 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: .18, duration: .9, ease: [0.22, 1, 0.36, 1] }}>
          <div className="reference-image-glow" />
          <div className="reference-orbit reference-orbit-one" />
          <div className="reference-orbit reference-orbit-two" />
          <motion.img
            className="hero-reference-image"
            src="/suraj-neon-hero.webp"
            alt="Suraj Singh with a purple neon technology background"
            animate={{ y: [0, -7, 0], scale: [1, 1.012, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div className="reference-float-chip reference-chip-python" animate={{ y: [0, -8, 0] }} transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}>🐍 <span>Python</span></motion.div>
          <motion.div className="reference-float-chip reference-chip-data" animate={{ y: [0, 7, 0] }} transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}><Database size={16} /> <span>Data &amp; SQL</span></motion.div>
        </motion.div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        <div className="hero-index">01 <span>/</span> 05</div>
      </section>

      <section className="about section-pad" id="about">
        <ScrollReveal className="section-heading"><SectionLabel>01 — ABOUT ME</SectionLabel><h2>Curious mind.<br /><span className="muted-heading">Builder's mindset.</span></h2></ScrollReveal>
        <ScrollReveal className="about-grid">
          <div className="about-copy">
            <p className="large-copy">I work at the intersection of <span className="inline-highlight">technology, design and problem-solving.</span></p>
            <p>My focus is building useful products from front to back — thoughtful interfaces, reliable APIs and data-driven features. I enjoy learning new tools, experimenting with ideas and improving the details that make software feel great to use.</p>
            <p>I'm especially interested in full-stack development, analytics and creating digital experiences that solve practical problems.</p>
            <a className="text-link" href="#contact">Let's build something <ArrowUpRight size={16} /></a>
          </div>
          <div className="about-stats">
            <ScrollReveal className="stat-card"><span className="stat-number">01</span><span className="stat-title">Curiosity first</span><span className="stat-desc">Always learning, always exploring.</span></ScrollReveal>
            <ScrollReveal className="stat-card" delay={0.08}><span className="stat-number">02</span><span className="stat-title">End-to-end thinking</span><span className="stat-desc">From first sketch to shipped feature.</span></ScrollReveal>
            <ScrollReveal className="stat-card" delay={0.16}><span className="stat-number">03</span><span className="stat-title">User focused</span><span className="stat-desc">Making complex things feel simple.</span></ScrollReveal>
          </div>
        </ScrollReveal>
      </section>

      <section className="skills section-pad" id="skills">
        <ScrollReveal className="section-heading"><SectionLabel>02 — WHAT I DO</SectionLabel><h2>Tools of the<br /><span className="muted-heading">trade.</span></h2><p className="heading-note">A growing toolkit for crafting complete digital products.</p></ScrollReveal>
        <div className="skill-grid">{skills.map((group, i) => <motion.article className="skill-card" key={group.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: .2 }} transition={{ delay: i * .1, duration: .6 }}><div className="skill-card-top"><group.icon size={21} /><span>0{i + 1}</span></div><h3>{group.title}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></motion.article>)}</div>
      </section>

      <section className="projects section-pad" id="projects">
        <ScrollReveal className="projects-heading"><div><SectionLabel>03 — SELECTED WORK</SectionLabel><h2>Selected work.<br /><span className="muted-heading">Real ideas, built.</span></h2></div><p>Explore a selection of projects across analytics, e-commerce, food technology and creative development. Select any card to see what went into it.</p></ScrollReveal>
        <div className="project-grid">
          {projects.map((project, i) => <motion.button type="button" className={`project-card ${project.accent}`} key={project.number} onClick={() => setSelectedProject(project)} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: .18, margin: "0px 0px -45px 0px" }} transition={{ delay: i * .08, duration: .55 }} whileHover={{ y: -7 }} whileTap={{ scale: .99 }} aria-label={`View details for ${project.name}`}>
            <div className="project-art"><div className="art-grid" /><div className="art-glow" /><div className="art-object"><span>{project.number}</span></div><span className="art-label">PROJECT / {project.number}</span><span className="project-view">VIEW PROJECT <ArrowUpRight size={14} /></span></div>
            <div className="project-info"><span className="project-type">{project.type}</span><h3>{project.name}</h3><p>{project.description}</p><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
          </motion.button>)}
        </div>
        <ScrollReveal className="projects-footnote"><span className="status-dot" /> MORE BUILDS AND EXPERIMENTS COMING SOON</ScrollReveal>
      </section>

      <section className="experience section-pad" id="experience">
        <ScrollReveal className="section-heading">
          <SectionLabel>04 — EXPERIENCE &amp; LEARNING</SectionLabel>
          <h2>Learning by<br /><span className="muted-heading">building.</span></h2>
          <p className="heading-note">A practical journey across computer applications, analytics and full-stack development.</p>
        </ScrollReveal>
        <div className="experience-grid">
          <motion.article className="experience-card" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: .2 }} transition={{ duration: .6 }}>
            <span className="experience-index">01 / EDUCATION</span><h3>Master of Computer Applications</h3>
            <p>Building a strong foundation in computer applications, software concepts and technology-driven problem solving.</p>
          </motion.article>
          <motion.article className="experience-card" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: .2 }} transition={{ delay: .1, duration: .6 }}>
            <span className="experience-index">02 / ANALYTICS</span><h3>Data Analytics</h3>
            <p>Working with SQL, Excel, Python and visualization tools to explore data and communicate useful insights.</p>
          </motion.article>
          <motion.article className="experience-card" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: .2 }} transition={{ delay: .2, duration: .6 }}>
            <span className="experience-index">03 / DEVELOPMENT</span><h3>Full-stack Projects</h3>
            <p>Applying React, TypeScript, FastAPI and PostgreSQL to build practical, end-to-end web applications.</p>
          </motion.article>
        </div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="contact-glow" /><ScrollReveal><SectionLabel>05 — WHAT'S NEXT</SectionLabel>
        <h2>Have a good idea?<br /><span className="gradient-text">Let's make it real.</span></h2>
        <p>I'm open to opportunities, collaborations and conversations about building great digital products.</p>
        <a className="button button-primary contact-button" href="https://www.linkedin.com/in/suraj-singh-196889254/" target="_blank" rel="noreferrer">Connect with me <ArrowUpRight size={18} /></a></ScrollReveal>
        <ScrollReveal className="social-links"><a href="https://github.com/suraj-123-source" target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ExternalLink size={12} /></a><a href="https://www.linkedin.com/in/suraj-singh-196889254/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ExternalLink size={12} /></a></ScrollReveal>
      </section>
    </main>

    <footer><a className="brand" href="#home"><span className="brand-mark">SS</span><span>SURAJ SINGH<span className="brand-muted">/DEV</span></span></a><span>DESIGNED & BUILT WITH CURIOSITY</span><span>© {new Date().getFullYear()} SURAJ SINGH</span></footer>

    <AnimatePresence>
      {selectedProject && <motion.div className="project-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProject(null) }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <motion.section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" initial={{ opacity: 0, y: 24, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 14, scale: .98 }} transition={{ duration: .22 }}>
          <button className="modal-close" type="button" onClick={() => setSelectedProject(null)} aria-label="Close project details"><X size={19} /></button>
          <span className="project-type">PROJECT {selectedProject.number} / {selectedProject.type}</span>
          <h2 id="modal-title">{selectedProject.name}</h2>
          <p className="modal-description">{selectedProject.details}</p>
          <h3>Key features</h3>
          <ul>{selectedProject.highlights.map(item => <li key={item}>{item}</li>)}</ul>
          <h3>Technology</h3>
          <div className="project-tags">{selectedProject.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          <div className="modal-actions"><a className="button button-primary" href="https://github.com/suraj-123-source" target="_blank" rel="noreferrer">Visit GitHub profile <Github size={16} /></a><button className="button button-ghost" type="button" onClick={() => { setSelectedProject(null); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}>Discuss this project <ArrowRight size={16} /></button></div>
          <p className="modal-note">Project-specific live demo and repository links can be added once published.</p>
        </motion.section>
      </motion.div>}
    </AnimatePresence>
  </div>
}

export default App
