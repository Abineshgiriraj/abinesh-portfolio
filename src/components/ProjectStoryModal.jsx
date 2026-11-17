import { useEffect, useRef } from 'react';
import ProjectVisual from './ProjectVisuals';
import './ProjectStoryModal.css';

export default function ProjectStoryModal({ project, index, count, onClose, onChange }) {
  const ref = useRef(null);
  const titleRef = useRef(null);
  const opener = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    opener.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    if (!dialog) return;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    const keyDown = (event) => {
      if (event.key === 'ArrowRight') { event.preventDefault(); onChange(1); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); onChange(-1); }
    };
    dialog.addEventListener('keydown', keyDown);
    return () => {
      dialog.removeEventListener('keydown', keyDown);
      document.body.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
      if (opener.current && document.contains(opener.current)) opener.current.focus();
    };
    // Intentionally mount once per modal opening; arrow handler is routed via ref below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep navigation current without remounting the open modal.
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const handler = (event) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        onChangeRef.current(event.key === 'ArrowRight' ? 1 : -1);
      }
    };
    dialog.addEventListener('keydown', handler);
    return () => dialog.removeEventListener('keydown', handler);
  }, []);

  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true });
  }, [index]);

  return (
    <dialog ref={ref} className="story-dialog" onClose={onClose} onClick={event => {
      if (event.target === ref.current) ref.current.close();
    }} aria-labelledby="story-dialog-title" aria-describedby="story-dialog-summary">
      <div className="story-dialog-shell">
        <div className="story-dialog-top">
          <span className="story-dialog-brand">AG<span>.Dev</span> / PROJECT ARCHIVE</span>
          <span className="story-dialog-count">{String(index + 1).padStart(2,'0')} <span>/</span> {String(count).padStart(2,'0')}</span>
          <button type="button" className="story-dialog-close" onClick={() => ref.current?.close()} aria-label="Close project story">✕ <span>Close</span></button>
        </div>
        <div className="story-dialog-main">
          <div className="story-dialog-visual">
            <ProjectVisual index={index} title={project.title} />
            <p className="story-visual-note">Original animated illustration · Concept only</p>
          </div>
          <div className="story-dialog-copy">
            <p className="story-dialog-eyebrow"><span>{project.category.toUpperCase()}</span> / {project.type}</p>
            <h2 ref={titleRef} tabIndex={-1} id="story-dialog-title">{project.title}</h2>
            <p className="story-dialog-intro" id="story-dialog-summary">{project.description}</p>
            <div className="story-dialog-chapter">
              <span className="story-chapter-label">01 / THE IDEA</span>
              <h3>Turning an idea into something useful.</h3>
              <p>{project.category === 'Professional'
                ? 'A real-world development challenge requiring practical workflows, maintainable integrations and reliable information for users.'
                : 'A project driven by curiosity, learning and the ambition to solve a focused problem through software.'}</p>
            </div>
            <div className="story-dialog-chapter">
              <span className="story-chapter-label">02 / WHAT I BUILT</span>
              <h3>From concept to implementation.</h3>
              <ul>{project.contributions.map((item,i) => <li key={item}><span>{String(i+1).padStart(2,'0')}</span>{item}</li>)}</ul>
            </div>
            <div className="story-dialog-chapter">
              <span className="story-chapter-label">03 / THE STACK</span>
              <h3>Tools behind the work.</h3>
              <div className="story-dialog-technologies">{project.technologies.map(t => <span key={t}>{t}</span>)}</div>
            </div>
            {(project.github || project.demo) && <div className="story-dialog-links">
              {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">Explore source ↗</a>}
              {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer">Visit live demo ↗</a>}
            </div>}
            {project.category === 'Professional' && <p className="story-dialog-private">Professional project information is summarized publicly. Internal source code and production systems remain private.</p>}
          </div>
        </div>
        <div className="story-dialog-bottom">
          <span>EXPLORE THE COLLECTION</span>
          <div className="story-dialog-navigation">
            <button type="button" onClick={() => onChange(-1)} aria-label="Previous project">← Previous</button>
            <button type="button" onClick={() => onChange(1)} aria-label="Next project">Next →</button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
