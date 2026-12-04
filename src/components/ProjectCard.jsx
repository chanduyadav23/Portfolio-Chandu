import { ArrowUpRight, Github } from "lucide-react";

export default function ProjectCard({ project }) {
  return <article className="project-card" style={{ "--project-accent": project.accent }}>
    <a className="project-card-main" href={project.href} target="_blank" rel="noreferrer" aria-label={`${project.name} — ${project.linkLabel || "Open project"}`}>
      <div className="project-card-top"><span className="project-number">{project.number}</span><span className="project-open" aria-hidden="true"><ArrowUpRight size={21} /></span></div>
      <div className="project-card-copy">
        <p className="eyebrow">{project.type}</p><h3>{project.name}</h3><p className="project-description">{project.description}</p>
      </div>
      <div className="project-card-bottom">
        <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        {project.status && <span className="project-status">{project.status}</span>}
        <span className="project-link-label">{project.linkLabel || "View project"}</span>
      </div>
    </a>
    {project.github && <a className="project-github" href={project.github} target="_blank" rel="noreferrer" aria-label={`View ${project.name} source on GitHub`}><Github size={17} /> Source</a>}
  </article>;
}
