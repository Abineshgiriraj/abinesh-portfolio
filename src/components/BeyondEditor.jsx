import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { education, publications, certifications, codingProfiles, codolioUrl } from '../data/portfolio';
import { CountNumber } from './animations/MotionExtras';
import './BeyondEditor.css';

gsap.registerPlugin(ScrollTrigger);

const pad = value => String(value).padStart(2, '0');

export default function BeyondEditor() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return undefined;

    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const context = gsap.context(() => {
        gsap.fromTo('.be-intro-index, .be-intro-kicker', {
          y: 22, opacity: 0
        }, {
          y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: '.be-intro', start: 'top 82%', once: true }
        });

        gsap.fromTo('.be-title-line', {
          yPercent: 70, opacity: 0
        }, {
          yPercent: 0, opacity: 1, duration: 1.15, stagger: 0.16,
          ease: 'power4.out', scrollTrigger: { trigger: '.be-intro', start: 'top 80%', once: true }
        });

        gsap.fromTo('.be-intro-description', { y: 30, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.9, delay: 0.28, ease: 'power3.out',
          scrollTrigger: { trigger: '.be-intro', start: 'top 78%', once: true }
        });

        gsap.fromTo('.be-orbit-art', { scale: 0.78, rotate: -22, opacity: 0 }, {
          scale: 1, rotate: 0, opacity: 1, duration: 1.5, ease: 'back.out(1.2)',
          scrollTrigger: { trigger: '.be-intro', start: 'top 78%', once: true }
        });

        gsap.fromTo('.be-education-panel', { x: -52, opacity: 0 }, {
          x: 0, opacity: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: '.be-story-grid', start: 'top 83%', once: true }
        });
        gsap.fromTo('.be-research-panel', { x: 52, opacity: 0, scale: 0.95 }, {
          x: 0, opacity: 1, scale: 1, duration: 1, delay: 0.14, ease: 'power3.out',
          scrollTrigger: { trigger: '.be-story-grid', start: 'top 83%', once: true }
        });

        gsap.fromTo('.be-path-fill', { scaleY: 0 }, {
          scaleY: 1, ease: 'none', transformOrigin: 'top center',
          scrollTrigger: { trigger: '.be-education-track', start: 'top 75%', end: 'bottom 63%', scrub: 1 }
        });
        gsap.utils.toArray('.be-education-entry').forEach((entry, index) => {
          gsap.fromTo(entry, { opacity: 0, x: -24 }, {
            opacity: 1, x: 0, duration: 0.7, delay: index * 0.06, ease: 'power2.out',
            scrollTrigger: { trigger: entry, start: 'top 91%', once: true }
          });
        });

        gsap.fromTo('.be-cert-title', { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.85, ease: 'power3.out', stagger: 0.1,
          scrollTrigger: { trigger: '.be-certifications', start: 'top 81%', once: true }
        });
        gsap.fromTo('.be-cert-card', { y: 55, opacity: 0, scale: 0.93, rotateX: -10 }, {
          y: 0, opacity: 1, scale: 1, rotateX: 0, duration: 0.85, stagger: { each: 0.085, from: 'start' },
          ease: 'power3.out', scrollTrigger: { trigger: '.be-cert-grid', start: 'top 86%', once: true }
        });
        gsap.fromTo('.be-coding-title', { y: 45, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: '.be-coding', start: 'top 82%', once: true }
        });
        gsap.fromTo('.be-coding-card', { y: 64, opacity: 0, scale: 0.92 }, {
          y: 0, opacity: 1, scale: 1, duration: 0.95, stagger: 0.14, ease: 'power3.out',
          scrollTrigger: { trigger: '.be-coding-grid', start: 'top 90%', once: true }
        });
        gsap.fromTo('.be-hackathon-title', { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.85, ease: 'power3.out',
          scrollTrigger: { trigger: '.be-hackathons', start: 'top 82%', once: true }
        });
        gsap.fromTo('.be-hackathon-card', { y: 45, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.85, stagger: 0.12, ease: 'power3.out', clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.be-hackathon-grid', start: 'top 90%', once: true }
        });
        gsap.fromTo('.be-endnote', { y: 25, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.85, ease: 'power3.out',
          scrollTrigger: { trigger: '.be-endnote', start: 'top 92%', once: true }
        });

        gsap.to('.be-orbit-art', {
          y: -45, rotate: 18, ease: 'none',
          scrollTrigger: { trigger: '.be-intro', start: 'top bottom', end: 'bottom top', scrub: 1.1 }
        });
      }, root);
      return () => context.revert();
    });

    return () => media.revert();
  }, []);

  return (
    <section id="beyond" className="cin-section be-section" ref={sectionRef} aria-labelledby="be-heading">
      <div className="be-ambient-grid" aria-hidden="true" />
      <div className="be-floating-words" aria-hidden="true">ALWAYS LEARNING — ALWAYS BUILDING</div>
      <div className="cin-container be-container">
        <div className="be-intro">
          <div className="be-intro-copy">
            <p className="be-intro-index"><span>05</span><i /> BEYOND THE EDITOR</p>
            <p className="be-intro-kicker">MY JOURNEY DOESN'T STOP AT THE KEYBOARD</p>
            <h2 id="be-heading">
              <span className="be-title-clip"><span className="be-title-line">LEARNING</span></span>
              <span className="be-title-clip"><span className="be-title-line be-highlight">NEVER STOPS<span className="be-title-period">.</span></span></span>
            </h2>
            <p className="be-intro-description">The classes, research, courses, and coding challenges that continue to shape the developer I am becoming.</p>
          </div>
          <div className="be-orbit-art" aria-hidden="true">
            <div className="be-orbit be-orbit-outer"><i/><i/><i/></div>
            <div className="be-orbit be-orbit-middle"><i/><i/></div>
            <div className="be-orbit be-orbit-inner"/>
            <div className="be-orbit-core"><span>∞</span><small>LEARN / BUILD</small></div>
            <div className="be-orbit-marker marker-a">RESEARCH</div>
            <div className="be-orbit-marker marker-b">PRACTICE</div>
            <div className="be-orbit-marker marker-c">GROWTH</div>
          </div>
        </div>

        <div className="be-story-grid">
          <div className="be-education-panel">
            <div className="be-panel-heading"><span>01 / THE FOUNDATION</span><span className="be-panel-dash" /></div>
            <h3>Where it <em>all started.</em></h3>
            <div className="be-education-track">
              <div className="be-track-base" aria-hidden="true"><div className="be-path-fill" /></div>
              {education.map((item, index) => (
                <article className="be-education-entry" key={item.degree}>
                  <div className="be-entry-dot" aria-hidden="true"><span>{pad(index + 1)}</span></div>
                  <span className="be-education-period">{item.period}</span>
                  <h4>{item.degree}</h4>
                  <p>{item.institution}</p>
                  <span className="be-education-detail">{item.detail}</span>
                </article>
              ))}
            </div>
            <div className="be-panel-bottom">FOUNDATIONS → EXPLORATION → PRACTICE <span aria-hidden="true">↗</span></div>
          </div>

          <div className="be-research-panel">
            <div className="be-panel-heading"><span>02 / RESEARCH & IDEAS</span><span className="be-panel-dash" /></div>
            <div className="be-research-art" aria-hidden="true">
              <div className="be-research-signal signal-one"/>
              <div className="be-research-signal signal-two"/>
              <div className="be-research-network">
                <span className="be-research-dot dot-one" /><span className="be-research-dot dot-two" />
                <span className="be-research-dot dot-three" /><span className="be-research-dot dot-four" />
                <span className="be-research-dot dot-five" />
              </div>
              <div className="be-research-symbol">✳</div>
              <span className="be-research-art-label">HUMAN CONNECTION × TECHNOLOGY</span>
            </div>
            {publications.map(paper => (
              <div className="be-research-info" key={paper.title}>
                <span className="be-research-venue">{paper.venue} / {paper.year}</span>
                <h3>{paper.title}</h3>
                <p>{paper.description}</p>
                {paper.url && <a href={paper.url} className="be-publication-link" target="_blank" rel="noopener noreferrer">Explore publication <span aria-hidden="true">↗</span></a>}
              </div>
            ))}
          </div>
        </div>

        <div className="be-certifications">
          <div className="be-heading-block be-cert-title">
            <p className="be-section-label"><span>03</span> / CONTINUOUS LEARNING</p>
            <h3>Curiosity, <em>certified.</em></h3>
            <p>Courses and certifications that helped me explore new tools and strengthen my foundations.</p>
          </div>
          <div className="be-cert-grid">
            {certifications.map((cert, index) => (
              <article key={cert.title} className="be-cert-card">
                <span className="be-cert-number">{pad(index + 1)} <span aria-hidden="true">↗</span></span>
                <span className="be-cert-spark" aria-hidden="true">✳</span>
                <div>
                  <h4>{cert.title}</h4>
                  <p>{cert.issuer}</p>
                </div>
                <span className="be-cert-underline" aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>

        <div className="be-coding">
          <div className="be-heading-block be-coding-title">
            <p className="be-section-label"><span>04</span> / CODING CHALLENGES &amp; HACKATHONS</p>
            <h3>One problem <em>at a time.</em></h3>
            <p>From consistent coding practice to time-bound hackathons, every challenge is an opportunity to learn, build and improve.</p>
          </div>
          <a className="be-codolio-banner" href={codolioUrl} target="_blank" rel="noopener noreferrer">
            <div className="be-codolio-copy">
              <span className="be-section-label">MY CODING JOURNEY</span>
              <strong><CountNumber text={String(codingProfiles.reduce((sum, site) => sum + Number(site.count), 0))} /></strong>
              <span>Problems solved across {codingProfiles.length} platforms</span>
            </div>
            <span className="be-codolio-link">VIEW CODOLIO PROFILE <i aria-hidden="true">↗</i></span>
          </a>
          <div className="be-coding-grid">
            {codingProfiles.map(site => (
              <a href={site.url} key={site.name} className="be-coding-card" target="_blank" rel="noopener noreferrer" aria-label={'View '+site.name+' coding profile'}>
                <span className="be-coding-platform"><span className="be-coding-symbol" aria-hidden="true">{site.symbol}</span>{site.name}</span>
                <strong><CountNumber text={site.count} /></strong>
                <span className="be-coding-subline">Problems solved</span>
                <span className="be-coding-explore">VIEW PROFILE <i aria-hidden="true">↗</i></span>
                <span className="be-coding-pulse" aria-hidden="true"/>
              </a>
            ))}
          </div>

        <div className="be-hackathons">
          <div className="be-heading-block be-hackathon-title">
            <p className="be-section-label">BEYOND INDIVIDUAL PRACTICE</p>
            <h3>Ideas against <em>the clock.</em></h3>
            <p>Three time-bound hackathon experiences, each an opportunity to explore ideas and practice problem-solving under pressure.</p>
          </div>
          <div className="be-hackathon-grid">
            {[{ count: '3', label: 'Hackathons participated in', symbol: '✳', detail: 'Hands-on challenges' }, { count: '2', label: '24-hour hackathons', symbol: '24', detail: '24 hours per event' }, { count: '1', label: '36-hour hackathon', symbol: '36', detail: '36-hour challenge' }].map(item => (
              <article className="be-coding-card be-hackathon-card" key={item.label}>
                <span className="be-coding-platform"><span className="be-coding-symbol" aria-hidden="true">{item.symbol}</span>{item.label}</span>
                <strong><CountNumber text={item.count} /></strong>
                <span className="be-coding-subline">{item.detail}</span>
                <span className="be-coding-pulse" aria-hidden="true" />
              </article>
            ))}
          </div>
          <p className="be-hackathon-total"><strong>84 hours</strong> of combined hackathon event duration <span aria-hidden="true">✳</span></p>
        </div>
        </div>

        <div className="be-endnote">
          <span aria-hidden="true">✳</span>
          <p>There's always something new to learn — and something better to build.</p>
        </div>
        <p className="be-verification-note">Problem counts are manually updated and may differ from live platform totals.</p>
      </div>
    </section>
  );
}
