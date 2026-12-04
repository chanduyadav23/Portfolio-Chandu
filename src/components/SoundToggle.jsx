import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function SoundToggle() {
  const [enabled, setEnabled] = useState(false);
  const context = useRef(null);
  useEffect(() => {
    if (!enabled) return undefined;
    const play = (frequency, duration, volume) => {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!context.current) context.current = new AudioContextClass();
      if (context.current.state === "suspended") context.current.resume();
      const oscillator = context.current.createOscillator();
      const gain = context.current.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, context.current.currentTime);
      gain.gain.setValueAtTime(volume, context.current.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, context.current.currentTime + duration);
      oscillator.connect(gain);
      gain.connect(context.current.destination);
      oscillator.start();
      oscillator.stop(context.current.currentTime + duration);
    };
    const onClick = (event) => {
      if (event.target.closest("a, button")) play(560, .055, .025);
    };
    const onHover = (event) => {
      if (event.target.closest("[data-sound-hover]")) play(760, .035, .012);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("pointerover", onHover);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("pointerover", onHover);
    };
  }, [enabled]);
  useEffect(() => () => { context.current?.close(); }, []);
  return <button className="sound-toggle" type="button" aria-pressed={enabled} aria-label={enabled ? "Turn interface sounds off" : "Turn interface sounds on"} onClick={() => setEnabled((value) => !value)} title={enabled ? "Sound on" : "Sound off"}>{enabled ? <Volume2 size={16} /> : <VolumeX size={16} />}<span>SOUND {enabled ? "ON" : "OFF"}</span></button>;
}