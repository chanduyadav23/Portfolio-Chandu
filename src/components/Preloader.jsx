import { useEffect, useState } from "react";

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 120 : 720;
    const timer = window.setTimeout(() => setVisible(false), delay);
    return () => window.clearTimeout(timer);
  }, []);
  if (!visible) return null;
  return <div className="site-preloader" role="status" aria-label="Loading portfolio">
    <span className="preloader-mark">CY<span>.</span></span>
    <div className="preloader-track"><i /></div>
    <span className="preloader-caption">CHANDU YADAV / PORTFOLIO</span>
  </div>;
}