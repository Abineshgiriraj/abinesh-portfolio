import { useState } from 'react';
import {
  profile, highlights, experience, projects, skills, education,
  publications, certifications, codingProfiles, strengths, languages,
} from './data/portfolio';
import SplitText from './components/animations/SplitText';
import ProfileCard from './components/animations/ProfileCard';
import EmeraldWaves from './components/animations/EmeraldWaves';
import SpotlightCard from './components/animations/SpotlightCard';
import AnimatedContent from './components/animations/AnimatedContent';
import TechText from './components/animations/TechText';
import { Reveal, CursorGlow, CountNumber, SkillMarquee, ResumeTicket, PulseAppreciation, SectionProgress } from './components/animations/MotionExtras';
import './App.css';

const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

function SectionIntro({ index, eyebrow, title, description }) {
  return (
    <Reveal className="section-intro">
      <p className="section-label">{index} / {eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </Reveal>
  );
}

function ExternalLink({ href, children, className = '' }) {
  if (!href) return null;
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}

function ProjectCard({ project, number }) {
  return (
    <SpotlightCard className="project-card complete-project-card" theme="dark" spotlightColor="#4ade80" intensity={0.12} borderGlow={0.8} spotlightSize={320} role="article">
      <div className="project-card-header">
        <span className="project-number">{String(number).padStart(2, '0')}</span>
        <span className="project-kind">{project.category}</span>
      </div>
      <p className="project-category">{project.type}</p>
      <h3>{project.title}</h3>
      <p className="project-summary">{project.description}</p>
      <h4>Key contributions</h4>
      <ul className="contributions">
        {project.contributions.map((item) => <li key={item}>{item}</li>)}
      </ul>
      <div className="project-technologies">
        {project.technologies.map((item) => <span key={item}>{item}</span>)}
      </div>
      {(project.github || project.demo) && (
        <div className="project-links">
          <ExternalLink href={project.github}>GitHub</ExternalLink>
          <ExternalLink href={project.demo}>Live project</ExternalLink>
        </div>
      )}
      {project.category === 'Professional' && (
        <p className="project-confidential">Professional work · Public overview only</p>
      )}
    </SpotlightCard>
  );
}

function App() {
  const [projectFilter, setProjectFilter] = useState('All');
  const [animationKey, setAnimationKey] = useState(0);
  const filteredProjects = projectFilter === 'All'
    ? projects
    : projects.filter((project) => project.category === projectFilter);

  return (
    <div className="portfolio">
      <SectionProgress />
      <CursorGlow />
      <a className="skip-link" href="#main-content">Skip to content</a>

      <header className="navbar" id="home">
        <a className="logo" href="#home" aria-label="Abinesh portfolio homepage">
          <span className="logo-fallback">ABINESH<span>.</span></span>
          <TechText text="ABINESH." fontSize={31} fontWeight={800} color="#e9fff0" accentColor="#4ade80" intro="none" guides={false} draggable={false} selection={false} specks={8} className="navbar-tech-text" />
        </a>
        <nav aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>
        <a className="nav-contact" href={'mailto:' + profile.email}>Let's talk ↗</a>
      </header>

      <main id="main-content">
        <section className="hero motion-hero" aria-labelledby="hero-title">
          <EmeraldWaves />
          <div className="hero-content motion-hero-content">
            <p className="eyebrow"><span className="status-dot" aria-hidden="true" />{profile.role.toUpperCase()}</p>
            <p className="hero-overline">Hello, I'm {profile.name}.</p>
            <h1 id="hero-title" className="motion-headline">
              <SplitText
                key={'headline-one-' + animationKey}
                text="Building software."
                tag="span"
                className="headline-line"
                color="#f4fcf7"
                splitType="words"
                delay={110}
                duration={0.9}
                effect="rise"
                trigger="load"
                textAlign="left"
              />
              <br />
              <SplitText
                key={'headline-two-' + animationKey}
                text="Solving real problems."
                tag="span"
                className="headline-line"
                color="#4ade80"
                splitType="words"
                delay={115}
                duration={1}
                effect="rise"
                trigger="load"
                textAlign="left"
              />
            </h1>
            <p className="hero-description">{profile.shortIntro}</p>
            <p className="hero-current"><span className="hero-current-dot" aria-hidden="true" />Currently working at <strong>Ascent E-Digit Solutions</strong></p>
            <div className="hero-actions">
              <a className="btn-primary" href="#projects">Explore my work ↗</a>
              <a className="btn-secondary" href="#about">My story</a>
              <button className="btn-secondary motion-replay-button" type="button" onClick={() => setAnimationKey(value => value + 1)} aria-label="Replay headline animation">↻ Replay intro</button>
            </div>
            <div className="hero-socials">
              <ExternalLink href={profile.github}>GitHub</ExternalLink>
              <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
              <a href={'mailto:' + profile.email}>Email ↗</a>
              {profile.resumeUrl && <a href={profile.resumeUrl} download>Download résumé ↓</a>}
            </div>
          </div>
          <div className="hero-visual motion-profile-wrap">
            <div className="portrait-orbit" aria-hidden="true" />
            <ProfileCard
              avatarUrl={profile.portrait}
              name={profile.name}
              title="Software Developer · AI & Web"
              handle="Abineshgiriraj"
              showUserInfo={false}
              theme="dark"
              backdropColor="#102017"
              holo={0.18}
              glare={0.25}
              enableTilt
              tiltStrength={5}
              parallax={3}
              enableMobileTilt={false}
              intro={false}
              className="emerald-profile-card"
            />
            <div className="portrait-tag">Code <span>×</span> Intelligence <span>×</span> Impact</div>
          </div>
        </section>

        <section className="highlights-section" aria-label="Professional highlights">
          <div className="highlights-grid">
            {highlights.map((item, index) => (
              <Reveal key={item.label} className="highlight" delay={index * 90}>
                <strong><CountNumber text={item.value} /></strong><span>{item.label}</span>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section" id="about">
          <SectionIntro index="01" eyebrow="ABOUT ME" title="The story behind the code." description="Curious about how things work. Motivated by building solutions that matter." />
          <div className="about-grid">
            <AnimatedContent className="about-copy" distance={30} duration={0.9} threshold={0.08} initialOpacity={0.5}>
              {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </AnimatedContent>
            <Reveal className="about-aside" delay={110}>
              <p className="small-label">A LITTLE MORE ABOUT ME</p>
              <h3>What drives me</h3>
              <div className="tag-cloud">{strengths.map((item) => <span key={item}>{item}</span>)}</div>
              <p className="small-label aside-label">LANGUAGES</p>
              <p>{languages.join(' · ')}</p>
              <p className="small-label aside-label">BASED IN</p>
              <p>{profile.location}</p>
            </Reveal>
          </div>
        </section>

        <section className="section" id="experience">
          <SectionIntro index="02" eyebrow="EXPERIENCE" title="From learning to shipping." description="My professional experience and the work that shaped how I build software." />
          <div className="experience-list">
            {experience.map((job) => (
              <Reveal className="experience-card" key={job.organization}>
                <div className="experience-meta">
                  <span className="experience-badge">{job.kind}</span>
                  <span>{job.period}</span><span>{job.location}</span>
                </div>
                <div>
                  <h3>{job.role}</h3>
                  <p className="experience-company">{job.organization}</p>
                  <p>{job.summary}</p>
                  <ul className="detail-list">{job.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                  <div className="tag-cloud compact">{job.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <SectionIntro index="03" eyebrow="PROJECTS" title="Work I'm proud of." description="Professional contributions and personal experiments across full-stack development, AI, security, and data." />
          <div className="project-filters" role="group" aria-label="Filter projects">
            {['All', 'Professional', 'Personal'].map((filter) => (
              <button key={filter} type="button" aria-pressed={projectFilter === filter} className={projectFilter === filter ? 'filter-active' : ''} onClick={() => setProjectFilter(filter)}>
                {filter} <span>{filter === 'All' ? projects.length : projects.filter((item) => item.category === filter).length}</span>
              </button>
            ))}
          </div>
          <div className="project-grid">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.title} project={project} number={projects.indexOf(project) + 1} />
            ))}
          </div>
          <p className="section-note">Some workplace projects are confidential, so I've described my contributions without linking to private code or internal deployments.</p>
        </section>

        <section className="section" id="skills">
          <SectionIntro index="04" eyebrow="SKILLS" title="My technical toolkit." description="Technologies I've used across professional assignments, internships, academic work, and personal projects." />
          <div className="skill-grid">
            {skills.map((group) => (
              <Reveal className="skill-card" key={group.title}>
                <h3>{group.title}</h3>
                <div className="tag-cloud">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
              </Reveal>
            ))}
          </div>
          <SkillMarquee items={skills.flatMap(group => group.items)} />
        </section>

        <section className="section" id="education">
          <SectionIntro index="05" eyebrow="EDUCATION" title="Where it began." />
          <div className="education-list">
            {education.map((item) => (
              <Reveal className="education-card" key={item.degree}>
                <div><span className="journey-date">{item.period}</span><h3>{item.degree}</h3><p>{item.institution}</p></div>
                <span className="education-detail">{item.detail}</span>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section" id="research">
          <SectionIntro index="06" eyebrow="RESEARCH" title="Making communication more accessible." />
          {publications.map((paper) => (
            <article className="publication-card" key={paper.title}>
              <p className="small-label">{paper.venue} · {paper.year}</p>
              <h3>{paper.title}</h3>
              <p>{paper.description}</p>
              <ExternalLink href={paper.url} className="text-link">View publication</ExternalLink>
            </article>
          ))}
        </section>

        <section className="section" id="certifications">
          <SectionIntro index="07" eyebrow="CERTIFICATIONS" title="Always learning." />
          <div className="cert-grid">
            {certifications.map((cert) => (
              <Reveal className="cert-card" key={cert.title}>
                <span aria-hidden="true" className="cert-icon">✳</span>
                <div><h3>{cert.title}</h3><p>{cert.issuer}</p></div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section" id="coding">
          <SectionIntro index="08" eyebrow="CODING & PROBLEM SOLVING" title="Practice makes progress." description="Competitive programming and problem-solving platforms I've used along the way." />
          <div className="coding-grid">
            {codingProfiles.map((site) => (
              <Reveal className="coding-card" key={site.name}>
                <span className="small-label">{site.name}</span>
                <strong><CountNumber text={site.count} /></strong>
                <p>Problems solved</p>
                <ExternalLink href={site.url} className="text-link">View profile</ExternalLink>
              </Reveal>
            ))}
          </div>
          <p className="section-note">Counts are from my earlier résumé and are not live totals.</p>
        </section>

        <section className="section contact-section" id="contact">
          <SectionIntro index="09" eyebrow="CONTACT" title="Let's build something meaningful." description="Have an opportunity, a collaboration idea, or a question about my work? I'd love to hear from you." />
          <div className="contact-actions">
            <a className="btn-primary" href={'mailto:' + profile.email}>Send me an email ↗</a>
            <ExternalLink href={profile.linkedin} className="btn-secondary">Connect on LinkedIn</ExternalLink>
            <ExternalLink href={profile.github} className="btn-secondary">Explore GitHub</ExternalLink>
          </div>
          <p className="contact-email">{profile.email}</p>
          <ResumeTicket resumeUrl={profile.resumeUrl} email={profile.email} />
          <div className="appreciation-row"><PulseAppreciation /></div>
        </section>
      </main>
      <footer className="footer">
        <span>© {new Date().getFullYear()} Abinesh G</span>
        <span>Built with React · Content-first, design in progress</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
