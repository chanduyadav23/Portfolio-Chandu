import { Component, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ArrowLeft, ArrowUp, ArrowDown, ArrowRight, RotateCcw, Pause, Play, Volume2, VolumeX, Lightbulb, BatteryCharging } from "lucide-react";
import * as THREE from "three";

const SAVE_KEY = "signal-lost-save-v1";
const ZONES = ["ARRIVAL GARDEN", "GLASSHOUSE", "BEACON SPINE"];
const clamp = (v,a,b)=>Math.max(a,Math.min(b,v));
const initial = { mirror:0, nodes:0, lift:false, signal:0, secret:0, cellA:false, cellB:false, cache:false, zones:[true,false,false] };

class Boundary extends Component {
  constructor(p){super(p);this.state={failed:false};}
  static getDerivedStateFromError(){return {failed:true};}
  render(){return this.state.failed?<div className="sl-error"><h3>3D view unavailable</h3><p>Your browser could not start WebGL. Your original Bug Hunter game is unaffected.</p><button onClick={this.props.onExit}>Return to games</button></div>:this.props.children;}
}
function Plant({position,scale=1,tint="#72a878"}){return <group position={position} scale={scale}><mesh position={[0,.45,0]}><cylinderGeometry args={[.07,.12,.9,7]}/><meshStandardMaterial color="#526f56"/></mesh><mesh position={[0,.95,0]}><dodecahedronGeometry args={[.46,0]}/><meshStandardMaterial color={tint} roughness={.85}/></mesh><mesh position={[.28,.72,.08]}><sphereGeometry args={[.23,8,6]}/><meshStandardMaterial color="#a0cb87"/></mesh></group>;}
function Drone({player,reducedMotion}){const ref=useRef();useFrame(({clock})=>{if(!ref.current)return;ref.current.position.set(player.current.x,.82+(reducedMotion?0:Math.sin(clock.elapsedTime*2)*.07),player.current.z);ref.current.rotation.y=reducedMotion?0:clock.elapsedTime*.35;});return <group ref={ref}><mesh><octahedronGeometry args={[.36,1]}/><meshStandardMaterial color="#e5eee9" metalness={.55} roughness={.25}/></mesh><mesh position={[0,0,.3]}><sphereGeometry args={[.12,16,12]}/><meshStandardMaterial color="#ffbd61" emissive="#ff9d32" emissiveIntensity={1.5}/></mesh><mesh position={[0,-.26,0]}><torusGeometry args={[.27,.025,6,24]}/><meshStandardMaterial color="#4ed7c2" emissive="#167c78" emissiveIntensity={.7}/></mesh></group>;}
function PatrolSentry({player,disabled,reducedMotion,onHit}){const ref=useRef();const last=useRef(0);useFrame(({clock})=>{if(!ref.current)return;const z=reducedMotion?0:Math.sin(clock.elapsedTime*.65)*2;ref.current.position.set(10.7,1.15,z);if(!disabled&&Math.abs(player.current.x-10.7)<.7&&Math.abs(player.current.z-z)<.7&&Date.now()-last.current>2200){last.current=Date.now();onHit();}});return <group ref={ref}><mesh><octahedronGeometry args={[.28,1]}/><meshStandardMaterial color="#ff9c62" emissive="#d34c28" emissiveIntensity={1.2}/></mesh><pointLight intensity={.8} color="#ff8a54" distance={2}/></group>;}
function World({player,progress,quality,settings,reducedMotion,onSentryHit}) {
 const plants=useMemo(()=>Array.from({length:20},(_,i)=>({x:7+(i%7)*1.45,z:i%2?-2.5:2.5,s:.5+(i%3)*.16})),[]);
 return <>
  <color attach="background" args={["#07131c"]}/><fog attach="fog" args={["#07131c",18,43]}/>
  <ambientLight intensity={quality==="low"?.85:1.05}/><directionalLight position={[2,9,5]} intensity={1.35} color="#c0e7d9"/>
  <pointLight position={[3,2,0]} color={progress.mirror>=3?"#ffc16b":"#367c83"} intensity={progress.mirror>=3?2.7:.55} distance={10}/>
  <pointLight position={[14,3,0]} color={progress.nodes>=3?"#56d8bd":"#a06f43"} intensity={progress.nodes>=3?2.5:.55} distance={12}/>
  <pointLight position={[25,4,0]} color={progress.signal>=4?"#ffb27d":"#4d8795"} intensity={progress.signal>=4?4:.6} distance={15}/>
  <mesh rotation={[-Math.PI/2,0,0]} position={[13,0,0]} receiveShadow><planeGeometry args={[38,12]}/><meshStandardMaterial color="#13262b" roughness={.95}/></mesh>
  {[0,1,2].map(z=><group key={z} position={[z*12,0,0]}>
   <mesh position={[0,2.3,-3.2]}><boxGeometry args={[11.5,4.6,.22]}/><meshStandardMaterial color={z===1?"#24534d":"#183747"} transparent opacity={.45}/></mesh>
   <mesh position={[0,2.3,3.2]}><boxGeometry args={[11.5,4.6,.22]}/><meshStandardMaterial color="#183747" transparent opacity={.45}/></mesh>
   <mesh position={[0,4.6,0]}><boxGeometry args={[11.5,.16,6.5]}/><meshStandardMaterial color="#315360" metalness={.35}/></mesh>
   <mesh position={[0,.15,0]}><boxGeometry args={[11.5,.3,6.5]}/><meshStandardMaterial color={progress.zones[z]?"#345e50":"#26353b"}/></mesh>
   <mesh position={[-5.65,2.3,0]}><boxGeometry args={[.22,4.6,6.5]}/><meshStandardMaterial color="#52737a" metalness={.4}/></mesh>
   <mesh position={[5.65,2.3,0]}><boxGeometry args={[.22,4.6,6.5]}/><meshStandardMaterial color={progress.zones[z]?"#d5a768":"#52737a"} metalness={.4}/></mesh>
   {Array.from({length:5},(_,i)=><mesh key={i} position={[-4.4+i*2.2,3.9,0]}><boxGeometry args={[.035,.035,5.8]}/><meshBasicMaterial color="#6eafb1" transparent opacity={.35}/></mesh>)}
  </group>)}
  {plants.map((p,i)=><Plant key={i} position={[p.x,.15,p.z]} scale={p.s} tint={i%2?"#5e9d72":"#7ebc80"}/>)}
  {!progress.cellA&&<group position={[1.8,.55,0]}><mesh><octahedronGeometry args={[.27,1]}/><meshStandardMaterial color="#ffbd61" emissive="#d8872e" emissiveIntensity={1.5}/></mesh><pointLight color="#ffb75e" intensity={1.1} distance={2}/></group>}
  {!progress.cellB&&<group position={[15.8,.55,0]}><mesh><octahedronGeometry args={[.27,1]}/><meshStandardMaterial color="#ffbd61" emissive="#d8872e" emissiveIntensity={1.5}/></mesh><pointLight color="#ffb75e" intensity={1.1} distance={2}/></group>}
  <PatrolSentry player={player} disabled={settings.sentry} reducedMotion={reducedMotion} onHit={onSentryHit}/>
  <group position={[3.5,.3,0]}><mesh><boxGeometry args={[1.1,.5,.9]}/><meshStandardMaterial color="#b77b45" metalness={.4}/></mesh><mesh position={[0,.7,0]} rotation={[0,0,progress.mirror>=3?Math.PI/4:progress.mirror*.3]}><boxGeometry args={[.12,1.2,.12]}/><meshStandardMaterial color="#c8e8e0" metalness={.85} roughness={.12}/></mesh><mesh position={[.8,1.2,0]} rotation={[0,0,-Math.PI/2]}><cylinderGeometry args={[.035,.035,2,8]}/><meshBasicMaterial color={progress.mirror>=3?"#ffc76d":"#477f83"}/></mesh></group>
  <group position={[13.5,.6,0]}>{[0,1,2].map(i=><group key={i} position={[i*1.15,0,0]}><mesh><cylinderGeometry args={[.32,.32,.7,12]}/><meshStandardMaterial color={progress.nodes>=3?"#287f72":"#745b40"} emissive={progress.nodes>=3?"#1c8873":"#000"} emissiveIntensity={.6}/></mesh><mesh position={[0,.4,0]}><sphereGeometry args={[.12,12,8]}/><meshBasicMaterial color={["#ffb35c","#63d8c2","#8fcf86"][i]}/></mesh></group>)}</group>
  <group position={[17,.5,0]}><mesh><boxGeometry args={[1.3,1,.9]}/><meshStandardMaterial color={progress.lift?"#d7a05c":"#45545b"}/></mesh><mesh position={[0,.65,0]}><torusGeometry args={[.25,.07,8,20]}/><meshStandardMaterial color={progress.lift?"#ffd28a":"#71858b"}/></mesh></group>
  <group position={[25,2.1,0]}>{[0,1,2].map(i=><mesh key={i} position={[i*1.05-1,0,0]} rotation={[0,0,progress.signal>=4?0:(i+progress.signal)*.35]}><torusGeometry args={[.58,.06,8,28]}/><meshStandardMaterial color={progress.signal>=4?"#ffbd7a":"#4f9ca0"} emissive={progress.signal>=4?"#f27d48":"#164a52"} emissiveIntensity={progress.signal ? .8 : .25}/></mesh>)}</group>
  <mesh position={[27.5,.5,-2.2]}><boxGeometry args={[1,.8,.8]}/><meshStandardMaterial color={progress.secret>=3?"#e9c36e":"#314a4d"} emissive={progress.secret>=3?"#b47735":"#000"}/></mesh>
  {progress.signal>=4&&<mesh position={[25,4,0]}><sphereGeometry args={[.23,16,12]}/><meshBasicMaterial color="#ffb77e"/></mesh>}
  <Drone player={player} reducedMotion={reducedMotion}/>
 </>;
}
function CameraRig({player,keys,paused,quality,reducedMotion,onZone}){const{camera}=useThree();useFrame((_,dt)=>{if(paused)return;let x=0,z=0;const k=keys.current;if(k.has("w")||k.has("arrowup"))z--;if(k.has("s")||k.has("arrowdown"))z++;if(k.has("a")||k.has("arrowleft"))x--;if(k.has("d")||k.has("arrowright"))x++;const n=Math.hypot(x,z)||1;const speed=quality==="low"?3.2:4.1;const next=clamp(player.current.x+x/n*speed*dt,0,29);const can=(next<6||player.current.unlocked>=1)&&(next<18||player.current.unlocked>=2);player.current.x=can?next:Math.min(next,player.current.unlocked===0?5.25:17.25);player.current.z=clamp(player.current.z+z/n*speed*dt,-2.7,2.7);onZone(Math.min(2,Math.floor(player.current.x/12)));camera.position.lerp(new THREE.Vector3(player.current.x,6.3,player.current.z+10),reducedMotion?1:1-Math.pow(.001,dt));camera.lookAt(player.current.x,.8,player.current.z);});return null;}

