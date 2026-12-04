import { ArrowUpRight } from "lucide-react";
import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/Reveal";
import { projects } from "../data/portfolio";

export default function Projects() {
  return <section className="section-shell work-section" id="work">
    <div className="section-label"><span>03</span><span>SELECTED WORK</span></div>
    <div className="section-heading-row">
      <Reveal><h2>Selected<br /><span>projects.</span></h2></Reveal>
      <p className="section-intro">A mix of full-stack applications, product development and personal web work. Select a project for its details.</p>
    </div>
    <div className="projects-grid">
      {projects.map((project, index) => <Reveal key={project.number} className="project-reveal" delay={index % 2 ? 0.1 : 0}><ProjectCard project={project} /></Reveal>)}
    </div>
    <a className="all-work-link" href="https://github.com/chanduyadav23" target="_blank" rel="noreferrer">More work on GitHub <ArrowUpRight size={17} /></a>
  </section>;
}