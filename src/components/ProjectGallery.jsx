import { useState } from 'react';
import { projects } from '../data/portfolio';
import ProjectStoryModal from './ProjectStoryModal';
import './ProjectGallery.css';

// All ten projects are represented here: four professional and six personal.
export default function ProjectGallery() {
  const [filter, setFilter] = useState('All');
  const [selection, setSelection] = useState(null);
  const visibleProjects = projects.map((project,index)=>({project,index})).filter(({project}) => filter === 'All' || project.category === filter);
  const selectProject = index => setSelection(index);
  const navigate = direction => setSelection(current => current === null ? null : (current + direction + projects.length) % projects.length);

  return (
    <>
      <div className="ag-project-gallery-toolbar">
        <p>EXPLORE THE STORIES <span>Click any project to reveal its animated visual, process, and technology.</span></p>
        <div className="ag-project-filters" role="group" aria-label="Filter projects">
          {['All', 'Professional','Personal'].map(category => (
            <button type="button" key={category} aria-pressed={filter===category} className={filter===category?'is-active':''} onClick={()=>setFilter(category)}>
              {category}<span>{category==='All'?projects.length:projects.filter(p=>p.category===category).length}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="ag-project-gallery">
        {visibleProjects.map(({project,index},visibleIndex) => (
          <button type="button" className={'ag-project-tile ag-project-tile-'+index} key={project.title} onClick={()=>selectProject(index)} style={{'--entry-delay':(visibleIndex%5)*70+'ms'}} aria-label={'Explore the '+project.title+' project story'}>
            <span className="ag-project-tile-head"><span>{String(index+1).padStart(2,'0')} / 10</span><span>{project.category}</span></span>
            <span className="ag-project-tile-ambient" aria-hidden="true"><span className="ag-project-ambient-circle"/><span className="ag-project-ambient-glyph">{['◉','⌖','✳','▦','{ }','?','◇','↔','▦','▥'][index]}</span></span>
            <span className="ag-project-tile-body"><span className="ag-project-tile-type">{project.type}</span><strong>{project.title}</strong></span>
            <span className="ag-project-tile-bottom"><span>VIEW THE STORY</span><span className="ag-project-tile-arrow">↗</span></span>
          </button>
        ))}
      </div>
      <p className="ag-gallery-note">Project visuals are custom animated concept illustrations, not screenshots. Professional project descriptions are public-safe.</p>
      {selection !== null && <ProjectStoryModal project={projects[selection]} index={selection} count={projects.length} onClose={()=>setSelection(null)} onChange={navigate} />}
    </>
  );
}
