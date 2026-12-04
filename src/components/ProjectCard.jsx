import { useState } from "react";
import { ArrowUpRight, Github, X } from "lucide-react";

export default function ProjectCard({ project }) {
  const [open, setOpen] = useState(false);
  return <>
    <article className="project-card" style={{ "--project-accent": project.accent }} onMouseMove={(event) => { const rect = event.currentTarget.getBoundingClientRect(); event.currentTarget.style.setProperty("--spot-x", `${event.clientX - rect.left}px`); event.currentTarget.style.setProperty("--spot-y", `${event.clientY - rect.top}px`); }}>
      <div className="project-card-main">
        <div className="project-card-top"><span className="project-number">{project.number}</span><button className="project-open" type="button" data-cursor="Read" onClick={() => setOpen(true)} aria-label={`Read about ${project.name}`}><ArrowUpRight size={21} /></button></div>
        <button className="project-card-copy" type="button" onClick={() => setOpen(true)} data-cursor="Read">
          <p className="eyebrow">{project.type}</p><h3>{project.name}</h3><p className="project-description">{project.description}</p>
        </button>
        <div className="project-card-bottom">
          <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          {project.status && <span className="project-status"><i className="status-dot" /> {project.status}</span>}
          <a className="project-link-label" href={project.href} target="_blank" rel="noreferrer">{project.linkLabel || "View project"} <ArrowUpRight size={13} /></a>
        </div>
      </div>
      {project.github && <a className="project-github" href={project.github} target="_blank" rel="noreferrer" aria-label={`View ${project.name} source on GitHub`}><Github size={17} /> Source</a>}
    </article>
    {open && <div className="case-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
      <section className="case-modal" role="dialog" aria-modal="true" aria-labelledby={`case-${project.number}`}>
        <button className="case-close" type="button" onClick={() => setOpen(false)} aria-label="Close case study"><X size={20} /></button>
        <p className="eyebrow">PROJECT / {project.number}</p>
        <h3 id={`case-${project.number}`}>{project.name}</h3>
        <p>{project.details || project.description}</p>
        <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <a className="button-primary" href={project.href} target="_blank" rel="noreferrer">{project.linkLabel || "Open project"} <ArrowUpRight size={16} /></a>
      </section>
    </div>}
  </>;
}