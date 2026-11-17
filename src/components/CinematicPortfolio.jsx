import { useEffect, useMemo, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  profile, highlights, experience, projects, skills, education,
  publications, certifications, codingProfiles, strengths, languages
} from '../data/portfolio';
import SplitText from './animations/SplitText';
import ProfileCard from './animations/ProfileCard';
import SpotlightCard from './animations/SpotlightCard';
import TechText from './animations/TechText';
import { SkillMarquee, CountNumber, ResumeTicket, PulseAppreciation, SectionProgress } from './animations/MotionExtras';
import './CinematicPortfolio.css';

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Beyond code', href: '#beyond' },
];

const chapters = [
  { id: 'home', number: '01' },
  { id: 'about', number: '02' },
  { id: 'experience', number: '03' },
  { id: 'projects', number: '04' },
  { id: 'skills', number: '05' },
  { id: 'beyond', number: '06' },
  { id: 'contact', number: '07' },
];

function LinkOut({ href, children, className = '' }) {
  if (!href) return null;
  return <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}<span aria-hidden="true"> ↗</span></a>;
}

function SectionLabel({ number, category, title, description }) {
  return (
    <div className="cin-section-heading" data-reveal>
      <div className="cin-section-index"><span>{number}</span><span className="tiny-dash" />{category}</div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function Arrow() {
  return <span className="cin-arrow" aria-hidden="true">↗</span>;
}

function ProjectScene({ kind, title }) {
  return (
    <div className={'cin-project-scene scene-' + kind} role="img" aria-label={'Illustrative concept visualization for ' + title}>
      <div className="scene-overlay-grain" />
      <div className="scene-chrome"><span className="scene-chrome-dots">● ● ●</span><span>CONCEPT / {kind.toUpperCase()}</span><span>01 — 03</span></div>
      {kind === 'vision' && (
        <div className="scene-vision-stage">
          <div className="scene-vision-grid">
            {['CAM 01','CAM 02','CAM 03','CAM 04'].map((cam, i) => (
              <div className={'scene-camera cam-' + i} key={cam}>
                <span className="scene-camera-label"><i className="scene-status" />{cam}</span>
                <span className="scene-scanline" />
                <span className="scene-target-box"><i /><i /><i /><i /></span>
                <span className="scene-camera-bottom">VIDEO ANALYTICS</span>
              </div>
            ))}
          </div>
          <div className="scene-vision-footer"><span>OBJECT DETECTION</span><span>TRACKING</span><span>EVENT LOGS</span></div>
        </div>
      )}
      {kind === 'gis' && (
        <div className="scene-gis-stage">
          <div className="scene-map-grid" />
          <svg className="scene-map-route" viewBox="0 0 660 390" preserveAspectRatio="none" aria-hidden="true">
            <path d="M-40 90 L220 164 L310 30 L620 115 M-10 280 L188 240 L380 320 L700 258 M128 -20 L165 410 M420 -30 L438 410" fill="none" stroke="#315448" strokeWidth="18" opacity=".5" />
            <path d="M55 315 C130 300 120 200 220 218 S355 120 415 185 S535 168 602 80" fill="none" stroke="#57f19a" strokeWidth="4" strokeDasharray="10 11" strokeLinecap="round" />
            <circle cx="55" cy="315" r="10" fill="#06180e" stroke="#57f19a" strokeWidth="4" />
            <circle cx="415" cy="185" r="10" fill="#57f19a" stroke="#f4fff7" strokeWidth="4" />
            <circle cx="602" cy="80" r="12" fill="#57f19a" stroke="#06180e" strokeWidth="5" />
          </svg>
          <div className="scene-map-label label-one">START / GPS</div>
          <div className="scene-map-label label-two">TRACKING</div>
          <div className="scene-map-location">LOCATION INTELLIGENCE <span>● LIVE MAP CONCEPT</span></div>
        </div>
      )}
      {kind === 'rag' && (
        <div className="scene-ai-stage">
          <div className="scene-ai-header"><span className="scene-ai-orb">✳</span><div><strong>DOCUMENT INTELLIGENCE</strong><span>Retrieval · Context · Answers</span></div></div>
          <div className="scene-ai-question">Find relevant information in these documents.</div>
          <div className="scene-ai-response"><span className="scene-ai-response-icon">✦</span><div><b>Context retrieved</b><p>An illustrative response appears alongside supporting source references.</p><span className="scene-ai-source">SOURCE 01</span><span className="scene-ai-source">SOURCE 02</span></div></div>
          <div className="scene-ai-input">Ask a question... <span>↗</span></div>
        </div>
      )}
      <div className="scene-concept-caption">ILLUSTRATIVE VISUAL — NOT A PRODUCT SCREENSHOT</div>
    </div>
  );
}

function FeaturedProject({ project, index }) {
  const kinds = ['vision','gis','rag'];
  return (
    <article className={'cin-featured-case case-' + index} data-case>
      <div className="cin-case-description" data-reveal>
        <div className="cin-case-ordinal">/ 0{index + 1} <span>{project.category.toUpperCase()} · {project.type}</span></div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="cin-case-points">{project.contributions.map(item => <li key={item}>{item}</li>)}</ul>
        <div className="cin-case-tags">{project.technologies.slice(0,7).map(item => <span key={item}>{item}</span>)}</div>
        <span className="cin-case-private">Professional contribution · Public overview only</span>
      </div>
      <div className="cin-case-art" data-reveal>
        <ProjectScene kind={kinds[index]} title={project.title} />
      </div>
    </article>
  );
}

function ArchiveProject({ project, index }) {
  return (
    <SpotlightCard className="cin-archive-card" spotlightColor="#5ff59a" intensity={0.13} spotlightSize={300} borderGlow={0.7} role="article">
      <div className="cin-archive-top"><span>{String(index + 4).padStart(2,'0')}</span><span>{project.category}</span></div>
      <p className="cin-project-type">{project.type}</p>
      <h4>{project.title}</h4>
      <p className="cin-archive-description">{project.description}</p>
      <div className="cin-archive-tech">{project.technologies.slice(0,5).map(item => <span key={item}>{item}</span>)}</div>
      <details className="cin-project-details"><summary>What I built <span>＋</span></summary><ul>{project.contributions.map(item => <li key={item}>{item}</li>)}</ul></details>
      <div className="cin-archive-footer">
        {project.github && <LinkOut href={project.github}>Source code</LinkOut>}
        {project.demo && <LinkOut href={project.demo}>Live demo</LinkOut>}
        {!project.github && !project.demo && <span>{project.category === 'Professional' ? 'Professional work · private code' : 'Private project'}</span>}
        <span aria-hidden="true">↗</span>
      </div>
    </SpotlightCard>
  );
}

function Header({ active, menuOpen, setMenuOpen }) {
  return (
    <header className="cin-header">
      <a className="cin-brand" href="#home" aria-label="Abinesh G, home" onClick={() => setMenuOpen(false)}>
        <span className="cin-brand-fallback">AG<span>.</span></span>
        <TechText text="AG." fontSize={43} fontWeight={800} color="#effff4" accentColor="#55e98c" intro="none" selection={false} draggable={false} labels={false} specks={6} className="cin-brand-tech" />
      </a>
      <nav className={menuOpen ? 'cin-nav is-open' : 'cin-nav'} aria-label="Primary navigation" id="cin-primary-nav">
        {navLinks.map(link => (
          <a key={link.href} href={link.href} className={active === link.href.slice(1) ? 'is-current' : ''} aria-current={active === link.href.slice(1) ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{link.label}</a>
        ))}
        <a className="cin-mobile-contact" href="#contact" onClick={() => setMenuOpen(false)}>Let's talk ↗</a>
      </nav>
      <a href="#contact" className="cin-nav-cta">Let's talk <Arrow /></a>
      <button type="button" className="cin-menu-toggle" aria-expanded={menuOpen} aria-controls="cin-primary-nav" onClick={() => setMenuOpen(open => !open)} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}>
        <span /><span />
      </button>
    </header>
  );
}

function App() {
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState('All');
  const [skillGroup, setSkillGroup] = useState(0);
  const [introKey, setIntroKey] = useState(0);
  const archive = useMemo(() => projects.slice(3), []);
  const filteredArchive = archive.filter(item => projectFilter === 'All' || item.category === projectFilter);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: '-32% 0px -55% 0px', threshold: 0 });
    document.querySelectorAll('.cinematic section[id]').forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const close = event => { if (event.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [menuOpen]);

  useEffect(() => {
    const match = gsap.matchMedia();
    match.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo('.cin-header', { y: -25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85, ease: 'power3.out' });
        gsap.fromTo('.cin-hero-kicker, .cin-hero-copy, .cin-hero-actions, .cin-hero-meta', { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.12, delay: 0.3 });
        gsap.fromTo('.cin-portrait-stage', { x: 80, opacity: 0, rotate: 3 }, { x: 0, opacity: 1, rotate: 0, duration: 1.4, delay: 0.25, ease: 'power3.out' });
        gsap.to('.cin-hero-backword', { xPercent: -12, opacity: 0.14, ease: 'none', scrollTrigger: { trigger: '.cin-hero', start: 'top top', end: 'bottom top', scrub: 1 } });
        gsap.to('.cin-portrait-stage', { y: -85, ease: 'none', scrollTrigger: { trigger: '.cin-hero', start: 'top top', end: 'bottom top', scrub: 1.1 } });
        gsap.to('.cin-hero-halo', { x: 90, y: -55, ease: 'none', scrollTrigger: { trigger: '.cin-hero', start: 'top top', end: 'bottom top', scrub: 1 } });
        gsap.utils.toArray('[data-reveal]').forEach(element => {
          gsap.fromTo(element, { opacity: 0, y: 48, filter: 'blur(7px)' }, {
            opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, ease: 'power3.out',
            scrollTrigger: { trigger: element, start: 'top 91%', once: true }
          });
        });
        gsap.to('.cin-timeline-progress', {
          scaleY: 1, ease: 'none', transformOrigin: 'top center',
          scrollTrigger: { trigger: '.cin-timeline', start: 'top 72%', end: 'bottom 53%', scrub: true }
        });
        gsap.utils.toArray('[data-case]').forEach(element => {
          const visual = element.querySelector('.cin-project-scene');
          if (visual) gsap.fromTo(visual, { scale: 0.93, y: 50 }, {
            scale: 1, y: 0, ease: 'none', scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom 65%', scrub: 0.7 }
          });
        });
      });
      return () => ctx.revert();
    });
    return () => match.revert();
  }, []);

  const currentChapter = chapters.find(item => item.id === active) || chapters[0];

  return (
    <div className="cinematic">
      <a href="#main-content" className="cin-skip">Skip to content</a>
      <SectionProgress />
      <Header active={active} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <div className="cin-chapter-rail" aria-hidden="true"><span>{currentChapter.number}</span><span className="cin-rail-line" /><span>07</span></div>

      <main id="main-content">
        <section id="home" className="cin-hero">
          <div className="cin-hero-grid" aria-hidden="true" />
          <div className="cin-hero-halo" aria-hidden="true" />
          <div className="cin-hero-backword" aria-hidden="true">ABINESH</div>
          <div className="cin-hero-inner">
            <div className="cin-hero-content">
              <p className="cin-hero-kicker"><span className="cin-online-dot" />{profile.role} <span className="cin-kicker-separator">/</span> {profile.location}</p>
              <h1 className="cin-hero-title">
                <span className="cin-hero-small">Hello, I'm <em>Abinesh.</em></span>
                <SplitText key={'one-' + introKey} tag="span" text="BUILDING" color="#f5fff7" className="cin-headline-first" textAlign="left" splitType="chars" delay={45} duration={0.9} effect="rise" trigger="load" />
                <SplitText key={'two-' + introKey} tag="span" text="WHAT'S NEXT." color="#6fec9d" className="cin-headline-accent" textAlign="left" splitType="words" delay={120} duration={1.1} effect="wave" trigger="load" />
              </h1>
              <p className="cin-hero-copy">{profile.shortIntro}</p>
              <div className="cin-hero-actions">
                <a href="#projects" className="cin-button cin-button-primary">Explore my work <Arrow /></a>
                <a href="#about" className="cin-button cin-button-secondary">Discover my story <span aria-hidden="true">↓</span></a>
              </div>
              <div className="cin-hero-meta"><span>WEB DEVELOPMENT</span><span>ARTIFICIAL INTELLIGENCE</span><span>REAL-WORLD SYSTEMS</span></div>
            </div>
            <div className="cin-portrait-stage">
              <div className="cin-orbit orbit-a" aria-hidden="true" /><div className="cin-orbit orbit-b" aria-hidden="true" />
              <div className="cin-portrait-glow" aria-hidden="true" />
              <ProfileCard avatarUrl={profile.portrait} name={profile.name} title="Developer · AI & Web" handle="Abineshgiriraj" showUserInfo={false} theme="dark" backdropColor="#0c2516" enableTilt tiltStrength={9} parallax={7} holo={0.16} glare={0.34} enableMobileTilt={false} intro className="cin-person-card" />
              <div className="cin-portrait-sticker"><span>✦</span> OPEN TO CONNECTIONS</div>
              <span className="cin-portrait-index" aria-hidden="true">P / 001</span>
            </div>
          </div>
          <div className="cin-hero-bottom">
            <button type="button" className="cin-replay" onClick={() => setIntroKey(key => key + 1)} aria-label="Replay animated headline"><span aria-hidden="true">↻</span> REPLAY INTRO</button>
            <a href="#about" className="cin-scroll-prompt">SCROLL TO EXPLORE <span>↓</span></a>
            <span className="cin-hero-edition">PORTFOLIO / 2026</span>
          </div>
        </section>

        <div className="cin-ticker" aria-label="Areas of expertise"><SkillMarquee items={['REACT','PYTHON','ARTIFICIAL INTELLIGENCE','FULL-STACK','DJANGO','GIS','COMPUTER VISION','MYSQL','RAG','API INTEGRATION']} /></div>

        <section id="about" className="cin-section cin-about">
          <div className="cin-container">
            <SectionLabel number="01" category="THE PERSON BEHIND THE CODE" title={<>Curiosity turned <span className="cin-accent">into craft.</span></>} description="Not just what I build. Why I build it." />
            <div className="cin-about-layout">
              <div className="cin-about-statement" data-reveal>
                <span className="cin-big-mark" aria-hidden="true">“</span>
                <p>I like making complex technology feel <em>useful, understandable,</em> and genuinely human.</p>
                <span className="cin-signature">— {profile.name}</span>
              </div>
              <div className="cin-about-writing">
                {profile.about.map((paragraph, i) => <p key={paragraph} data-reveal><span className="cin-paragraph-n">0{i + 1}</span>{paragraph}</p>)}
                <div className="cin-personal-quick" data-reveal>
                  <span><b>Based in</b> {profile.location}</span>
                  <span><b>Languages</b> {languages.join(' · ')}</span>
                </div>
              </div>
            </div>
            <div className="cin-metrics">
              {highlights.map((item, i) => <div className="cin-metric" key={item.label} data-reveal><span>0{i + 1}</span><strong>{item.value}</strong><p>{item.label}</p></div>)}
            </div>
          </div>
        </section>

        <section id="experience" className="cin-section cin-experience">
          <div className="cin-container">
            <SectionLabel number="02" category="THE JOURNEY" title={<>Where learning <span className="cin-accent">became doing.</span></>} description="Real growth happens when curiosity meets responsibility." />
            <div className="cin-experience-layout">
              <div className="cin-experience-aside" data-reveal>
                <span className="cin-overline">CHAPTERS OF MY STORY</span>
                <strong>Not a straight line.<br /><span>Always forward.</span></strong>
                <p>A progression from learning how things work to building systems others rely on.</p>
                <span className="cin-experience-arrow" aria-hidden="true">↘</span>
              </div>
              <div className="cin-timeline">
                <span className="cin-timeline-track" aria-hidden="true" /><span className="cin-timeline-progress" aria-hidden="true" />
                {experience.map((job, i) => (
                  <article className="cin-timeline-entry" key={job.organization} data-reveal>
                    <span className="cin-timeline-node" aria-hidden="true" />
                    <span className="cin-timeline-date">{job.period}</span>
                    <span className="cin-timeline-kind">{job.kind} · {job.location}</span>
                    <h3>{job.role}</h3>
                    <h4>{job.organization}</h4>
                    <p>{job.summary}</p>
                    <ul>{job.details.map(item => <li key={item}>{item}</li>)}</ul>
                    <div className="cin-chip-list">{job.technologies.map(item => <span key={item}>{item}</span>)}</div>
                  </article>
                ))}
                <article className="cin-timeline-entry cin-timeline-education" data-reveal>
                  <span className="cin-timeline-node" aria-hidden="true" />
                  <span className="cin-timeline-date">{education[0].period}</span>
                  <span className="cin-timeline-kind">The foundation</span>
                  <h3>{education[0].degree}</h3>
                  <h4>{education[0].institution}</h4>
                  <p>Building the academic foundations that led to my interest in intelligent applications and full-stack engineering.</p>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="cin-section cin-projects">
          <div className="cin-container">
            <SectionLabel number="03" category="SELECTED WORK" title={<>Ideas, shipped <span className="cin-accent">into reality.</span></>} description="An intersection of useful software, intelligent systems, and continuous experimentation." />
            <div className="cin-projects-lead" data-reveal><span>FEATURED PROFESSIONAL WORK</span><span>01 — 03</span></div>
            <div className="cin-featured-list">{projects.slice(0,3).map((project,i) => <FeaturedProject project={project} index={i} key={project.title} />)}</div>

            <div className="cin-archive-head" data-reveal><div><span className="cin-overline">THE FULL COLLECTION</span><h3>More things <em>I've built.</em></h3></div><p>Every project is part of the story — professional work, personal experiments, and everything in between.</p></div>
            <div className="cin-filter-bar" role="group" aria-label="Filter project archive">
              {['All','Professional','Personal'].map(filter => (
                <button key={filter} type="button" aria-pressed={projectFilter === filter} className={projectFilter === filter ? 'is-active' : ''} onClick={() => setProjectFilter(filter)}>{filter}<span>{filter === 'All' ? archive.length : archive.filter(item => item.category === filter).length}</span></button>
              ))}
            </div>
            <div className="cin-archive-grid">{filteredArchive.map((project) => <ArchiveProject key={project.title} project={project} index={projects.indexOf(project)} />)}</div>
            <p className="cin-project-note">Workplace projects are described at a public-safe level. The visuals above are conceptual illustrations rather than screenshots of internal systems.</p>
          </div>
        </section>

        <section id="skills" className="cin-section cin-skills">
          <div className="cin-container">
            <SectionLabel number="04" category="THE TOOLKIT" title={<>Tools change. <span className="cin-accent">Curiosity stays.</span></>} description="A practical stack shaped by projects, production work, and exploration." />
            <div className="cin-skills-layout">
              <div className="cin-skill-selector" role="tablist" aria-label="Skill categories">
                {skills.map((group,i) => (
                  <button key={group.title} type="button" id={'skill-tab-' + i} role="tab" aria-selected={skillGroup === i} aria-controls="cin-skills-panel" className={skillGroup === i ? 'is-selected' : ''} onClick={() => setSkillGroup(i)}>
                    <span>{String(i+1).padStart(2,'0')}</span><strong>{group.title}</strong><Arrow />
                  </button>
                ))}
              </div>
              <div className="cin-skill-display" id="cin-skills-panel" role="tabpanel" aria-labelledby={'skill-tab-' + skillGroup} key={skillGroup}>
                <span className="cin-overline">SELECTED CAPABILITIES / {String(skillGroup+1).padStart(2,'0')}</span>
                <h3>{skills[skillGroup].title}</h3>
                <div className="cin-skill-cloud">{skills[skillGroup].items.map((item,i) => <span key={item} style={{'--chip-index':i}}>{item}</span>)}</div>
                <span className="cin-skill-watermark" aria-hidden="true">{String(skillGroup+1).padStart(2,'0')}</span>
              </div>
            </div>
            <div className="cin-strengths" data-reveal><span className="cin-overline">HOW I WORK</span>{strengths.map(item => <span key={item}>{item}</span>)}</div>
          </div>
        </section>

        <section id="beyond" className="cin-section cin-beyond">
          <div className="cin-container">
            <SectionLabel number="05" category="BEYOND THE EDITOR" title={<>Learning never <span className="cin-accent">really stops.</span></>} description="Academic foundations, research, certifications, and the habit of practicing." />
            <div className="cin-beyond-grid">
              <div className="cin-beyond-education" data-reveal>
                <span className="cin-overline">EDUCATION</span>
                {education.map(item => <article key={item.degree}><span>{item.period}</span><h3>{item.degree}</h3><p>{item.institution}</p><small>{item.detail}</small></article>)}
              </div>
              <div className="cin-beyond-research" data-reveal>
                <span className="cin-overline">RESEARCH / IEEE XPLORE</span><span className="cin-research-star" aria-hidden="true">✳</span>
                {publications.map(item => <div key={item.title}><h3>{item.title}</h3><p>{item.description}</p><span>{item.venue} · {item.year}</span><LinkOut href={item.url} className="cin-plain-link">Read the publication</LinkOut></div>)}
              </div>
            </div>
            <div className="cin-secondary-head" data-reveal><span className="cin-overline">CONTINUOUS LEARNING</span><h3>Certifications <em>&amp; coursework.</em></h3></div>
            <div className="cin-cert-grid">{certifications.map((cert,i) => <article className="cin-cert" key={cert.title} data-reveal><span>{String(i+1).padStart(2,'0')}</span><div><h4>{cert.title}</h4><p>{cert.issuer}</p></div><i aria-hidden="true">✳</i></article>)}</div>
            <div className="cin-secondary-head cin-coding-heading" data-reveal><span className="cin-overline">PRACTICE &amp; PROGRESS</span><h3>Problem solving <em>by doing.</em></h3></div>
            <div className="cin-coding-grid">{codingProfiles.map(site => <LinkOut href={site.url} className="cin-coding-card" key={site.name}><span>{site.name}</span><strong><CountNumber text={site.count} /></strong><small>Problems solved · résumé figures</small><span className="cin-coding-arrow">View profile ↗</span></LinkOut>)}</div>
            <p className="cin-data-note">Coding totals reflect an earlier résumé, not live platform statistics. Please verify certificate details before publishing.</p>
          </div>
        </section>

        <section id="contact" className="cin-section cin-contact">
          <div className="cin-contact-light" aria-hidden="true" />
          <div className="cin-container">
            <div className="cin-contact-heading" data-reveal><span className="cin-section-index">06 <span className="tiny-dash" /> THE NEXT CHAPTER</span><p>HAVE AN IDEA?</p><h2>LET'S MAKE <span>IT REAL.</span></h2></div>
            <div className="cin-contact-layout">
              <div data-reveal><p className="cin-contact-lede">Whether it's a collaboration, a role, or a conversation about building better software — I'd love to connect.</p><a className="cin-contact-email" href={'mailto:' + profile.email}>{profile.email}<Arrow /></a>
                <div className="cin-contact-links"><LinkOut href={profile.github}>GitHub</LinkOut><LinkOut href={profile.linkedin}>LinkedIn</LinkOut></div>
              </div>
              <div className="cin-contact-card" data-reveal><span>01 / HELLO, WORLD.</span><p>Good software starts with a good conversation.</p><ResumeTicket resumeUrl={profile.resumeUrl} email={profile.email} /><div className="cin-contact-heart"><PulseAppreciation /></div></div>
            </div>
          </div>
          <div className="cin-contact-outline" aria-hidden="true">LET'S CONNECT</div>
        </section>
      </main>
      <footer className="cin-footer"><div><a href="#home">ABINESH<span>.</span></a><p>Built with React · Designed with intention</p></div><span>© {new Date().getFullYear()} {profile.name}</span><a href="#home">BACK TO TOP ↑</a></footer>
    </div>
  );
}

export default App;
