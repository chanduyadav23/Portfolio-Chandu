import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import Reveal from "../components/Reveal";
import { profile } from "../data/portfolio";

function AboutAmbient() {
  const host = useRef(null);

  useEffect(() => {
    const hostElement = host.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const compactOrTouch = window.matchMedia("(max-width: 680px), (pointer: coarse)").matches;
    if (!hostElement || reducedMotion || compactOrTouch) return undefined;

    let active = true;
    let visible = true;
    let frameId;
    let renderer;
    let resizeObserver;
    let intersectionObserver;
    let resizeFallback;
    let geometry;
    let material;

    const start = async () => {
      try {
        const THREE = await import("three");
        if (!active) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
        camera.position.z = 6;

        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: "low-power" });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
        renderer.setClearColor(0x000000, 0);
        renderer.domElement.setAttribute("aria-hidden", "true");
        hostElement.appendChild(renderer.domElement);

        geometry = new THREE.IcosahedronGeometry(1.35, 1);
        material = new THREE.MeshBasicMaterial({
          color: 0xc9ff3b,
          wireframe: true,
          transparent: true,
          opacity: 0.13
        });
        const form = new THREE.Mesh(geometry, material);
        form.position.set(1.8, 0.05, 0);
        scene.add(form);

        const resize = () => {
          const { width, height } = hostElement.getBoundingClientRect();
          if (!width || !height || !renderer) return;
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height, false);
          renderer.render(scene, camera);
        };

        if (typeof ResizeObserver !== "undefined") {
          resizeObserver = new ResizeObserver(resize);
          resizeObserver.observe(hostElement);
        } else {
          resizeFallback = resize;
          window.addEventListener("resize", resizeFallback);
        }
        resize();

        const draw = () => {
          if (!active || !visible) return;
          frameId = window.requestAnimationFrame(draw);
          form.rotation.y += 0.0008;
          form.rotation.x += 0.0002;
          renderer.render(scene, camera);
        };
        draw();

        if (typeof IntersectionObserver !== "undefined") {
          intersectionObserver = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (visible && frameId == null) draw();
            if (!visible && frameId != null) {
              window.cancelAnimationFrame(frameId);
              frameId = null;
            }
          }, { threshold: 0.01 });
          intersectionObserver.observe(hostElement);
        }
      } catch {
        // The About section remains fully usable when WebGL is unavailable.
      }
    };

    start();

    return () => {
      active = false;
      if (frameId != null) window.cancelAnimationFrame(frameId);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      if (resizeFallback) window.removeEventListener("resize", resizeFallback);
      geometry?.dispose();
      material?.dispose();
      renderer?.dispose();
      renderer?.domElement.remove();
    };
  }, []);

  return <div ref={host} className="about-ambient" aria-hidden="true" />;
}

export default function About() {
  return <section className="section-shell about-section" id="about">
    <AboutAmbient />
    <div className="section-label relative z-[1]"><span>01</span><span>ABOUT</span></div>
    <div className="about-layout relative z-[1]">
      <Reveal className="about-heading"><p className="eyebrow">A little about me</p><h2>Code with purpose.<br/><span>Work with care.</span></h2></Reveal>
      <Reveal className="about-copy" delay={.12}>
        <p>{profile.about}</p>
        <div className="about-details">
          <div><span className="detail-label">CURRENT ROLE</span><strong>{profile.role}</strong><span>{profile.company}</span></div>
          <div><span className="detail-label">EDUCATION</span><strong>{profile.education}</strong><span>{profile.university} · {profile.graduation}</span></div>
        </div>
        <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={15}/></a>
      </Reveal>
    </div>
  </section>;
}
