import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "../data/portfolio";
import SoundToggle from "./SoundToggle";

const links = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Playground", href: "#playground" },
  { label: "Stack", href: "#skills" },
  { label: "Contact", href: "#contact" }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);
  return <>
    <header className="site-header">
      <nav className="nav-wrap" aria-label="Main navigation">
        <a className="wordmark" href="#top" onClick={closeMenu} aria-label="Chandu Yadav home">CY<span>.</span></a>
        <div className="desktop-nav">{links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}</div>
        <SoundToggle />
        <a className="nav-resume" href="/Chandu%20Yadav.pdf" download>Resume</a>
        <a className="nav-contact" href={`mailto:${profile.email}`}>Let’s talk <ArrowUpRight size={15} aria-hidden="true" /></a>
        <button className="menu-toggle" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      <div id="mobile-navigation" className={`mobile-nav ${open ? "is-open" : ""}`} hidden={!open}>
        {links.map((link) => <a key={link.href} href={link.href} onClick={closeMenu}>{link.label}</a>)}
        <a href="/Chandu%20Yadav.pdf" download onClick={closeMenu}>Download resume</a>
        <a href={`mailto:${profile.email}`} onClick={closeMenu}>Email Chandu</a>
      </div>
    </header>
  </>;
}