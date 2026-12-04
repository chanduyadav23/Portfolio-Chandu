import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export default function ParallaxBand(){
 const section=useRef(null);
 useEffect(()=>{if(!section.current||window.matchMedia("(prefers-reduced-motion: reduce)").matches||!window.matchMedia("(min-width: 681px) and (pointer: fine)").matches)return undefined;const ctx=gsap.context(()=>{gsap.to(".parallax-orbit",{yPercent:-16,rotate:18,ease:"none",scrollTrigger:{trigger:section.current,start:"top bottom",end:"bottom top",scrub:.7}});gsap.to(".parallax-grid",{yPercent:8,ease:"none",scrollTrigger:{trigger:section.current,start:"top bottom",end:"bottom top",scrub:.7}});},section);return()=>ctx.revert();},[]);
 return <section className="parallax-band" ref={section} aria-label="Build the web. Make it useful."><div className="parallax-grid" aria-hidden="true"/><div className="parallax-orbit" aria-hidden="true"><span/><span/><span/></div><div className="parallax-copy"><span>DESIGN / CODE / EXPERIENCE</span><p>Build the web.<br/><em>Make it useful.</em></p></div></section>;
}