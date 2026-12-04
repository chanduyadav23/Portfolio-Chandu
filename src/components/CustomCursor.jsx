import { useEffect } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return undefined;
    const core = document.querySelector(".cursor-core");
    const ring = document.querySelector(".cursor-ring");
    if (!core || !ring) return undefined;
    const moveCoreX = gsap.quickTo(core, "x", { duration: 0.12, ease: "power3.out" });
    const moveCoreY = gsap.quickTo(core, "y", { duration: 0.12, ease: "power3.out" });
    const moveRingX = gsap.quickTo(ring, "x", { duration: 0.32, ease: "power3.out" });
    const moveRingY = gsap.quickTo(ring, "y", { duration: 0.32, ease: "power3.out" });
    const onMove = (event) => {
      moveCoreX(event.clientX); moveCoreY(event.clientY);
      moveRingX(event.clientX); moveRingY(event.clientY);
    };
    const onOver = (event) => {
      if (event.target.closest("a, button, [data-cursor]")) document.body.classList.add("cursor-active");
    };
    const onOut = (event) => {
      if (event.target.closest("a, button, [data-cursor]")) document.body.classList.remove("cursor-active");
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerout", onOut);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      document.body.classList.remove("cursor-active");
      gsap.killTweensOf([core, ring]);
    };
  }, []);
  return <div className="custom-cursor" aria-hidden="true">
    <svg className="cursor-core" viewBox="0 0 12 12"><circle cx="6" cy="6" r="3" /></svg>
    <svg className="cursor-ring" viewBox="0 0 44 44"><circle cx="22" cy="22" r="17" /></svg>
  </div>;
}
