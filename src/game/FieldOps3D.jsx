import { Component, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ArrowLeft, ArrowRight, ArrowUp, ArrowDown, Pause, Play, RotateCcw, Lightbulb, Zap } from "lucide-react";
import * as THREE from "three";

const SAVE_KEY = "bug-hunter-field-ops-v1";
const MISSIONS = [
  { zone: "UI DISTRICT", title: "The Vanishing Button", clue: "A primary action disappears on narrow screens. Which check should come first?", type: "inspect", choices: ["Rewrite the database", "Check responsive breakpoints", "Change the API token"], answer: 1, explain: "The layout breakpoint controls when the button drops out of view." },
  { zone: "UI DISTRICT", title: "The Lost Signal", clue: "The interface is waiting for data. Route the signal through the correct layers.", type: "route", choices: ["Database → Browser → API", "API → Database → Browser", "Browser → API → Database"], answer: 2, explain: "The browser requests data through the API, which reads the database." },
  { zone: "API GARDEN", title: "The Duplicate Sprout", clue: "A list shows the same item twice. What should you inspect first?", type: "sequence", choices: ["Add another page animation", "Check the response and item keys", "Change the site title"], answer: 1, explain: "Inspect the API response and stable item identity before changing the UI." },
  { zone: "API GARDEN", title: "The Broken Bridge", clue: "A form submits but receives an error. Which sequence makes sense?", type: "sequence", choices: ["Animate → Refresh → Guess", "Style → Cache → Ignore", "Validate → Send → Check response"], answer: 2, explain: "Validate the input, send the request, then handle the response." },
  { zone: "DATA CORE", title: "The Quiet Database", clue: "A page loads slowly because it asks for too much data. Choose the best first step.", type: "fix", choices: ["Request only needed fields", "Add more decorative effects", "Repeat the same request"], answer: 0, explain: "Smaller, focused data requests reduce unnecessary work." }
];
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

class WebGLBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (this.state.failed) return <div className="fo-fallback"><strong>3D view is unavailable here.</strong><p>You can still return to Bug Hunter Classic or view the portfolio.</p><button type="button" onClick={this.props.onExit}>Back to game modes</button></div>;
    return this.props.children;
  }
}

