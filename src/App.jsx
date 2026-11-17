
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
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">
              <span className="status-dot"></span>
              JUNIOR SOFTWARE DEVELOPER
            </p>

            <h1>
              Building software.
              <br />
              <span>Solving real problems.</span>
            </h1>

            <p className="hero-description">
              Hey, I'm Abinesh G. I develop web applications,
              intelligent AI solutions, and data-driven systems
              that solve real-world challenges.
            </p>

            <div className="hero-actions">
              <a className="btn-primary" href="#projects">
                Explore My Work ↗
              </a>
              <a className="btn-secondary" href="#contact">
                Let's Connect
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow"></div>
            <div className="developer-card">
              <div className="card-top">
                <span className="card-dots">● ● ●</span>
                <span>developer.profile</span>
              </div>
              <div className="code-content">
                <p><span className="code-purple">const</span> developer = {'{'}</p>
                <p>&nbsp;&nbsp;name: <span className="code-green">"Abinesh G"</span>,</p>
                <p>&nbsp;&nbsp;role: <span className="code-green">"Software Developer"</span>,</p>
                <p>&nbsp;&nbsp;focus: [</p>
                <p>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-green">"Web Development"</span>,</p>
                <p>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-green">"AI / ML"</span>,</p>
                <p>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-green">"Problem Solving"</span></p>
                <p>&nbsp;&nbsp;]</p>
                <p>{'};'}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <p className="section-label">01 / ABOUT</p>
          <h2>Engineering meets curiosity.</h2>
          <p className="section-description">
            I'm a software developer with a background in Artificial
            Intelligence and Data Science. My work spans web
            development, APIs, databases, GIS, and intelligent
            applications.
          </p>

          <div className="skills">
            {skills.map((skill) => (
              <span className="skill" key={skill}>{skill}</span>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <p className="section-label">02 / SELECTED WORK</p>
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
          <p className="section-label">03 / CONTACT</p>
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
