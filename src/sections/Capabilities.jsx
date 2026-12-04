import { ArrowUpRight, PanelsTopLeft, Code2, Database, ShoppingBag, Smartphone, Globe2, Workflow } from "lucide-react";
import Reveal from "../components/Reveal";
const items=[
{icon:PanelsTopLeft,title:"Responsive websites",text:"Structured, responsive pages that keep content readable across desktop, tablet and mobile."},
{icon:Code2,title:"React web apps",text:"Component-based interfaces, routing, state and reusable UI for practical web applications."},
{icon:Smartphone,title:"Landing pages & UI",text:"Focused page layouts, clear calls to action and careful implementation from a visual brief."},
{icon:Database,title:"API & backend work",text:"Connect frontend flows to REST APIs, server logic and relational data."},
{icon:Globe2,title:"WordPress websites",text:"WordPress setup, theme and plugin work, content updates and website maintenance."},
{icon:ShoppingBag,title:"E-commerce interfaces",text:"Product listing, responsive grids, cart interactions and API-driven shopping UI."}
];
export default function Capabilities(){return <section className="section-shell capabilities-section" id="capabilities">
 <div className="section-label"><span>04</span><span>WHAT I BUILD</span></div>
 <div className="section-heading-row"><Reveal><h2>From first screen<br/><span>to working product.</span></h2></Reveal><p className="section-intro">Frontend, full-stack and CMS work grounded in the tools and projects shown here.</p></div>
 <div className="capabilities-grid">{items.map((item,index)=>{const Icon=item.icon;return <Reveal className="capability-card" key={item.title} delay={(index%3)*.06}><div className="capability-icon"><Icon size={20} strokeWidth={1.6}/><span>0{index+1}</span></div><h3>{item.title}</h3><p>{item.text}</p><span className="capability-arrow" aria-hidden="true"><ArrowUpRight size={17}/></span></Reveal>;})}</div>
 <div className="capability-process"><Workflow size={17}/><span>DISCOVERY</span><i/><span>DESIGN</span><i/><span>BUILD</span><i/><span>TEST</span><i/><span>LAUNCH</span></div>
 </section>;}