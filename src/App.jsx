
import './App.css';

const skills = [
  'React.js',
  'JavaScript',
  'Python',
  'PHP',
  'Django',
  'MySQL',
  'AI / ML',
];

const projects = [
  {
    number: '01',
    name: 'SkyPad IDE',
    category: 'Full Stack Development',
    description:
      'A collaborative coding platform for real-time editing, debugging, and programming practice.',
  },
  {
    number: '02',
    name: 'Vehicle Tracking & GIS',
    category: 'Professional Project',
    description:
      'Vehicle monitoring and analytics with GPS telemetry, interactive maps, and trip history.',
  },
  {
    number: '03',
    name: 'CCTV AI Detection',
    category: 'AI / Computer Vision',
    description:
      'Video analytics and event detection using computer vision for monitoring applications.',
  },
];

function App() {
  return (
    <div className="portfolio">
      <header className="navbar">
        <a className="logo" href="#home">
          ABINESH<span>.</span>
        </a>

        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#journey">Journey</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content hero-entrance">
            <p className="eyebrow"><span className="status-dot" aria-hidden="true"></span>JUNIOR SOFTWARE DEVELOPER</p>
            <p className="hero-overline">Hi, I'm Abinesh G.</p>

            <h1>
              From curiosity
              <br />
              to <span>real-world impact.</span>
            </h1>

            <p className="hero-description">
              I turn ideas into working software. With a foundation in
              Artificial Intelligence and Data Science, I build web applications,
              APIs, intelligent systems, and practical solutions to real problems.
            </p>

            <p className="hero-current">
              <span className="hero-current-dot" aria-hidden="true"></span>
              Currently building at <strong>Ascent E-Digit Solutions</strong>
            </p>

            <div className="hero-actions">
              <a className="btn-primary" href="#journey">Explore My Journey ↗</a>
              <a className="btn-secondary" href="#projects">See My Work</a>
            </div>
            <div className="hero-socials" aria-label="Social links">
              <a href="https://github.com/Abineshgiriraj" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/abinesh-giriraj-429279265/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <a href="mailto:05abinesh06@gmail.com">Email ↗</a>
            </div>
          </div>

          <div className="hero-visual hero-portrait-wrap">
            <div className="portrait-orbit" aria-hidden="true"></div>
            <figure className="portrait-frame">
              <img
                className="profile-photo"
                src="/Profile.png"
                alt="Portrait of Abinesh G"
                fetchPriority="high"
              />
              <figcaption className="portrait-caption">
                <span>ABINESH G</span>
                <span>DEVELOPER / PROBLEM SOLVER</span>
              </figcaption>
            </figure>
            <div className="portrait-tag">Code <span>×</span> Intelligence <span>×</span> Impact</div>
          </div>
        </section>

        <section className="section" id="about">
          <p className="section-label">01 / ABOUT</p>
          <h2>Engineering meets curiosity.</h2>
          <p className="section-description">
            My interest in technology began with learning how code can solve
            everyday challenges. Studying Artificial Intelligence and Data
            Science gave me the foundation to experiment, build and keep learning.
            Today, I apply that curiosity to real applications involving web
            development, databases, APIs, AI and GIS.
          </p>

          <div className="skills">
            {skills.map((skill) => (
              <span className="skill" key={skill}>{skill}</span>
            ))}
          </div>
        </section>

        <section className="section journey-section" id="journey">
          <p className="section-label">02 / MY JOURNEY</p>
          <h2>Learning. Building. Growing.</h2>
          <p className="section-description">
            Every stage taught me something different: the fundamentals,
            how to experiment, and how to deliver software that people use.
          </p>

          <div className="journey-list">
            <article className="journey-item">
              <span className="journey-date">2022 — 2026</span>
              <div>
                <p className="journey-type">THE FOUNDATION</p>
                <h3>B.Tech in Artificial Intelligence &amp; Data Science</h3>
                <p>At KIT, I developed my programming foundations and explored
                  how data, algorithms, and software work together.</p>
              </div>
            </article>
            <article className="journey-item">
              <span className="journey-date">JULY 2024</span>
              <div>
                <p className="journey-type">FIRST INDUSTRY EXPOSURE</p>
                <h3>AI with Python Intern · Live Stream Technologies</h3>
                <p>I worked with Python-based AI models and gained exposure
                  to image processing, chatbots, and prediction systems.</p>
              </div>
            </article>
            <article className="journey-item">
              <span className="journey-date">MAY 2026 — PRESENT</span>
              <div>
                <p className="journey-type">BUILDING FOR REAL USERS</p>
                <h3>Junior Software Developer · Ascent E-Digit Solutions</h3>
                <p>I'm contributing to applications involving CCTV video analytics,
                  vehicle tracking and GIS, APIs, reporting, and AI-powered solutions.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="section" id="projects">
          <p className="section-label">03 / SELECTED WORK</p>
          <h2>Things I've built.</h2>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <span className="project-number">{project.number}</span>
                <p className="project-category">{project.category}</p>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <p className="section-label">04 / CONTACT</p>
          <h2>Let's build something meaningful.</h2>
          <p className="section-description">
            Interested in collaborating or discussing an opportunity?
            I'd love to connect.
          </p>
          <a className="btn-primary" href="mailto:05abinesh06@gmail.com">
            Get in Touch ↗
          </a>
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Abinesh G</span>
        <span>Designed & built with React</span>
      </footer>
    </div>
  );
}

export default App;
