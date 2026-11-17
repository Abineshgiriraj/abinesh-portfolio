import { useCallback, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  profile, highlights, experience, skills, education,
  publications, certifications, codingProfiles, strengths, languages
} from '../data/portfolio';
import SplitText from './animations/SplitText';
import ProfileCard from './animations/ProfileCard';
import { SkillMarquee, CountNumber, ResumeTicket, PulseAppreciation, SectionProgress } from './animations/MotionExtras';
import IntroLoader from './IntroLoader';
import ProjectGallery from './ProjectGallery';
import ContactForm from './ContactForm';
import PortfolioGlowCursor from './PortfolioGlowCursor';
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

function Header({ active, menuOpen, setMenuOpen }) {
  return (
    <header className="cin-header">
      <a className="cin-brand" href="#home" aria-label="AG.Dev home" onClick={() => setMenuOpen(false)}>
        <span className="cin-brand-name">AG<span>.Dev</span></span>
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
  const [skillGroup, setSkillGroup] = useState(0);
  const [introKey, setIntroKey] = useState(0);
  const [introDone, setIntroDone] = useState(false);
  const finishIntro = useCallback(() => setIntroDone(true), []);

  useEffect(() => {
    if (!introDone) return undefined;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: '-32% 0px -55% 0px', threshold: 0 });
    document.querySelectorAll('.cinematic section[id]').forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, [introDone]);

  useEffect(() => {
    if (!menuOpen) return;
    const close = event => { if (event.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [menuOpen]);

  useEffect(() => {
    if (!introDone) return undefined;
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
  }, [introDone]);

  const currentChapter = chapters.find(item => item.id === active) || chapters[0];

  return (
    <div className="cinematic">
      {!introDone && <IntroLoader onFinish={finishIntro} />}
      <a href="#main-content" className="cin-skip">Skip to content</a>
      <SectionProgress />
      {introDone && <PortfolioGlowCursor />}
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
                <p>I enjoy figuring out how things work, <em>solving problems along the way,</em> and turning ideas into something people can actually use.</p>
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
                {experience.map((job) => (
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
            <ProjectGallery />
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
            <div className="cin-contact-redesign">
              <div className="cin-contact-overview" data-reveal>
                <p className="cin-contact-lede">Have an idea, an opportunity, or a question about my work? Leave your details below — I'd love to connect.</p>
                <a className="cin-contact-email" href={'mailto:' + profile.email}>{profile.email}<Arrow /></a>
                <div className="cin-contact-links"><LinkOut href={profile.github}>GitHub</LinkOut><LinkOut href={profile.linkedin}>LinkedIn</LinkOut></div>
              </div>
              <ContactForm destination={profile.email} />
            </div>
            <div className="cin-resume-band">
              <div>
                <span className="cin-overline">YOUR COPY / MY JOURNEY</span>
                <h3>Take my experience <em>with you.</em></h3>
                <p>Explore my experience, projects, and skills in the downloadable résumé.</p>
              </div>
              <div className="cin-resume-interaction">
                <ResumeTicket resumeUrl={profile.resumeUrl} email={profile.email} />
                <a className="cin-resume-direct" href={profile.resumeUrl} download="Abinesh_G_Resume.pdf">Download résumé PDF ↗</a>
              </div>
            </div>
            <div className="cin-contact-heart"><PulseAppreciation /></div>
          </div>
          <div className="cin-contact-outline" aria-hidden="true">LET'S CONNECT</div>
        </section>
      </main>
      <footer className="cin-footer"><div><a href="#home" className="cin-footer-brand">AG<span>.Dev</span></a><p>Built with React · Designed with intention</p></div><span>© {new Date().getFullYear()} {profile.name}</span><a href="#home">BACK TO TOP ↑</a></footer>
    </div>
  );
}

export default App;
