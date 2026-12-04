import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Reveal({ children, className = "", delay = 0 }) {
  const element = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !element.current) return undefined;
    const context = gsap.context(() => {
      gsap.fromTo(element.current, { autoAlpha: 0, y: 28 }, {
        autoAlpha: 1, y: 0, duration: 0.8, delay, ease: "power3.out",
        scrollTrigger: { trigger: element.current, start: "top 88%", once: true }
      });
    }, element);
    return () => context.revert();
  }, [delay]);
  return <div ref={element} className={className}>{children}</div>;
}
