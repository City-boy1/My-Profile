import React, { useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Code2, Github, Linkedin,
  Mail, Menu, X, Sparkles, Layers3, MonitorSmartphone, Terminal,
  Braces, Database, GitBranch, Globe2, ExternalLink
} from 'lucide-react';

const email = 'kojobuilds@gmail.com';
const github = 'https://github.com/City-boy1';
const linkedin = 'https://www.linkedin.com/in/asiedu-seth-56872544b/';

const projects = [
  {
    number: '01',
    name: 'FLOWVA',
    type: 'Marketplace · Creative tools',
    description: 'A global digital marketplace concept where creators can sell templates and buyers can discover, purchase, and edit supported designs through an integrated browser-based editor.',
    stack: ['React', 'Node.js', 'Express', 'Prisma', 'Payments'],
    status: 'In development',
    link: null,
    linkLabel: null,
    accent: 'mint',
    visual: 'market',
    image: '/images/flowva-marketplace.webp'
  },
  {
    number: '02',
    name: 'ShopLink',
    type: 'Commerce · Storefronts',
    description: 'A commerce platform for businesses to launch branded storefronts, manage products and orders, coordinate delivery, and accept payments—with a responsive seller dashboard.',
    stack: ['React', 'Node.js', 'Express', 'Database', 'Paystack'],
    status: 'In development',
    link: null,
    linkLabel: null,
    accent: 'blue',
    visual: 'shop',
    image: '/images/shoplink-storefront.webp'
  },
  {
    number: '03',
    name: 'DELVA AI',
    type: 'AI · Creative technology',
    description: 'An AI-assisted animation concept exploring a guided workflow that helps creators move from an idea to an animated result with less technical friction.',
    stack: ['React', 'Vite', 'Node.js', 'AI integration'],
    status: 'Early build',
    link: null,
    linkLabel: null,
    accent: 'violet',
    visual: 'ai',
    image: '/images/delva-ai.webp'
  },
  {
    number: '04',
    name: 'Product Store',
    type: 'Full-stack practice project',
    description: 'A full-stack product management application for creating, viewing, and managing products through a React interface connected to an Express API and database.',
    stack: ['React', 'Vite', 'Express', 'MongoDB'],
    status: 'Learning project',
    link: null,
    linkLabel: null,
    accent: 'amber',
    visual: 'store',
    image: null
  }
];

const skillGroups = [
  { title: 'Frontend', icon: MonitorSmartphone, skills: [{name:'HTML5',logo:'html5',color:'E34F26'},{name:'CSS3'},{name:'JavaScript',logo:'javascript',color:'F7DF1E'},{name:'React',logo:'react',color:'61DAFB'},{name:'Responsive UI'}] },
  { title: 'Backend & data', icon: Terminal, skills: [{name:'Node.js',logo:'nodedotjs',color:'5FA04E'},{name:'Express.js',logo:'express',color:'FFFFFF'},{name:'MongoDB',logo:'mongodb',color:'47A248'},{name:'REST APIs'}] },
  { title: 'Tools & workflow', icon: GitBranch, skills: [{name:'Git',logo:'git',color:'F05032'},{name:'GitHub',logo:'github',color:'FFFFFF'},{name:'Vite',logo:'vite',color:'646CFF'},{name:'API integration'},{name:'Debugging'},{name:'Deployment basics'}] }
];

function SectionHeading({ eyebrow, title, note }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <div className="heading-row">
        <h2>{title}</h2>
        {note && <p>{note}</p>}
      </div>
    </div>
  );
}

