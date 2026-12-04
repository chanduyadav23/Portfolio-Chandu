import { Component, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ArrowLeft, ArrowUp, ArrowDown, ArrowRight, RotateCcw, Pause, Play, Volume2, VolumeX } from "lucide-react";
import * as THREE from "three";

const SAVE_KEY = "signal-lost-save-v1";
const PUZZLES = [
  { id: "mirror", title: "Mirror relay", zone: 0, x: 3.5, hint: "Rotate the mirror until its beam reaches the receiver." },
  { id: "nodes", title: "Power routing", zone: 1, x: 13.5, hint: "Route power through the three nodes in order: amber, teal, green." },
  { id: "lift", title: "Lift regulator", zone: 1, x: 17, hint: "A charged cell is needed to raise the greenhouse lift." },
  { id: "signal", title: "Signal alignment", zone: 2, x: 25, hint: "Cycle the three signal rings until their marks line up." },
  { id: "secret", title: "Quiet frequency", zone: 2, x: 27.5, hint: "Optional: tune the hidden frequency to reveal a cache." }
];
const ZONES = ["ARRIVAL GARDEN", "GLASSHOUSE", "BEACON SPINE"];
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

class GameBoundary extends Component {
  constructor(props) { super(props); this.state = { failed: false }; }
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    return this.state.failed ? <div className="sl-error"><strong>3D view unavailable</strong><p>Your browser could not start the 3D scene. Bug Hunter is still available.</p><button type="button" onClick={this.props.onExit}>Return to games</button></div> : this.props.children;
  }
}

function Plant({ position, scale = 1, tint = "#65a879" }) {
  return <group position={position} scale={scale}><mesh position={[0,.48,0]}><cylinderGeometry args={[.06,.1,.9,7]}/><meshStandardMaterial color="#56765b"/></mesh><mesh position={[0,1,0]}><dodecahedronGeometry args={[.48,0]}/><meshStandardMaterial color={tint} roughness={.8}/></mesh><mesh position={[.28,.75,.08]} rotation={[0,0,-.6]}><sphereGeometry args={[.25,8,6]}/><meshStandardMaterial color="#9acb86"/></mesh></group>;
}

function Drone({ position }) {
  const ref = useRef();
  useFrame(({ clock }) => { if (ref.current) { ref.current.position.y = .75 + Math.sin(clock.elapsedTime * 2.2) * .08; ref.current.rotation.y += .003; } });
  return <group ref={ref} position={position}><mesh><octahedronGeometry args={[.38,1]}/><meshStandardMaterial color="#e4e9e2" metalness={.55} roughness={.25}/></mesh><mesh position={[0,0,.31]}><sphereGeometry args={[.12,16,12]}/><meshStandardMaterial color="#ffbd61" emissive="#ff9d32" emissiveIntensity={1.4}/></mesh><mesh position={[0,-.28,0]}><torusGeometry args={[.28,.025,6,24]}/><meshStandardMaterial color="#4ed7c2" emissive="#167c78" emissiveIntensity={.6}/></mesh></group>;
}

