import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import CustomCursor from "./components/CustomCursor";
import Preloader from "./components/Preloader";
import MagneticLink from "./components/MagneticLink";
import Navbar from "./components/Navbar";
import ContactForm from "./components/ContactForm";
import Hero from "./sections/Hero";
import About from "./sections/About";
import ProcessStory from "./sections/ProcessStory";
import Projects from "./sections/Projects";
import ParallaxBand from "./sections/ParallaxBand";
import Capabilities from "./sections/Capabilities";
import Skills from "./sections/Skills";
import Stats from "./sections/Stats";
import BugHunter from "./components/BugHunter";
import { profile } from "./data/portfolio";
gsap.registerPlugin(ScrollTrigger);
export default function App() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 0.9, anchors: true });
    const updateScroll = () => ScrollTrigger.update();
    const raf = (time) => lenis.raf(time * 1000);
    lenis.on("scroll", updateScroll); gsap.ticker.add(raf); gsap.ticker.lagSmoothing(0);
    return () => { lenis.off("scroll", updateScroll); gsap.ticker.remove(raf); lenis.destroy(); ScrollTrigger.refresh(); };
  }, []);
  return <>
    <Preloader /><CustomCursor /><Navbar />
    <main><Hero /><About /><ProcessStory /><Projects /><ParallaxBand /><Capabilities /><BugHunter /><Skills /><Stats /><ContactForm /></main>
    <footer className="site-footer">
      <div className="footer-top"><div><p className="eyebrow">HAVE A PROJECT IN MIND?</p><h2>Let’s make<br /><span>it happen.</span></h2></div>
        <MagneticLink className="footer-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={20} /></MagneticLink>
      </div>
      <div className="footer-bottom"><a className="wordmark" href="#top">CY<span>.</span></a><p>© {new Date().getFullYear()} {profile.name}. Built with React.</p>
        <div className="footer-socials"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a><a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18} /></a></div>
      </div>
    </footer>
  </>;
}