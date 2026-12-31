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
    number: '01', name: 'FLOWVA',
    type: 'Global template marketplace · Browser editor',
    description: 'A global marketplace for creators and buyers to discover, sell and purchase digital templates, with a connected browser-based editor. The experience brings creator onboarding, marketplace browsing, checkout, downloads and editing together.',
    stack: ['React', 'JavaScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Solana / Helio'],
    status: 'In development',
    links: [
      { label: 'Marketplace', url: 'https://github.com/City-boy1/flowva-frontend' },
      { label: 'Backend', url: 'https://github.com/City-boy1/flowva-backend' },
      { label: 'Editor', url: 'https://github.com/City-boy1/flowva-editor' }
    ],
    accent: 'mint', visual: 'market',
    screenshots: [
      { src: '/images/flowva.png', label: 'FLOWVA Marketplace' },
      { src: '/images/flowva-editor.png', label: 'FLOWVA Editor' }
    ]
  },
  {
    number: '02', name: 'Lumora Market',
    type: 'Online marketplace · Digital storefront',
    description: 'A marketplace storefront experience focused on presenting products clearly and giving customers a smooth browsing journey. The supplied Lumora interface is shown as the project preview; backend services use an Express and MongoDB stack.',
    stack: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT', 'AWS S3'],
    status: 'In development',
    links: [
      { label: 'Frontend', url: 'https://github.com/City-boy1/Ecommerce-frontend' },
      { label: 'Backend', url: 'https://github.com/City-boy1/lumora-backend' }
    ],
    accent: 'gold', visual: 'shop',
    screenshots: [{ src: '/images/lumora.png', label: 'Lumora Market' }]
  },
  {
    number: '03', name: 'ShopLink',
    type: 'Commerce platform · Business storefronts',
    description: 'A commerce platform that gives small businesses a public online storefront and tools to manage products, orders, customers, delivery and payments. Buyers can browse and order without creating an account.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'Paystack'],
    status: 'In development',
    links: [
      { label: 'Frontend', url: 'https://github.com/City-boy1/Shop-link-frontend' },
      { label: 'Backend', url: 'https://github.com/City-boy1/Shop-link-backend' }
    ],
    accent: 'blue', visual: 'shop',
    screenshots: [{ src: '/images/shop%20link.jpg', label: 'ShopLink Storefront' }]
  },
  {
    number: '04', name: 'DELVA AI',
    type: 'AI creative studio · Video generation',
    description: 'An AI creative studio being developed for text-to-video and image-to-video workflows. The planned generation pipeline uses ComfyUI and Wan 2.2, with a separate API for job submission, progress and output retrieval.',
    stack: ['React', 'Vite', 'Node.js', 'Express', 'ComfyUI', 'Wan 2.2'],
    status: 'Phase 1',
    links: [
      { label: 'Frontend', url: 'https://github.com/City-boy1/Delva-AI' },
      { label: 'Backend', url: 'https://github.com/City-boy1/Delva-AI-Backend-' }
    ],
    accent: 'violet', visual: 'ai'
  },
  {
    number: '05', name: 'Pharmacy Management System',
    type: 'Multi-tenant business application',
    description: 'A pharmacy management application with a dedicated frontend and API backend, designed around tenant-aware data, authenticated access and day-to-day pharmacy operations.',
    stack: ['JavaScript', 'Node.js', 'Express', 'PostgreSQL', 'JWT', 'CSV / Excel'],
    status: 'In development',
    links: [
      { label: 'Frontend', url: 'https://github.com/City-boy1/Pharmacy-Frontend-' },
      { label: 'Backend', url: 'https://github.com/City-boy1/PHARMACY-BACKEND' }
    ],
    accent: 'yellow', visual: 'pharmacy',
    screenshots: [{ src: '/images/pharmacy.png', label: 'Pharmacy Management System' }]
  },
  {
    number: '06', name: 'Lighthouse Church',
    type: 'Church website · Admin dashboard',
    description: 'A public church website paired with an admin dashboard and API backend, supporting content and media management with protected administrator access.',
    stack: ['JavaScript', 'Node.js', 'Express', 'PostgreSQL', 'Supabase', 'Cloudinary', 'JWT'],
    status: 'Deployed project',
    links: [
      { label: 'Frontend', url: 'https://github.com/City-boy1/LIGHT-HOUSE-FRONTEND' },
      { label: 'Backend', url: 'https://github.com/City-boy1/LIGHT-HOUSE-BACKEND' }
    ],
    accent: 'gold', visual: 'church',
    screenshots: [{ src: '/images/lighthouse.png', label: 'Lighthouse Church' }]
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
      {project.screenshots?.length > 0 ? <div className={`project-screenshot-grid count-${project.screenshots.length}`}>{project.screenshots.map((shot, i) => <figure className="project-shot" key={shot.src}><img src={shot.src} alt={shot.label} loading={project.number === "01" ? "eager" : "lazy"} decoding="async" fetchPriority={project.number === "01" ? "high" : "low"} onError={e => { e.currentTarget.style.display = "none"; e.currentTarget.parentElement.classList.add('image-failed'); }} /><figcaption>{shot.label}</figcaption></figure>)}</div> : <div className="project-placeholder"><Code2 size={34}/><strong>{project.name}</strong><span>PROJECT SNAPSHOT</span></div>}
      <div className="project-image-label">{project.name} / PRODUCT PREVIEW</div>
      <div className="visual-fallback" aria-hidden="true">
      <div className="visual-top"><span /><span /><span /><i>{project.name}</i></div>
      {project.visual === 'market' && <div className="market-ui"><div className="mock-sidebar" /><div className="mock-content"><b>Make room for ideas.</b><div className="mock-cards"><span /><span /><span /></div><small>YOUR NEXT GREAT FIND</small></div></div>}
      {project.visual === 'shop' && <div className="shop-ui"><div className="shop-banner">Good things,<br/>beautifully made.</div><div className="shop-products"><span /><span /><span /></div><div className="shop-pill">EXPLORE COLLECTION <ArrowUpRight size={12}/></div></div>}
      {project.visual === 'ai' && <div className="ai-ui"><div className="delva-glass-mark" aria-hidden="true">&lt;/&gt;</div><div className="delva-code-window"><div className="delva-code-top"><span/><span/><span/><strong className="delva-code-mark">&lt;/&gt;</strong><b>DELVA / STUDIO</b></div><div className="delva-code-body"><span className="delva-line-no">01</span><code><i>const</i> <b>vision</b> = <em>imagine</em>();</code><span className="delva-line-no">02</span><code><i>await</i> <b>delva</b>.<em>generate</em>(prompt);</code><span className="delva-line-no">03</span><code><b>return</b> <strong>creativeOutput</strong>;</code><div className="delva-code-cursor"/></div><div className="delva-code-foot"><Sparkles size={13}/> TEXT → VIDEO · IMAGE → VIDEO</div></div><span className="ai-label">IMAGINE → CREATE</span></div>}
      {project.visual === 'store' && <div className="store-ui"><div className="store-nav">PRODUCTS <span>＋</span></div><div className="store-items"><span /><span /><span /></div><div className="store-lines"><i/><i/><i/></div></div>}
      {project.visual === 'pharmacy' && <div className="project-concept pharmacy-concept"><span className="concept-symbol">✚</span><b>PHARMACY</b><small>INVENTORY · SALES · MANAGEMENT</small><div className="concept-bars"><i/><i/><i/></div></div>}
      {project.visual === 'church' && <div className="project-concept church-concept"><span className="concept-symbol">✦</span><b>LIGHTHOUSE</b><small>CHURCH WEBSITE & ADMIN</small><div className="concept-bars"><i/><i/><i/></div></div>}
      </div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightMode, setLightMode] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [['About', '#about'], ['Expertise', '#skills'], ['Projects', '#projects'], ['Contact', '#contact']];

  return (
    <div className={`site-shell ${lightMode ? 'theme-light' : ''}`}>
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">AS<span>.</span></span><span className="brand-name">ASIEDU SETH</span></a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={14}/></a>
        </nav>
        <div className="header-tools"><button className="lamp-pull" type="button" onClick={() => setLightMode(!lightMode)} aria-label={lightMode ? "Switch to dark mode" : "Pull the lamp to switch to light mode"} aria-pressed={lightMode}><span className="pull-cord"/><span className="pull-knob"><span/></span><span className="lamp-hint">{lightMode ? "LIGHT ON" : "PULL FOR LIGHT"}</span></button><button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button></div>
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
            <div className="portrait-orbit orbit-a" aria-hidden="true"/><div className="portrait-orbit orbit-b" aria-hidden="true"/>
            <div className="float-chip chip-react"><span>⚛</span> REACT</div><div className="float-chip chip-api"><span>⌘</span> API BUILDER</div><div className="float-chip chip-js"><span>JS</span> JAVASCRIPT</div><div className="float-spark spark-one">✦</div><div className="float-spark spark-two">✧</div>
            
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
              <div className="project-info"><div className="project-meta"><span>{project.number} / {project.type}</span><span className="project-status">{project.status}</span></div><h3>{project.name}</h3><p>{project.description}</p><div className="project-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div><div className="project-links">{project.links?.map(item => <a key={item.label} href={item.url} target="_blank" rel="noreferrer">{item.label} <ExternalLink size={13}/></a>)}</div></div>
            </article>)}
          </div>
        </section>


        <section className="launchpad section-wrap section-block" id="try-my-apps">
          <SectionHeading eyebrow="04 / BUILT TO BE USED" title={<>Don't just view them.<br/><span>Try the products.</span></>} note="These are real applications I've been building. Choose what you want to do and jump straight into the experience."/>
          <div className="launch-grid">
            <article className="launch-card launch-flowva"><div className="launch-card-top"><span className="launch-index">01 / CREATOR MARKETPLACE</span><span className="launch-symbol">✳</span></div><h3>FLOWVA</h3><p>A global space to discover, sell and edit digital templates.</p><div className="launch-actions"><a href="https://flowvamarket.vercel.app" target="_blank" rel="noreferrer">I want to sell templates <ArrowUpRight size={15}/></a><a href="https://flowvamarket.vercel.app" target="_blank" rel="noreferrer">I want to buy templates <ArrowUpRight size={15}/></a><a href="https://city-boy1.github.io/flowva-editor/" target="_blank" rel="noreferrer">I want to edit a template <ArrowUpRight size={15}/></a></div></article>
            <article className="launch-card launch-shoplink"><div className="launch-card-top"><span className="launch-index">02 / BUSINESS TOOLKIT</span><span className="launch-symbol">↗</span></div><h3>ShopLink</h3><p>Ready to build your WhatsApp or online business storefront?</p><a className="launch-primary" href="https://shoplink-frontend.vercel.app" target="_blank" rel="noreferrer">Build my business <ArrowUpRight size={16}/></a></article>
            <article className="launch-card launch-lumora"><div className="launch-card-top"><span className="launch-index">03 / ONLINE MARKET</span><span className="launch-symbol">◈</span></div><h3>Lumora Market</h3><p>Explore the marketplace experience and discover products.</p><a className="launch-primary" href="https://lumoramarket1.vercel.app" target="_blank" rel="noreferrer">Explore Lumora <ArrowUpRight size={16}/></a></article>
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