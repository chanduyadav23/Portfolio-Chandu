import { useEffect, useState } from "react";
import Reveal from "../components/Reveal";
const steps=[
{number:"01",title:"Understand",summary:"Clarify the audience, the goal and the essential content before choosing a visual direction.",detail:"Start with the problem, not the animation."},
{number:"02",title:"Shape the interface",summary:"Map content into a clear structure, then build responsive layouts with deliberate hierarchy.",detail:"Make the important things easy to find."},
{number:"03",title:"Build & connect",summary:"Implement the interface, connect APIs or data, and keep components practical to maintain.",detail:"Turn the design into working software."},
{number:"04",title:"Test & ship",summary:"Check device sizes, keyboard access, form states and key flows before publishing.",detail:"A finished page should work beyond the screenshot."}
];
export default function ProcessStory(){
 const [active,setActive]=useState(0);
 useEffect(()=>{const nodes=Array.from(document.querySelectorAll("[data-process-step]"));if(!("IntersectionObserver"in window)||!nodes.length)return undefined;const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)setActive(Number(entry.target.getAttribute("data-process-step")));}),{rootMargin:"-38% 0px -42% 0px"});nodes.forEach(node=>observer.observe(node));return()=>observer.disconnect();},[]);
 return <section className="section-shell process-section" id="process">
  <div className="section-label"><span>02</span><span>HOW I BUILD</span></div>
  <div className="process-heading"><Reveal><p className="eyebrow">A clear process, from first brief to launch</p><h2>Good work is<br/><span>built with intent.</span></h2></Reveal><p className="section-intro">A practical workflow keeps the experience clear, the code maintainable and the final result useful.</p></div>
  <div className="process-layout">
   <aside className="process-visual" aria-hidden="true"><div className="process-visual-orbit"><span/><span/><span/></div><span className="process-visual-index">{steps[active].number} / 04</span><h3>{steps[active].title}</h3><p>{steps[active].detail}</p></aside>
   <div className="process-steps">{steps.map((step,index)=><article className={`process-step ${active===index?"is-active":""}`} data-process-step={index} key={step.number}><span className="process-step-number">{step.number}</span><div><h3>{step.title}</h3><p>{step.summary}</p></div></article>)}</div>
  </div>
 </section>;
}