function City({ playerX, solved, quality, reducedMotion }) {
  const buildings = useMemo(() => Array.from({ length: 18 }, (_, i) => ({ x: i * 1.55 - 1, h: 1.2 + (i * 7 % 5) * .42, z: i % 2 ? -3.4 : 3.4 })), []);
  return <>
    <color attach="background" args={["#090d12"]} />
    <fog attach="fog" args={["#090d12", 16, 34]} />
    <ambientLight intensity={quality === "low" ? 1.05 : 1.25} />
    <directionalLight position={[3, 9, 5]} intensity={1.5} color="#e1f3c4" />
    <pointLight position={[playerX, 3, 0]} intensity={2.2} color="#c9ff3b" distance={10} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[12, -.12, 0]}><planeGeometry args={[36, 11]} /><meshStandardMaterial color="#151c1b" roughness={.9} /></mesh>
    {buildings.map((b, i) => <group key={i} position={[b.x, 0, b.z]}>
      <mesh position={[0, b.h / 2, 0]}><boxGeometry args={[1.05, b.h, 1.1]} /><meshStandardMaterial color={i % 3 === 0 ? "#26382d" : "#202a31"} metalness={.25} roughness={.7} /></mesh>
      {Array.from({ length: 3 }, (_, j) => <mesh key={j} position={[0, .3 + j * .35, .56]}><planeGeometry args={[.34, .16]} /><meshBasicMaterial color={i % 4 === 0 ? "#c9ff3b" : "#4a7772"} transparent opacity={.65} /></mesh>)}
    </group>)}
    {[0, 1, 2].map((zone) => <group key={zone} position={[zone * 12, 0, 0]}>
      <mesh position={[0, .04, 0]}><boxGeometry args={[11.7, .08, 7.5]} /><meshStandardMaterial color={zone === 0 ? "#28352b" : zone === 1 ? "#20372e" : "#26343a"} /></mesh>
      <mesh position={[0, .1, -3.7]}><boxGeometry args={[11.7, .16, .12]} /><meshBasicMaterial color="#c9ff3b" /></mesh>
      <mesh position={[0, .1, 3.7]}><boxGeometry args={[11.7, .16, .12]} /><meshBasicMaterial color="#54756b" /></mesh>
      <mesh position={[0, .35, 0]}><torusGeometry args={[2.3, .035, 5, 48]} /><meshBasicMaterial color="#6e8b63" /></mesh>
    </group>)}
    {MISSIONS.map((m, i) => <group key={m.title} position={[i * 5.4 + 1.4, .85, i % 2 ? -1.4 : 1.4]}>
      <mesh><icosahedronGeometry args={[.42, 1]} /><meshStandardMaterial color={solved[i] ? "#c9ff3b" : "#ff795e"} emissive={solved[i] ? "#6c8f1d" : "#7d251d"} emissiveIntensity={solved[i] ? .6 : 1.2} /></mesh>
      <mesh position={[0, -.5, 0]}><cylinderGeometry args={[.08, .08, .55, 8]} /><meshStandardMaterial color="#a2b4a4" /></mesh>
    </group>)}
    <group position={[playerX, 1.05 + (reducedMotion ? 0 : Math.sin(playerX * .6) * .05), 0]}>
      <mesh><octahedronGeometry args={[.43, 1]} /><meshStandardMaterial color="#e9f0dc" metalness={.55} roughness={.24} /></mesh>
      <mesh position={[0, 0, .36]}><sphereGeometry args={[.13, 12, 8]} /><meshStandardMaterial color="#c9ff3b" emissive="#8ebc22" emissiveIntensity={1.5} /></mesh>
      <mesh position={[0, -.3, 0]}><torusGeometry args={[.3, .025, 6, 24]} /><meshBasicMaterial color="#75cbb6" /></mesh>
    </group>
    {!reducedMotion && <MovingScan quality={quality} />}
  </>;
}
function MovingScan({ quality }) {
  const ref = useRef();
  useFrame(({ clock }) => { if (ref.current) ref.current.position.z = Math.sin(clock.elapsedTime * .55) * 2.4; });
  return <mesh ref={ref} position={[12, 2.6, 0]}><torusGeometry args={[1.1, .025, 6, quality === "low" ? 16 : 32]} /><meshBasicMaterial color="#c9ff3b" transparent opacity={.45} /></mesh>;
}
function FollowCamera({ playerX, paused, reducedMotion }) {
  const { camera } = useThree();
  useFrame((_, dt) => {
    if (paused) return;
    const target = new THREE.Vector3(playerX, 7.2, 10.5);
    camera.position.lerp(target, reducedMotion ? 1 : 1 - Math.pow(.001, dt));
    camera.lookAt(playerX, .45, 0);
  });
  return null;
}

