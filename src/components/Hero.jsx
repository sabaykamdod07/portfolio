import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate, useMotionValue, useTransform, useSpring } from "framer-motion";
import { Github, Linkedin, Mail, Download, ArrowRight, MapPin, Trophy, GraduationCap } from "lucide-react";
import { profile, stats } from "../data/portfolio.js";

function Typewriter({ words }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState(words[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    let delay = deleting ? 45 : 85;
    if (!deleting && text === word) delay = 1800;
    if (deleting && text === "") delay = 300;
    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setI((n) => n + 1);
      } else setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, i, words]);

  return (
    <span className="typewriter" aria-label={words.join(" and ")}>
      <span aria-hidden="true">{text}</span>
      <span className="typewriter__caret" aria-hidden="true" />
    </span>
  );
}

function Counter({ value, decimals }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(value.toFixed(decimals));
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v.toFixed(decimals)),
    });
    return () => controls.stop();
  }, [inView, value, decimals]);
  return <span ref={ref}>{display}</span>;
}

function Portrait() {
  const [failed, setFailed] = useState(false);
  // gentle 3D tilt that follows the mouse
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 18 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  return (
    <motion.div
      className="portrait"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry }}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="portrait__ring" aria-hidden="true" />
      <div className="portrait__frame">
        {!failed ? (
          <img src={profile.photo} alt={`Photo of ${profile.name}`} onError={() => setFailed(true)} />
        ) : (
          <div className="portrait__initials" aria-label={profile.name}>{profile.initials}</div>
        )}
      </div>
      <motion.div className="float-badge float-badge--a" animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
        <Trophy size={16} /> <span><b>SIH 2025</b> Grand Finalist</span>
      </motion.div>
      <motion.div className="float-badge float-badge--b" animate={{ y: [0, 8, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}>
        <GraduationCap size={16} /> <span><b>CGPA 9.5</b> ISE</span>
      </motion.div>
    </motion.div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] } }),
};

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid" />
        <div className="blob blob--1" />
        <div className="blob blob--2" />
      </div>

      <div className="container hero__inner">
        <div className="hero__text">
          <motion.span className="status-pill" variants={fadeUp} initial="hidden" animate="show" custom={0}>
            <span className="status-pill__dot" /> Open to full-time roles · Class of 2027
          </motion.span>

          <motion.h1 variants={fadeUp} initial="hidden" animate="show" custom={1}>
            Hi, I'm <span className="gradient-text">{profile.firstName}</span>
          </motion.h1>

          <motion.p className="hero__role" variants={fadeUp} initial="hidden" animate="show" custom={2}>
            <Typewriter words={profile.roles} />
          </motion.p>

          <motion.p className="hero__tagline" variants={fadeUp} initial="hidden" animate="show" custom={3}>
            {profile.tagline}
          </motion.p>

          <motion.div className="hero__cta" variants={fadeUp} initial="hidden" animate="show" custom={4}>
            <a href="#projects" className="btn btn--primary btn--lg">
              View my work <ArrowRight size={18} />
            </a>
            <a href={profile.resume} download className="btn btn--ghost btn--lg">
              <Download size={18} /> Download resume
            </a>
          </motion.div>

          <motion.div className="hero__meta" variants={fadeUp} initial="hidden" animate="show" custom={5}>
            <span className="hero__location"><MapPin size={15} /> {profile.location}</span>
            <div className="socials">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
              <a href="#contact" aria-label="Contact"><Mail size={18} /></a>
            </div>
          </motion.div>
        </div>

        <Portrait />
      </div>

      <div className="container">
        <motion.div className="stats" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }}>
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <div className="stat__value"><Counter value={s.value} decimals={s.decimals} />{s.suffix}</div>
              <div className="stat__label">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to About">
        <span className="scroll-cue__mouse"><span /></span>
      </a>
    </section>
  );
}
