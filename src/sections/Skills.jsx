import { Code2, Database, Layers3, Wrench } from "lucide-react";
import Reveal from "../components/Reveal";
import { profile } from "../data/portfolio";

const icons = [Code2, Layers3, Database, Wrench];

export default function Skills() {
  return <section className="section-shell skills-section" id="skills">
    <div className="section-label"><span>06</span><span>TOOLKIT</span></div>
    <div className="section-heading-row">
      <Reveal><h2>Tools I use<br /><span>to get it done.</span></h2></Reveal>
      <p className="section-intro">A practical mix of frontend, backend, CMS and development tools.</p>
    </div>
    <div className="skills-grid">
      {profile.skills.map((group, index) => {
        const Icon = icons[index] || Code2;
        return <Reveal className="skill-group" key={group.category} delay={index * 0.06}>
          <div className="skill-group-head"><Icon size={20} /><span>0{index + 1}</span></div>
          <h3>{group.category}</h3>
          <div className="skill-chips">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div>
        </Reveal>;
      })}
    </div>
  </section>;
}
