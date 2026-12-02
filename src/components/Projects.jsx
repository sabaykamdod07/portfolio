import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Github, ArrowUpRight, X, Award, CheckCircle2 } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import { projects } from "../data/portfolio.js";

const FILTERS = ["All", "AI", "Web", "ML"];

function ProjectCard({ p, onOpen, index }) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 200, damping: 20 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    mx.set(x); my.set(y);
    e.currentTarget.style.setProperty("--mx", `${x * 100}%`);
    e.currentTarget.style.setProperty("--my", `${y * 100}%`);
  };
  const onLeave = () => { mx.set(0.5); my.set(0.5); };

  return (
    <motion.article
      layout
      className={`project ${p.featured ? "project--featured" : ""}`}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      style={{ rotateX: rx, rotateY: ry }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className="project__glow" aria-hidden="true" />
      <div className="project__top">
        <span className="project__num">{String(index + 1).padStart(2, "0")}</span>
        {p.badge && <span className="badge"><Award size={13} /> {p.badge}</span>}
      </div>
      <h3>{p.title}</h3>
      <p className="project__subtitle">{p.subtitle}</p>
      <p className="project__summary">{p.summary}</p>
      <div className="chips">
        {p.tech.map((t) => <span className="chip" key={t}>{t}</span>)}
      </div>
      <div className="project__actions">
        <button className="btn btn--soft btn--sm" onClick={() => onOpen(p.id)}>
          View details <ArrowUpRight size={15} />
        </button>
        {p.github && (
          <a className="btn btn--ghost btn--sm" href={p.github} target="_blank" rel="noreferrer">
            <Github size={15} /> Code
          </a>
        )}
      </div>
    </motion.article>
  );
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div className="modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div
            className="modal__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="icon-btn modal__close" onClick={onClose} aria-label="Close" autoFocus><X size={18} /></button>
            <span className="eyebrow">{project.subtitle}</span>
            <h3 id="modal-title">{project.title}</h3>
            {project.badge && <span className="badge"><Award size={13} /> {project.badge}</span>}
            <ul className="checklist">
              {project.points.map((pt) => <li key={pt}><CheckCircle2 size={17} /> <span>{pt}</span></li>)}
            </ul>
            <div className="chips">{project.tech.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
            {project.github && (
              <a className="btn btn--primary" href={project.github} target="_blank" rel="noreferrer">
                <Github size={16} /> View source on GitHub
              </a>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Projects({ openId, setOpenId }) {
  const [filter, setFilter] = useState("All");
  const shown = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter]
  );
  const openProject = projects.find((p) => p.id === openId) || null;

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading eyebrow="Projects" title="Things I've built" text="Click a project to see the full details. Code for the first four is on GitHub." />

        <div className="filters" role="tablist" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button key={f} role="tab" aria-selected={filter === f} className={`filter ${filter === f ? "is-active" : ""}`} onClick={() => setFilter(f)}>
              {filter === f && <motion.span layoutId="filter-pill" className="filter__pill" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
              <span>{f}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="projects">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => <ProjectCard key={p.id} p={p} index={i} onOpen={setOpenId} />)}
          </AnimatePresence>
        </motion.div>
      </div>
      <ProjectModal project={openProject} onClose={() => setOpenId(null)} />
    </section>
  );
}