export default function FieldOps3D({ onExit }) {
  const [phase, setPhase] = useState("intro");
  const [solved, setSolved] = useState([]);
  const [active, setActive] = useState(-1);
  const [playerX, setPlayerX] = useState(0);
  const [score, setScore] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [quality, setQuality] = useState("high");
  const [hint, setHint] = useState(false);
  const [secrets, setSecrets] = useState([]);
  const [feedback, setFeedback] = useState("");
  const [best, setBest] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const keys = useRef(new Set());
  const playerXRef = useRef(playerX);
  const solvedRef = useRef(solved);
  playerXRef.current = playerX;
  solvedRef.current = solved;
  const startedAt = useRef(0);
  const activeMission = MISSIONS[active];
  const zone = playerX < 10.8 ? 0 : playerX < 21.6 ? 1 : 2;
  const completed = solved.length === MISSIONS.length;

  useEffect(() => {
    try { const saved = JSON.parse(localStorage.getItem(SAVE_KEY) || "null"); if (saved?.version === 1) setBest(Number(saved.best) || 0); } catch {}
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media.matches);
    sync(); media.addEventListener?.("change", sync);
    return () => media.removeEventListener?.("change", sync);
  }, []);
  useEffect(() => {
    if (phase !== "playing") return undefined;
    const id = window.setInterval(() => {
      const elapsed = Math.floor((Date.now() - startedAt.current) / 1000);
      setSeconds(elapsed);
      if (elapsed >= 360) setPhase("timeup");
    }, 400);
    return () => window.clearInterval(id);
  }, [phase]);
  useEffect(() => {
    if (phase !== "playing") return undefined;
    const target = document.querySelector(".fo-world");
    if (!target || !("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.12) setPhase("paused");
    }, { threshold: [0, 0.12] });
    observer.observe(target);
    return () => observer.disconnect();
  }, [phase]);
  useEffect(() => {
    if (phase !== "playing") return undefined;
    const move = (event) => {
      const key = event.key.toLowerCase();
      if (["arrowleft", "arrowright", "arrowup", "arrowdown", " "].includes(key)) event.preventDefault();
      if (key === "escape") { setPhase("paused"); return; }
      if (key === "e" || key === "enter") { setActive((current) => current >= 0 ? current : nearestMission()); return; }
      keys.current.add(key);
    };
    const up = (event) => keys.current.delete(event.key.toLowerCase());
    const timer = window.setInterval(() => {
      const k = keys.current;
      const dx = (k.has("d") || k.has("arrowright") ? 1 : 0) - (k.has("a") || k.has("arrowleft") ? 1 : 0);
      if (dx) setPlayerX((x) => clamp(x + dx * .12, 0, 28));
    }, 24);
    const visibility = () => { if (document.hidden) setPhase("paused"); };
    window.addEventListener("keydown", move); window.addEventListener("keyup", up); document.addEventListener("visibilitychange", visibility);
    return () => { window.clearInterval(timer); window.removeEventListener("keydown", move); window.removeEventListener("keyup", up); document.removeEventListener("visibilitychange", visibility); keys.current.clear(); };
  }, [phase]);

  function nearestMission() {
    const index = MISSIONS.findIndex((_, i) => !solvedRef.current.includes(i) && Math.abs(playerXRef.current - (i * 5.4 + 1.4)) < 3.2);
    return index;
  }
  const begin = () => { setSolved([]); setActive(-1); setPlayerX(0); setScore(0); setSeconds(0); setSecrets([]); setFeedback(""); startedAt.current = Date.now(); setPhase("playing"); };
  const solve = (choice) => {
    if (!activeMission) return;
    if (choice === activeMission.answer) {
      setSolved((current) => current.includes(active) ? current : [...current, active]);
      setScore((current) => current + 100);
      setActive(-1);
    } else {
      setScore((current) => Math.max(0, current - 15));
    }
  };
  const reset = () => { setSolved([]); setActive(-1); setPlayerX(0); setScore(0); setSeconds(0); setSecrets([]); setFeedback(""); setPhase("intro"); };
  const findSecret = () => { const chip = playerX >= 8 && playerX <= 10 ? 0 : playerX >= 19 && playerX <= 21 ? 1 : -1; if (chip < 0) { setFeedback("Move near a side alley to scan for a hidden data chip."); return; } if (secrets.includes(chip)) { setFeedback("This data chip has already been collected."); return; } setSecrets((items) => [...items, chip]); setScore((n) => n + 50); setFeedback("HIDDEN DATA CHIP FOUND · +50"); };
  useEffect(() => {
    if (!completed || phase !== "playing") return;
    const finalScore = score;
    setBest((old) => {
      const next = Math.max(old, finalScore);
      try { localStorage.setItem(SAVE_KEY, JSON.stringify({ version: 1, best: next })); } catch {}
      return next;
    });
    setPhase("complete");
  }, [completed, phase, score, secrets]);

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");
  const startMission = () => {
    const index = nearestMission();
    if (index >= 0) setActive(index);
    else setHint(true);
  };
  return <div className="field-ops">
    <div className="fo-bar"><button type="button" onClick={onExit}><ArrowLeft size={15}/> MODES</button><strong>BUG HUNTER <span>/ FIELD OPS 3D</span></strong><span>{MISSIONS[zone].zone}</span><button type="button" onClick={() => setPhase((p) => p === "playing" ? "paused" : p === "paused" ? "playing" : p)} aria-label="Pause or resume"><Pause size={15}/></button></div>
    <div className="fo-world">
      <WebGLBoundary onExit={onExit}><Canvas dpr={quality === "low" ? 1 : [1, 1.35]} camera={{ position: [0, 7.2, 10.5], fov: 48 }} gl={{ antialias: quality !== "low", powerPreference: "low-power", failIfMajorPerformanceCaveat: true }}>
        <City playerX={playerX} solved={solved} quality={quality} reducedMotion={reducedMotion}/><FollowCamera playerX={playerX} paused={phase !== "playing"} reducedMotion={reducedMotion}/>
      </Canvas></WebGLBoundary>
      <div className="fo-hud"><span>GLITCHES <b>{solved.length}/5</b></span><span>SCORE <b>{score}</b></span><span>TIME <b>{mm}:{ss}</b></span><span>SECRETS <b>{secrets.length}/2</b></span></div>
      <div className="fo-directions"><span>WASD / ← → MOVE</span><span>E / ENTER INSPECT</span></div>
      {phase === "playing" && <div className="fo-controls"><button type="button" onClick={() => setPlayerX((x) => clamp(x - 1.5, 0, 28))} aria-label="Move left"><ArrowLeft/></button><button type="button" onClick={() => setPlayerX((x) => clamp(x + 1.5, 0, 28))} aria-label="Move right"><ArrowRight/></button><button type="button" onClick={startMission}>INSPECT NEARBY</button></div>}
      {phase !== "playing" && <div className="fo-overlay"><div className="fo-panel">
        <small>{phase === "intro" ? "MISSION BRIEFING" : phase === "paused" ? "MISSION PAUSED" : phase === "timeup" ? "TIME LIMIT REACHED" : "CITY SYSTEMS RESTORED"}</small>
        <h2>{phase === "intro" ? <>Field Ops<span> 3D</span></> : phase === "paused" ? "Hold position." : phase === "timeup" ? "One more pass." : <>All clear<span>.</span></>}</h2>
        {phase === "intro" ? <><p>Guide your drone through a miniature digital city. Find five visual glitches, read each clue and choose the fix that makes sense.</p><ul><li>UI District · API Garden · Data Core</li><li>Move with A / D or arrow keys; E to inspect</li><li>Three to six minute challenge · two hidden data chips</li></ul><button className="fo-primary" type="button" onClick={begin}>START FIELD OPS <ArrowRight size={16}/></button></> : phase === "paused" ? <><p>Take a break. Your mission timer is paused.</p><label className="fo-quality">Scene quality <select value={quality} onChange={(e) => setQuality(e.target.value)}><option value="low">Low</option><option value="high">High</option></select></label><div className="fo-actions"><button className="fo-primary" type="button" onClick={() => setPhase("playing")}><Play size={15}/> RESUME</button><button type="button" onClick={reset}><RotateCcw size={15}/> RESTART</button></div></> : <><p>{phase === "timeup" ? "The clock ran out before every glitch was fixed. Give the mission another try." : "You cleared all five glitches. The city is back online."}</p><div className="fo-results"><span>SCORE <b>{score}</b></span><span>TIME <b>{mm}:{ss}</b></span><span>SECRETS <b>{secrets.length}/2</b></span><span>BEST <b>{best}</b></span></div><div className="fo-actions"><button className="fo-primary" type="button" onClick={begin}><RotateCcw size={15}/> PLAY AGAIN</button><button type="button" onClick={onExit}>BACK TO CLASSIC</button></div></>}
      </div></div>}
      {phase === "playing" && feedback && <div className="fo-feedback" role="status">{feedback}</div>}
      {phase === "playing" && activeMission && <div className="fo-challenge" role="dialog" aria-modal="true" aria-labelledby="fo-challenge-title"><small>{activeMission.zone} / GLITCH {active + 1}</small><h3 id="fo-challenge-title">{activeMission.title}</h3><p>{activeMission.clue}</p><div>{activeMission.choices.map((choice, index) => <button type="button" key={choice} onClick={() => solve(index)}>{String.fromCharCode(65 + index)}. {choice}</button>)}</div><button className="fo-close" type="button" onClick={() => setActive(-1)}>CLOSE CLUE</button></div>}
      {phase === "playing" && <div className="fo-secret-actions"><button type="button" onClick={findSecret} disabled={secrets.length >= 2}><Zap size={13}/> {secrets.length >= 2 ? "DATA CHIPS FOUND" : "SCAN HIDDEN DATA CHIP"}</button><button type="button" onClick={() => setHint((v) => !v)}><Lightbulb size={13}/> HINT</button></div>}
    </div>
    {hint && phase === "playing" && <p className="fo-hint" role="status">Move along the glowing path. Inspect the red glitch marker near your drone; solved markers turn lime. Hidden data chips are optional bonus finds.</p>}
    <div className="fo-footer"><span>NO POINTER LOCK · KEYBOARD + TOUCH</span><button type="button" onClick={onExit}>SKIP GAME / VIEW WORK</button></div>
  </div>;
}