export default function SignalLostRuntime({onExit}) {
 const [phase,setPhase]=useState("intro"),[progress,setProgress]=useState(initial),[energy,setEnergy]=useState(0),[zone,setZone]=useState(0),[objective,setObjective]=useState("Find the first energy cell."),[message,setMessage]=useState("SYSTEM ONLINE — COURIER DRONE AWAKENED"),[hint,setHint]=useState(false),[settings,setSettings]=useState({quality:"medium",sentry:false}),[elapsed,setElapsed]=useState(0),[reducedMotion,setReducedMotion]=useState(false);
 const player=useRef({x:0,z:0,unlocked:0,checkpoint:0}),keys=useRef(new Set()),started=useRef(0),lastAction=useRef(0);
 const solved=progress.mirror>=3&&progress.nodes>=3&&progress.lift&&progress.signal>=4;
 useEffect(()=>{player.current.unlocked=progress.lift?2:progress.mirror>=3?1:0;player.current.checkpoint=progress.lift?2:progress.mirror>=3?1:0;},[progress.mirror,progress.lift]);
 const setProgressSafe=useCallback(fn=>setProgress(old=>typeof fn==="function"?fn(old):fn),[]);
 useEffect(()=>{const media=window.matchMedia("(prefers-reduced-motion: reduce)");const sync=()=>setReducedMotion(media.matches);sync();media.addEventListener?.("change",sync);return()=>media.removeEventListener?.("change",sync);},[]);
 useEffect(()=>{const visibility=()=>{if(document.hidden&&phase==="playing")setPhase("paused");};document.addEventListener("visibilitychange",visibility);return()=>document.removeEventListener("visibilitychange",visibility);},[phase]);
 useEffect(()=>{try{const saved=JSON.parse(localStorage.getItem(SAVE_KEY)||"null");if(saved?.version===1&&saved.progress){setProgress({...initial,...saved.progress});setEnergy(saved.energy||0);}}catch{}},[]);
 useEffect(()=>{try{localStorage.setItem(SAVE_KEY,JSON.stringify({version:1,progress,energy}));}catch{}},[progress,energy]);
 useEffect(()=>{if(phase!=="playing")return;const tick=()=>setElapsed(Math.floor((Date.now()-started.current)/1000));const id=window.setInterval(tick,500);return()=>window.clearInterval(id);},[phase]);
 const show=(text)=>{setMessage(text);window.setTimeout(()=>setMessage(""),2600);};
 const interact=useCallback(()=>{
  if(phase!=="playing"||Date.now()-lastAction.current<250)return;lastAction.current=Date.now();
  const x=player.current.x,z=player.current.z;
  if(x<2.8&&!progress.cellA&&Math.abs(z)<1.8){setProgressSafe(p=>({...p,cellA:true}));setEnergy(v=>v+1);setObjective("Aim the garden mirror at the receiver.");show("ENERGY CELL ACQUIRED · +1");return;}
  if(x>2.6&&x<4.8&&progress.mirror<3){setProgressSafe(p=>({...p,mirror:p.mirror+1}));show(progress.mirror>=2?"MIRROR RELAY LOCKED":"MIRROR ANGLE ADJUSTED");if(progress.mirror>=2){player.current.unlocked=1;player.current.checkpoint=1;setProgressSafe(p=>({...p,mirror:3,zones:[true,true,false]}));setObjective("Reach the Glasshouse and route power through its nodes.");}return;}
  if(x>9.4&&x<11.2&&z<-.9&&!progress.cache){setProgressSafe(p=>({...p,cache:true}));show("SECRET FOUND · BOTANIST'S FIELD NOTE");return;}
  if(x>12.4&&x<15.4&&progress.nodes<3){setProgressSafe(p=>({...p,nodes:p.nodes+1}));show(progress.nodes>=2?"POWER ROUTE COMPLETE":"NODE CONNECTED");if(progress.nodes>=2)setObjective("Collect the greenhouse cell and power the lift.");return;}
  if(x>15&&x<16.6&&!progress.cellB){setProgressSafe(p=>({...p,cellB:true}));setEnergy(v=>v+1);show("ENERGY CELL ACQUIRED · +1");return;}
  if(x>16.3&&x<18.2&&!progress.lift){if(energy<1){show("LIFT NEEDS ONE ENERGY CELL");return;}setEnergy(v=>Math.max(0,v-1));setProgressSafe(p=>({...p,lift:true,zones:[true,true,true]}));player.current.unlocked=2;player.current.checkpoint=2;setObjective("Climb the Beacon Spine and align the signal rings.");show("LIFT POWERED · BEACON SPINE OPEN");return;}
  if(x>23.7&&x<26.3&&progress.signal<4){setProgressSafe(p=>({...p,signal:p.signal+1}));show(progress.signal>=3?"SIGNAL LOCKED · BEACON RESTORED":"SIGNAL RING CALIBRATED");if(progress.signal>=3){setObjective("Beacon restored. The greenhouse is waking up.");setPhase("complete");}return;}
  if(x>26.4&&x<28.7&&z<-.8&&progress.secret<3){setProgressSafe(p=>({...p,secret:p.secret+1}));show(progress.secret>=2?"SECRET FREQUENCY FOUND":"HIDDEN FREQUENCY TUNED");return;}
  show("MOVE CLOSER TO A CONSOLE OR ENERGY CELL");
 },[phase,progress,energy,setProgressSafe]);
 useEffect(()=>{const down=e=>{const key=e.key.toLowerCase();if(["arrowup","arrowdown","arrowleft","arrowright"," "].includes(key))e.preventDefault();keys.current.add(key);if(key==="e")interact();if(key==="escape")setPhase(p=>p==="playing"?"paused":p==="paused"?"playing":p);};const up=e=>keys.current.delete(e.key.toLowerCase());window.addEventListener("keydown",down);window.addEventListener("keyup",up);return()=>{window.removeEventListener("keydown",down);window.removeEventListener("keyup",up);};},[interact]);
 const start=()=>{started.current=Date.now()-elapsed*1000;setPhase("playing");};
 const reset=()=>{setProgress(initial);setEnergy(0);player.current={x:0,z:0,unlocked:0,checkpoint:0};setElapsed(0);started.current=Date.now();setObjective("Find the first energy cell.");setPhase("intro");};
 const checkpoint=()=>{player.current.x=player.current.checkpoint===0?0:player.current.checkpoint===1?12:24;player.current.z=0;show("CHECKPOINT RESTORED");};
 const hintText=zone===0?"Find the amber cell near the landing platform. Press E to collect it, then rotate the mirror three times.":zone===1?"Connect the three glowing nodes. Collect the cell beyond them, then use it at the lift console.": "Move close to the beacon rings and press E four times to align the signal. The side cache is optional.";
 const activeObjective=solved?"Beacon restored — return to the ending console.":objective;
 const mm=Math.floor(elapsed/60),ss=String(elapsed%60).padStart(2,"0");
 const touch=(key,down)=>{if(down)keys.current.add(key);else keys.current.delete(key);};
 return <div className="signal-lost">
  <div className="sl-topbar"><button onClick={onExit} className="sl-back"><ArrowLeft size={16}/> GAMES</button><span className="sl-brand">SIGNAL<span>//</span>LOST</span><span className="sl-zone">{ZONES[zone]}</span><button className="sl-pause" onClick={()=>setPhase(p=>p==="playing"?"paused":p==="paused"?"playing":p)} aria-label="Pause game"><Pause size={16}/></button></div>
  <div className="sl-stage"><GameBoundary onExit={onExit}><Canvas dpr={settings.quality==="low"?[1,1]:settings.quality==="high"?[1,1.5]:[1,1.2]} camera={{position:[0,6.3,10],fov:48}} gl={{antialias:settings.quality!=="low",powerPreference:"low-power",failIfMajorPerformanceCaveat:true}}><World player={player} progress={progress} quality={settings.quality} settings={settings} reducedMotion={reducedMotion} onSentryHit={()=>{player.current.x=player.current.checkpoint===0?0:player.current.checkpoint===1?12:24;player.current.z=0;show("SENTRY PULSE · CHECKPOINT RESTORED");}}/><CameraRig player={player} keys={keys} paused={phase!=="playing"} quality={settings.quality} reducedMotion={reducedMotion} onZone={setZone}/></Canvas></GameBoundary>
   <div className="sl-hud"><div className="sl-objective"><small>PRIMARY DIRECTIVE</small><strong>{activeObjective}</strong></div><div className="sl-stats"><span><BatteryCharging size={14}/> {energy} CELLS</span><span>TIME {mm}:{ss}</span><span>PUZZLES {Number(progress.mirror>=3)+Number(progress.nodes>=3)+Number(progress.lift)+Number(progress.signal>=4)}/4</span></div></div>
   {message&&phase==="playing"&&<div className="sl-toast" role="status">{message}</div>}
   {phase==="playing"&&<div className="sl-touch"><div className="sl-pad"><button onPointerDown={()=>touch("w",true)} onPointerUp={()=>touch("w",false)} onPointerLeave={()=>touch("w",false)} aria-label="Move forward"><ArrowUp/></button><div><button onPointerDown={()=>touch("a",true)} onPointerUp={()=>touch("a",false)} onPointerLeave={()=>touch("a",false)} aria-label="Move left"><ArrowLeft/></button><button onPointerDown={()=>touch("s",true)} onPointerUp={()=>touch("s",false)} onPointerLeave={()=>touch("s",false)} aria-label="Move backward"><ArrowDown/></button><button onPointerDown={()=>touch("d",true)} onPointerUp={()=>touch("d",false)} onPointerLeave={()=>touch("d",false)} aria-label="Move right"><ArrowRight/></button></div></div><button className="sl-action" onClick={interact}>E · INTERACT</button></div>}
   {phase==="intro"&&<div className="sl-overlay"><div className="sl-panel"><small>ORBITAL GREENHOUSE · FIELD LOG 01</small><h2>Signal<span>//</span>Lost</h2><p>A courier drone wakes inside an abandoned orbital greenhouse. Restore the power network, reconnect the beacon and bring the gardens back to life.</p><ul><li>WASD / Arrow keys — move</li><li>E — interact with consoles and cells</li><li>Esc — pause · checkpoints recover your position</li></ul><button className="sl-primary" onClick={start}>ENTER THE GREENHOUSE <Play size={16}/></button></div></div>}
   {phase==="paused"&&<div className="sl-overlay"><div className="sl-panel"><small>MISSION PAUSED</small><h2>Take a breath.</h2><div className="sl-settings"><label>Quality<select value={settings.quality} onChange={e=>setSettings(s=>({...s,quality:e.target.value}))}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select></label><label className="sl-check"><input type="checkbox" checked={settings.sentry} onChange={e=>setSettings(s=>({...s,sentry:e.target.checked}))}/> Disable sentry pressure</label></div><div className="sl-actions"><button className="sl-primary" onClick={()=>setPhase("playing")}><Play size={15}/> RESUME</button><button onClick={checkpoint}>RESTORE CHECKPOINT</button><button onClick={reset}><RotateCcw size={15}/> RESTART</button></div></div></div>}
   {phase==="complete"&&<div className="sl-overlay"><div className="sl-panel sl-finale"><small>TRANSMISSION RESTORED</small><h2>Morning,<br/><span>at last.</span></h2><p>The beacon answers. Across the glasshouse, dormant lamps glow and the leaves turn toward a new sunrise.</p><div className="sl-summary"><span>TIME <b>{mm}:{ss}</b></span><span>PUZZLES <b>4 / 4</b></span><span>SECRETS <b>{Number(progress.cache)+Number(progress.secret>=3)} / 2</b></span></div><div className="sl-actions"><button className="sl-primary" onClick={reset}><RotateCcw size={15}/> PLAY AGAIN</button><button onClick={onExit}>RETURN TO BUG HUNTER</button></div></div></div>}
  </div>
  <div className="sl-foot"><span>NO POINTER LOCK · KEYBOARD + TOUCH</span><button onClick={()=>setHint(v=>!v)}><Lightbulb size={14}/> {hint?"HIDE HINT":"HINT"}</button><button onClick={checkpoint}>CHECKPOINT</button></div>
  {hint&&<p className="sl-hint" role="status">{hintText}</p>}
  <p className="sl-accessible">Game guide: Explore three connected zones. Collect two energy cells. Solve the mirror relay, three power nodes, the lift regulator and the beacon rings. Optional secrets are located off the main path. A roaming sentry patrols the Glasshouse; disable sentry pressure from pause if needed.</p>
 </div>;
}
