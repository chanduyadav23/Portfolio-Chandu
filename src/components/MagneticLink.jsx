import { useEffect, useRef } from "react";
import gsap from "gsap";
export default function MagneticLink({href,className="",children,...props}){
 const link=useRef(null);
 useEffect(()=>{const node=link.current;if(!node||!window.matchMedia("(pointer: fine)").matches||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return undefined;const x=gsap.quickTo(node,"x",{duration:.28,ease:"power3.out"}),y=gsap.quickTo(node,"y",{duration:.28,ease:"power3.out"});const move=e=>{const r=node.getBoundingClientRect();x((e.clientX-r.left-r.width/2)*.12);y((e.clientY-r.top-r.height/2)*.12);};const reset=()=>{x(0);y(0);};node.addEventListener("pointermove",move);node.addEventListener("pointerleave",reset);return()=>{node.removeEventListener("pointermove",move);node.removeEventListener("pointerleave",reset);gsap.killTweensOf(node);};},[]);
 return <a ref={link} href={href} className={className} {...props}>{children}</a>;
}