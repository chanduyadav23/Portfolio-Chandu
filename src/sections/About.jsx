import { ArrowUpRight } from "lucide-react";
import Reveal from "../components/Reveal";
import { profile } from "../data/portfolio";
export default function About(){return <section className="section-shell about-section" id="about">
 <div className="section-label"><span>01</span><span>ABOUT</span></div>
 <div className="about-layout">
  <Reveal className="about-heading"><p className="eyebrow">A little about me</p><h2>Code with purpose.<br/><span>Work with care.</span></h2></Reveal>
  <Reveal className="about-portrait" delay={.06}><img src="/profile.jpg" alt="Portrait of Chandu Yadav" loading="lazy" decoding="async"/><span>CHANDU YADAV / MUMBAI, INDIA</span></Reveal>
  <Reveal className="about-copy" delay={.12}><p>{profile.about}</p>
   <div className="about-details"><div><span className="detail-label">CURRENT ROLE</span><strong>{profile.role}</strong><span>{profile.company}</span></div><div><span className="detail-label">EDUCATION</span><strong>{profile.education}</strong><span>{profile.university} · {profile.graduation}</span></div></div>
   <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={15}/></a>
  </Reveal>
 </div>
 </section>;}