import { useEffect, useState } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const core = document.querySelector(".cursor-core");
    const ring = document.querySelector(".cursor-ring");
    const labelNode = document.querySelector(".cursor-label");
    if (!core || !ring || !labelNode) return undefined;

    document.body.classList.add("cursor-enhanced");
    const cx = gsap.quickTo(core, "x", { duration: .1, ease: "power3.out" });
    const cy = gsap.quickTo(core, "y", { duration: .1, ease: "power3.out" });
    const rx = gsap.quickTo(ring, "x", { duration: .3, ease: "power3.out" });
    const ry = gsap.quickTo(ring, "y", { duration: .3, ease: "power3.out" });

    const move = (event) => {
      if (event.pointerType !== "mouse") return;
      document.body.classList.remove("keyboard-mode");
      const x = Math.min(Math.max(event.clientX, 24), window.innerWidth - 24);
      const y = Math.min(Math.max(event.clientY, 24), window.innerHeight - 24);
      cx(x);
      cy(y);
      rx(x);
      ry(y);
      labelNode.style.transform = `translate3d(${x + 22}px,${y + 18}px,0)`;
    };

    const key = (event) => {
      if (event.key === "Tab" || event.key.startsWith("Arrow")) document.body.classList.add("keyboard-mode");
    };
    const over = (event) => {
      const target = event.target.closest("[data-cursor],a,button");
      if (!target) return;
      document.body.classList.add("cursor-active");
      setLabel(target.dataset.cursor || (target.tagName === "BUTTON" ? "Select" : "View"));
    };
    const out = (event) => {
      const target = event.target.closest("[data-cursor],a,button");
      if (!target || (event.relatedTarget && target.contains(event.relatedTarget))) return;
      document.body.classList.remove("cursor-active");
      setLabel("");
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("keydown", key);
    document.addEventListener("pointerover", over);
    document.addEventListener("pointerout", out);

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("keydown", key);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", out);
      document.body.classList.remove("cursor-enhanced", "cursor-active", "keyboard-mode");
      gsap.killTweensOf([core, ring]);
    };
  }, []);

  return <div className="custom-cursor" aria-hidden="true">
    <svg className="cursor-core" viewBox="0 0 12 12"><circle cx="6" cy="6" r="3"/></svg>
    <svg className="cursor-ring" viewBox="0 0 44 44"><circle cx="22" cy="22" r="17"/></svg>
    <span className="cursor-label">{label}</span>
  </div>;
}