function World({ player, progress, settings, onInteract, activePrompt }) {
  const plants = useMemo(() => Array.from({ length: 18 }, (_, i) => ({ x: 7 + (i % 6) * 1.7, z: i % 2 ? -2.6 : 2.6, s: .55 + (i % 3) * .18 })), []);
  const beamOn = progress.mirror;
  return <>
    <color attach="background" args={["#07121b"]}/>
    <fog attach="fog" args={["#07121b", 18, 42]}/>
    <ambientLight intensity={settings.quality === "low" ? .8 : 1.05}/>
    <directionalLight position={[3,9,5]} intensity={1.5} color="#b6e8d7"/>
    <pointLight position={[4,2,0]} color={beamOn ? "#ffbf67" : "#397d86"} intensity={beamOn ? 2.8 : .65} distance={10}/>
    <pointLight position={[14,3,0]} color={progress.nodes ? "#5ce2c4" : "#d88c48"} intensity={progress.nodes ? 2.4 : .5} distance={12}/>
    <pointLight position={[25,5,0]} color={progress.signal ? "#ffad75" : "#4d8795"} intensity={progress.signal ? 4 : .6} distance={15}/>
    <mesh rotation={[-Math.PI/2,0,0]} position={[13,0,0]} receiveShadow><planeGeometry args={[38,12]}/><meshStandardMaterial color="#13262b" roughness={.94}/></mesh>
    {[0,1,2].map((zone) => <group key={zone} position={[zone*12,0,0]}>
      <mesh position={[0,2.3,-3.2]}><boxGeometry args={[11.5,4.6,.22]}/><meshStandardMaterial color={zone===1?"#24534d":"#183747"} transparent opacity={.42} roughness={.2}/></mesh>
      <mesh position={[0,2.3,3.2]}><boxGeometry args={[11.5,4.6,.22]}/><meshStandardMaterial color="#183747" transparent opacity={.42} roughness={.2}/></mesh>
      <mesh position={[0,4.6,0]}><boxGeometry args={[11.5,.16,6.5]}/><meshStandardMaterial color="#244451" metalness={.35}/></mesh>
      <mesh position={[0,.15,0]}><boxGeometry args={[11.5,.3,6.5]}/><meshStandardMaterial color={progress.zones[zone]?"#345e50":"#26353b"}/></mesh>
      <mesh position={[-5.65,2.3,0]}><boxGeometry args={[.22,4.6,6.5]}/><meshStandardMaterial color="#52737a" metalness={.4}/></mesh>
      <mesh position={[5.65,2.3,0]}><boxGeometry args={[.22,4.6,6.5]}/><meshStandardMaterial color={progress.zones[zone]?"#e9b66e":"#52737a"} metalness={.4}/></mesh>
      {Array.from({length:5},(_,i)=><mesh key={i} position={[-4.4+i*2.2,3.9,0]}><boxGeometry args={[.035,.035,5.8]}/><meshBasicMaterial color="#6eafb1" transparent opacity={.35}/></mesh>)}
    </group>)}
    {plants.map((p,i)=><Plant key={i} position={[p.x,.15,p.z]} scale={p.s} tint={i%2?"#5e9d72":"#7ebc80"}/>)}
    <group position={[3.5,.3,0]}><mesh><boxGeometry args={[1.1,.5,.9]}/><meshStandardMaterial color="#b77b45" metalness={.4}/></mesh><mesh position={[0,.7,0]} rotation={[0,0,progress.mirror?Math.PI/4:0]}><boxGeometry args={[.12,1.2,.12]}/><meshStandardMaterial color="#c8e8e0" metalness={.85} roughness={.12}/></mesh><mesh position={[.8,1.2,0]} rotation={[0,0,-Math.PI/2]}><cylinderGeometry args={[.035,.035,2,8]}/><meshBasicMaterial color={progress.mirror?"#ffc76d":"#477f83"}/></mesh></group>
    <group position={[13.5,.6,0]}>{[0,1,2].map((i)=><group key={i} position={[i*1.15,0,0]}><mesh><cylinderGeometry args={[.32,.32,.7,12]}/><meshStandardMaterial color={progress.nodes?"#287f72":"#745b40"} emissive={progress.nodes?"#1c8873":"#000000"} emissiveIntensity={.6}/></mesh><mesh position={[0,.4,0]}><sphereGeometry args={[.12,12,8]}/><meshBasicMaterial color={["#ffb35c","#63d8c2","#8fcf86"][i]}/></mesh></group>)}</group>
    <group position={[17,.5,0]}><mesh><boxGeometry args={[1.3,1,.9]}/><meshStandardMaterial color={progress.lift?"#d7a05c":"#45545b"}/></mesh><mesh position={[0,.65,0]}><torusGeometry args={[.25,.07,8,20]}/><meshStandardMaterial color={progress.lift?"#ffd28a":"#71858b"}/></mesh></group>
    <group position={[25,2.1,0]}>{[0,1,2].map((i)=><mesh key={i} position={[i*1.05-1,0,0]} rotation={[0,0,progress.signal?0:i*.45]}><torusGeometry args={[.58,.06,8,28]}/><meshStandardMaterial color={progress.signal?"#ffbd7a":"#4f9ca0"} emissive={progress.signal?"#f27d48":"#164a52"} emissiveIntensity={progress.signal?.8:.25}/></mesh>)}</group>
    <mesh position={[27.5,.5,-2.2]}><boxGeometry args={[1,.8,.8]}/><meshStandardMaterial color={progress.secret?"#e9c36e":"#314a4d"} emissive={progress.secret?"#b47735":"#000000"}/></mesh>
    <Drone position={[player.current.x,.8,player.current.z]}/>
    {progress.signal && <mesh position={[25,4,0]}><sphereGeometry args={[.22,16,12]}/><meshBasicMaterial color="#ffb77e"/></mesh>}
    <mesh position={[player.current.x,player.current.y,player.current.z]} visible={false}><sphereGeometry args={[.5,8,8]}/><meshBasicMaterial/></mesh>
  </>;
}

function SceneController({ player, keys, settings, paused, onZone }) {
  const { camera } = useThree();
  useFrame((_, delta) => {
    if (paused) return;
    const speed = settings.quality === "low" ? 3.2 : 4.2;
    let dx = 0, dz = 0;
    if (keys.current.has("w") || keys.current.has("arrowup")) dz -= 1;
    if (keys.current.has("s") || keys.current.has("arrowdown")) dz += 1;
    if (keys.current.has("a") || keys.current.has("arrowleft")) dx -= 1;
    if (keys.current.has("d") || keys.current.has("arrowright")) dx += 1;
    const length = Math.hypot(dx,dz) || 1;
    const nextX = clamp(player.current.x + dx / length * speed * delta, -.1, 29);
    const nextZ = clamp(player.current.z + dz / length * speed * delta, -2.7, 2.7);
    const allowed = (nextX < 6 || player.current.unlocked >= 1) && (nextX < 18 || player.current.unlocked >= 2);
    player.current.x = allowed ? nextX : Math.min(nextX, player.current.unlocked === 0 ? 5.3 : 17.3);
    player.current.z = nextZ;
    const target = new THREE.Vector3(player.current.x, 5.5, player.current.z + 10);
    camera.position.lerp(target, 1 - Math.pow(.001, delta));
    camera.lookAt(player.current.x, .8, player.current.z);
    onZone(Math.min(2, Math.floor(player.current.x / 12)));
  });
  return null;
}
