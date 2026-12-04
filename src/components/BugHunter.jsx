import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, RotateCcw, SkipForward } from "lucide-react";

const BUGS = ["</>", "{ }", "404", "!!", "null", "NaN", "bug"];
const ROUND_MS = 25000;\nconst SignalLostMode = lazy(() => import("../game/SignalLostMode.jsx"));

export default function BugHunter() {
  const [gameMode, setGameMode] = useState("original");\n  const [playing, setPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(25);
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [targets, setTargets] = useState([]);
  const nextId = useRef(0);
  const endAt = useRef(0);
  const spawn = useCallback(() => {
    const id = nextId.current++;
    setTargets((current) => [...current.slice(-7), {
      id, label: BUGS[Math.floor(Math.random() * BUGS.length)],
      left: 7 + Math.random() * 82, top: 12 + Math.random() * 70,
      delay: Math.random() * 1.2
    }]);
  }, []);
  const start = () => {
    setScore(0); setTimeLeft(25); setTargets([]); setPlaying(true);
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
  return <section className="section-shell playground-section" id="playground">
    <div className="section-label"><span>05</span><span>PLAYGROUND</span></div>
    <div className="playground-head">
      <div><p className="eyebrow">A tiny interactive break</p><h2>Catch the<br /><span>bugs.</span></h2></div>
      <div className="playground-intro"><p>Tap the floating code bugs before the timer runs out. A small nod to the debugging side of building for the web.</p><button className="recruiter-toggle" type="button" aria-pressed={recruiterMode} onClick={() => { setRecruiterMode((value) => !value); setPlaying(false); setTargets([]); }}>{recruiterMode ? "Play mode" : "Recruiter mode"} <SkipForward size={15} /></button></div>
    </div>
    <div className="game-mode-switch" role="group" aria-label="Choose a game mode">\n      <button type="button" aria-pressed={gameMode === "original"} onClick={() => setGameMode("original")}>Original Game <span>BUG HUNTER</span></button>\n      <button type="button" aria-pressed={gameMode === "signal"} onClick={() => { setGameMode("signal"); setPlaying(false); setTargets([]); }}>Signal//Lost <span>3D EXPLORATION</span></button>\n    </div>\n    {gameMode === "signal" ? <Suspense fallback={<div className="sl-loading" role="status">Preparing the greenhouse…</div>}><SignalLostMode onExit={() => setGameMode("original")} /></Suspense> : recruiterMode ? <div className="recruiter-panel"><span className="status-dot" /><div><strong>Recruiter mode is on.</strong><p>Skip the game and head straight to selected work.</p></div><a className="button-primary" href="#work">View projects <ArrowRight size={16} /></a></div> :
      <div className="bug-game" aria-label="Bug Hunter mini game">
        <div className="bug-game-top"><span>BUG HUNTER / 001</span><div><span>SCORE <b>{score}</b></span><span>TIME <b>{String(timeLeft).padStart(2, "0")}s</b></span></div></div>
        <div className="bug-game-stage">
          {!playing && <div className="game-start-card"><p className="eyebrow">{timeLeft === 0 ? "ROUND COMPLETE" : "READY WHEN YOU ARE"}</p><h3>{timeLeft === 0 ? `${score} bugs caught.` : "Find the bugs."}</h3><p>{timeLeft === 0 ? "Run it back and beat your score." : "Catch as many floating code bugs as you can in 25 seconds."}</p><button className="button-primary" type="button" onClick={start}>{timeLeft === 0 ? "Play again" : "Start game"} <ArrowRight size={16} /></button></div>}
          {playing && targets.map((target) => <button key={target.id} className="bug-target" type="button" style={{ left: `${target.left}%`, top: `${target.top}%`, animationDelay: `-${target.delay}s` }} onClick={() => catchBug(target.id)} aria-label={`Catch bug ${target.label}`}>{target.label}</button>)}
        </div>
        <div className="bug-game-bottom"><span>CLICK / TAP TO CATCH</span><button type="button" onClick={start}><RotateCcw size={14} /> RESET</button></div>
      </div>}
  </section>;
}