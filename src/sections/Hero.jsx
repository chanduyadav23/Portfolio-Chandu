import { Suspense, lazy, useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { profile } from "../data/portfolio";

const HeroScene = lazy(() => import("../components/HeroScene"));

export default function Hero() {
  const content = useRef(null);
  const canRenderScene = typeof window !== "undefined"
    && window.matchMedia("(pointer: fine)").matches
    && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (!content.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const context = gsap.context(() => {
      gsap.fromTo("[data-hero-reveal]", { y: 24, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 0.85, stagger: 0.12, ease: "power3.out", delay: 0.15
      });
    }, content);
    return () => context.revert();
  }, []);

  return <section className="hero section-shell" id="top">
    {canRenderScene && <Suspense fallback={null}><HeroScene /></Suspense>}
    <div className="hero-grid" aria-hidden="true" />
    <div className="hero-content" ref={content}>
      <p className="hero-kicker" data-hero-reveal><span className="status-dot" /> Based in {profile.location}</p>
      <h1 data-hero-reveal>Building for<br /><span className="hero-outline">the real web.</span></h1>
      <div className="hero-meta" data-hero-reveal>
        <p className="hero-role">{profile.role}<span>at {profile.company}</span></p>
        <p className="hero-bio">{profile.bio}</p>
      </div>
      <div className="hero-actions" data-hero-reveal>
        <a className="button-primary" href="#work">View selected work <ArrowUpRight size={17} /></a>
        <a className="text-link" href="#about">More about me <ArrowDown size={15} /></a>
      </div>
    </div>
    <div className="hero-side-note" aria-hidden="true">PORTFOLIO / 2026</div>
    <div className="hero-bottom-line"><span>SCROLL TO VIEW</span><span>01 — 05</span></div>
  </section>;
}
