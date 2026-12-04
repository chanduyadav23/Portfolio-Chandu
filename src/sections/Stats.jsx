import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "../components/Reveal";
import { profile } from "../data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function Stats() {
  const count = useRef(null);
  useEffect(() => {
    if (!count.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const context = gsap.context(() => {
      gsap.fromTo(count.current, { textContent: 0 }, {
        textContent: profile.projectCount, duration: 1.15, ease: "power1.out", snap: { textContent: 1 },
        scrollTrigger: { trigger: count.current, start: "top 88%", once: true }
      });
    });
    return () => context.revert();
  }, []);
  return <section className="section-shell stats-section">
    <div className="section-label"><span>07</span><span>RIGHT NOW</span></div>
    <div className="stats-layout">
      <Reveal className="stat-block"><span className="stat-number" ref={count}>{profile.projectCount}</span><span className="stat-caption">Featured projects</span></Reveal>
      <Reveal className="current-work" delay={0.1}>
        <p className="eyebrow">CURRENT FOCUS</p>
        <div className="work-status"><span className="status-dot" /> {profile.currentWorkStatus}</div>
        <h3>{profile.currentWork}</h3>
        <p>Building a security-focused SaaS product with a React dashboard, API services and a PostgreSQL data layer.</p>
        <a className="text-link" href="https://websitecare-ai.vercel.app" target="_blank" rel="noreferrer">View development preview <ArrowUpRight size={15} /></a>
      </Reveal>
    </div>
  </section>;
}