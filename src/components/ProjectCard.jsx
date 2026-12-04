import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Github, X } from "lucide-react";

export default function ProjectCard({ project }) {
  const [open, setOpen] = useState(false);
  const closeButton = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    closeButton.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") { setOpen(false); return; }
      if (event.key !== "Tab") return;
      const dialog = closeButton.current?.closest('[role="dialog"]');
      const focusable = dialog ? Array.from(dialog.querySelectorAll('button:not([disabled]), a[href]')) : [];
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);
  return <>
    <article className="project-card" style={{ "--project-accent": project.accent }} onMouseMove={(event) => { const rect = event.currentTarget.getBoundingClientRect(); event.currentTarget.style.setProperty("--spot-x", `${event.clientX - rect.left}px`); event.currentTarget.style.setProperty("--spot-y", `${event.clientY - rect.top}px`); }}>
      <div className="project-card-main">
        <div className="project-card-top"><span className="project-number">{project.number}</span><button className="project-open" type="button" data-cursor="Read" onClick={() => setOpen(true)} aria-label={`Read about ${project.name}`}><ArrowUpRight size={21} /></button></div>
        <button className="project-card-copy" type="button" onClick={() => setOpen(true)} data-cursor="Read">
          <span className="eyebrow">{project.type}</span><span className="project-title">{project.name}</span><span className="project-description">{project.description}</span><span className="read-case-study">Read case study <ArrowUpRight size={13}/></span>
          {project.contribution && <span className="project-contribution"><span>CONTRIBUTION</span>{project.contribution}</span>}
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
        <button ref={closeButton} className="case-close" type="button" onClick={() => setOpen(false)} aria-label="Close case study"><X size={20} /></button>
        <p className="eyebrow">PROJECT / {project.number}</p><h3 id={`case-${project.number}`}>{project.name}</h3>
        <p className="case-contribution"><strong>Contribution</strong>{project.contribution || project.type}</p>
        <p>{project.details || project.description}</p>
        {project.outcome && <p className="case-outcome"><strong>Published state</strong>{project.outcome}</p>}
        <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <a className="button-primary" href={project.href} target="_blank" rel="noreferrer">{project.linkLabel || "Open project"} <ArrowUpRight size={16} /></a>
      </section>
    </div>}
  </>;
}