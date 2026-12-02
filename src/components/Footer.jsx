import { Github, Linkedin, Mail } from "lucide-react";
import { profile, navLinks } from "../data/portfolio.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <a href="#home" className="nav__logo">
            <span className="nav__logo-mark">{profile.initials}</span>
            <span className="nav__logo-text">{profile.name}</span>
          </a>
          <p className="footer__tag">Full Stack Developer · AI Engineer · {profile.location}</p>
        </div>
        <nav className="footer__links" aria-label="Footer">
          {navLinks.map((l) => <a key={l.id} href={`#${l.id}`}>{l.label}</a>)}
        </nav>
        <div className="socials">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18} /></a>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} {profile.name}. Built with React &amp; Vite.</span>
        <span className="footer__hint">Tip: press <kbd>Ctrl</kbd> + <kbd>K</kbd> to jump anywhere</span>
      </div>
    </footer>
  );
}