function ProjectVisual({ project }) {
  return (
    <div className={`project-visual ${project.accent} ${project.visual}`}>
      {project.image ? <img className="project-screenshot" src={project.image} alt={`${project.name} interface screenshot`} loading="lazy" onError={e => { e.currentTarget.style.display = "none"; }} /> : <div className="project-placeholder"><Code2 size={34}/><span>BUILD IN PROGRESS</span></div>}
      <div className="project-image-label">{project.name} / PRODUCT PREVIEW</div>
      <div className="visual-fallback" aria-hidden="true">
      <div className="visual-top"><span /><span /><span /><i>{project.name}</i></div>
      {project.visual === 'market' && <div className="market-ui"><div className="mock-sidebar" /><div className="mock-content"><b>Make room for ideas.</b><div className="mock-cards"><span /><span /><span /></div><small>YOUR NEXT GREAT FIND</small></div></div>}
      {project.visual === 'shop' && <div className="shop-ui"><div className="shop-banner">Good things,<br/>beautifully made.</div><div className="shop-products"><span /><span /><span /></div><div className="shop-pill">EXPLORE COLLECTION <ArrowUpRight size={12}/></div></div>}
      {project.visual === 'ai' && <div className="ai-ui"><div className="ai-orbit orbit-one" /><div className="ai-orbit orbit-two" /><div className="ai-core"><Sparkles size={28}/></div><span className="ai-label">IMAGINE → CREATE</span></div>}
      {project.visual === 'store' && <div className="store-ui"><div className="store-nav">PRODUCTS <span>＋</span></div><div className="store-items"><span /><span /><span /></div><div className="store-lines"><i/><i/><i/></div></div>}
      </div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [['About', '#about'], ['Expertise', '#skills'], ['Projects', '#projects'], ['Contact', '#contact']];

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">AS<span>.</span></span><span className="brand-name">ASIEDU SETH</span></a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={14}/></a>
        </nav>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div>
              <div className="availability"><span className="pulse-dot"/> AVAILABLE FOR SELECT PROJECTS & COLLABORATIONS</div>
              <p className="hero-kicker">HELLO, I'M</p>
              <h1>Asiedu <span>Seth.</span></h1>
              <h2>Full-Stack Developer.<br/><em>Building for the web.</em></h2>
              <p className="hero-description">I turn ideas into responsive digital products—building thoughtful interfaces, practical backend systems, and full-stack experiences that solve real problems.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
                <a className="button button-quiet" href="#contact">Get in touch <ArrowRight size={16}/></a>
              </div>
              <div className="hero-meta"><span><i/> BASED IN GHANA</span><span>FRONTEND · BACKEND · FULL-STACK</span></div>
            </div>
          </div>
          <div className="hero-art hero-portrait">
            <div className="portrait-frame"><div className="portrait-fallback" aria-hidden="true">AS<span>.</span></div><img src="/images/asiedu-seth.webp" alt="Portrait of Asiedu Seth" fetchPriority="high" onError={e => { e.currentTarget.style.display = "none"; }}/><span className="portrait-tag">ASIEDU SETH · DEVELOPER</span></div>
            <div className="portrait-glow"/>
            
            <div className="float-card float-code"><Code2 size={16}/><span>const idea = build();</span></div>
            <div className="float-card float-stack"><span className="stack-dot"/> DESIGN · DEVELOP · DEPLOY</div>
            <div className="art-index">PORTFOLIO / 2026</div>
          </div>
          <a href="#about" className="scroll-cue"><ArrowDown size={14}/> SCROLL TO EXPLORE</a>
        </section>

        <section className="about section-wrap section-block" id="about">
          <SectionHeading eyebrow="01 / A LITTLE ABOUT ME" title={<>Curious mind.<br/><span>Practical mindset.</span></>} note="I believe the best way to grow is to keep learning, keep experimenting, and build things that solve real problems."/>
          <div className="about-content">
            <div className="about-lead"><span className="large-quote">“</span><p>I'm Asiedu Seth, a Full-Stack Developer based in Ghana and a Computer Science student at Ghana Communication Technology University.</p></div>
            <div className="about-detail"><p>I work across the full web development process, from shaping responsive user interfaces to building server-side logic, APIs, and data-driven application features.</p><p>I approach development with a focus on usability, maintainable code, and solving real problems. I value thoughtful architecture, continuous improvement, and delivering experiences that work well across devices.</p><div className="education-card"><span className="education-icon"><Braces size={18}/></span><div><span className="education-label">CURRENTLY STUDYING</span><b>Computer Science</b><small>Ghana Communication Technology University</small></div></div><div className="about-tags"><span>Curiosity first</span><span>Learn by building</span><span>Always improving</span></div></div>
          </div>
        </section>

        <section className="skills section-wrap section-block" id="skills">
          <SectionHeading eyebrow="02 / MY TOOLKIT" title={<>Tools I use to<br/><span>bring ideas to life.</span></>} note="The technologies behind my work, from interface development to APIs, data, version control, and deployment."/>
          <div className="skill-grid">
            {skillGroups.map((group, index) => { const Icon = group.icon; return <article className="skill-card" key={group.title}><div className="skill-card-top"><span className="skill-icon"><Icon size={19}/></span><span className="skill-number">0{index + 1}</span></div><h3>{group.title}</h3><div className="skill-list">{group.skills.map(skill => <span className="skill-chip" key={skill.name}>{skill.logo && <img src={`https://cdn.simpleicons.org/${skill.logo}/${skill.color}`} alt="" loading="lazy"/>}{skill.name}</span>)}</div></article>; })}
          </div>
          <p className="skills-footnote"><Braces size={15}/> Technologies and tools applied across personal and product development work.</p>
        </section>

        <section className="projects section-wrap section-block" id="projects">
          <SectionHeading eyebrow="03 / SELECTED WORK" title={<>Ideas becoming<br/><span>real projects.</span></>} note="Selected products and applications demonstrating my approach to frontend, backend, and full-stack development."/>
          <div className="project-list">
            {projects.map((project, index) => <article className="project-card" key={project.name}>
              <ProjectVisual project={project}/>
              <div className="project-info"><div className="project-meta"><span>{project.number} / {project.type}</span><span className="project-status">{project.status}</span></div><h3>{project.name}</h3><p>{project.description}</p><div className="project-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div><div className="project-links">{project.link ? <a href={project.link} target="_blank" rel="noreferrer">{project.linkLabel} <ExternalLink size={14}/></a> : <span className="project-private">Details available on request</span>}</div></div>
            </article>)}
          </div>
        </section>

        <section className="approach section-wrap section-block">
          <div className="approach-panel"><div><span className="eyebrow">04 / HOW I APPROACH THE WORK</span><h2>Build with purpose.<br/><span>Improve with every iteration.</span></h2></div><div className="approach-points"><div><Layers3/><span><b>Think in systems</b><small>Understand how the pieces fit together, not just how they look.</small></span></div><div><Code2/><span><b>Stay hands-on</b><small>Learn through experiments, practical projects, and solving problems.</small></span></div><div><Globe2/><span><b>Keep the user in mind</b><small>Make experiences clear, accessible, and useful.</small></span></div></div></div>
        </section>

        <section className="contact section-wrap section-block" id="contact">
          <span className="eyebrow">05 / HAVE SOMETHING IN MIND?</span>
          <div className="contact-layout"><div><h2>Let's make<br/><span>something useful.</span></h2><p>Have a project idea, an opportunity, or just want to connect? My inbox is open.</p></div><div className="contact-card"><span className="contact-label">EMAIL ME DIRECTLY</span><a className="email-link" href={`mailto:${email}`}>{email}<ArrowUpRight size={18}/></a><div className="contact-divider"/><a className="social-link" href={github} target="_blank" rel="noreferrer"><Github size={18}/> GitHub <ArrowUpRight size={15}/></a><a className="social-link" href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn <ArrowUpRight size={15}/></a></div></div>
        </section>
      </main>

      <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">AS<span>.</span></span><span className="brand-name">ASIEDU SETH</span></a><span className="footer-note">DESIGNED & DEVELOPED WITH PURPOSE.</span><span className="copyright">© 2026 ASIEDU SETH</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    </div>
  );
}

export default App;