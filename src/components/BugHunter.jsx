import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, RotateCcw, SkipForward } from "lucide-react";

const BUGS = ["</>", "{ }", "404", "!!", "null", "NaN", "bug"];
const ROUND_MS = 30000;
const FieldOps3D = lazy(() => import("../game/FieldOps3D.jsx"));

export default function BugHunter() {
  const [gameMode, setGameMode] = useState("classic");
  const [playing, setPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [targets, setTargets] = useState([]);
  const nextId = useRef(0);
  const endAt = useRef(0);

  useEffect(() => {
    try { setRecruiterMode(localStorage.getItem("bug-hunter-recruiter-mode-v1") === "true"); } catch {}
  }, []);
  const toggleRecruiter = () => setRecruiterMode((value) => {
    const next = !value;
    try { localStorage.setItem("bug-hunter-recruiter-mode-v1", String(next)); } catch {}
    setPlaying(false); setTargets([]);
    return next;
  });
  const spawn = useCallback(() => {
    const id = nextId.current++;
    setTargets((current) => [...current.slice(-7), {
      id, label: BUGS[Math.floor(Math.random() * BUGS.length)],
      left: 7 + Math.random() * 82, top: 12 + Math.random() * 70,
      delay: Math.random() * 1.2
    }]);
  }, []);
  const start = () => {
    setScore(0); setTimeLeft(30); setTargets([]); setPlaying(true);
    endAt.current = Date.now() + ROUND_MS;
    spawn();
  };
  useEffect(() => {
    if (!playing) return undefined;
    const spawnTimer = window.setInterval(spawn, 850);
    const clock = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((endAt.current - Date.now()) / 1000));
      setTimeLeft(remaining);
      if (remaining <= 0) { setPlaying(false); setTargets([]); }
    }, 150);
    return () => { window.clearInterval(spawnTimer); window.clearInterval(clock); };
  }, [playing, spawn]);
  const catchBug = (id) => {
    setTargets((current) => current.filter((target) => target.id !== id));
    setScore((value) => value + 1);
  };
  const chooseMode = (mode) => {
    setGameMode(mode); setRecruiterMode(false); setPlaying(false); setTargets([]);
    try { localStorage.setItem("bug-hunter-recruiter-mode-v1", "false"); } catch {}
  };

  return <section className="section-shell playground-section" id="playground">
    <div className="section-label"><span>05</span><span>PLAYGROUND</span></div>
    <div className="playground-head">
      <div><p className="eyebrow">A tiny interactive break</p><h2>Catch the<br /><span>bugs.</span></h2></div>
      <div className="playground-intro"><p>Take a short debugging break, or skip straight to the work and contact details.</p><button className="recruiter-toggle" type="button" aria-pressed={recruiterMode} onClick={toggleRecruiter}>{recruiterMode ? "Play mode" : "Recruiter mode"} <SkipForward size={15} /></button></div>
    </div>
    <div className="fo-challenge-strip" aria-label="Choose how to continue">
      <a href="#work"><span>01 / RECRUITER</span><strong>View selected work</strong><small>Projects, skills and contact</small></a>
      <button type="button" onClick={() => chooseMode("classic")}><span>02 / 30 SECONDS</span><strong>Bug Hunter Classic</strong><small>Catch the floating code bugs</small></button>
      <button type="button" onClick={() => chooseMode("fieldops")}><span>03 / 3D MISSION</span><strong>Field Ops 3D</strong><small>Restore a miniature digital city</small></button>
    </div>
    <div className="game-mode-switch" role="group" aria-label="Choose a game mode">
      <button type="button" aria-pressed={gameMode === "classic"} onClick={() => chooseMode("classic")}>Bug Hunter Classic <span>2D · 30 SECOND ROUND</span></button>
      <button type="button" aria-pressed={gameMode === "fieldops"} onClick={() => chooseMode("fieldops")}>Field Ops 3D <span>THREE-ZONE MISSION</span></button>
    </div>
    {recruiterMode ? <div className="recruiter-panel"><span className="status-dot" /><div><strong>Recruiter mode is on.</strong><p>The game is bypassed. Selected work, skills, resume and contact are ready below.</p></div><a className="button-primary" href="#work">View projects <ArrowRight size={16} /></a><a className="text-link" href="#contact">Contact <ArrowRight size={14}/></a></div> :
      gameMode === "fieldops" ? <Suspense fallback={<div className="fo-fallback" role="status">Preparing Field Ops 3D…</div>}><FieldOps3D onExit={() => chooseMode("classic")} /></Suspense> :
      <div className="bug-game" aria-label="Bug Hunter Classic mini game">
        <div className="bug-game-top"><span>BUG HUNTER / 001</span><div><span>SCORE <b>{score}</b></span><span>TIME <b>{String(timeLeft).padStart(2, "0")}s</b></span></div></div>
        <div className="bug-game-stage">
          {!playing && <div className="game-start-card"><p className="eyebrow">{timeLeft === 0 ? "ROUND COMPLETE" : "READY WHEN YOU ARE"}</p><h3>{timeLeft === 0 ? `${score} bugs caught.` : "Find the bugs."}</h3><p>{timeLeft === 0 ? "Run it back and beat your score." : "Catch as many floating code bugs as you can in 30 seconds."}</p><button className="button-primary" type="button" onClick={start}>{timeLeft === 0 ? "Play again" : "Start game"} <ArrowRight size={16} /></button></div>}
          {playing && targets.map((target) => <button key={target.id} className="bug-target" type="button" style={{ left: `${target.left}%`, top: `${target.top}%`, animationDelay: `-${target.delay}s` }} onClick={() => catchBug(target.id)} aria-label={`Catch bug ${target.label}`}>{target.label}</button>)}
        </div>
        <div className="bug-game-bottom"><span>CLICK / TAP TO CATCH</span><button type="button" onClick={start}><RotateCcw size={14} /> RESET</button><a href="#work">SKIP GAME / VIEW WORK</a></div>
      </div>}
  </section>;
}
