import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Hash, FolderGit2, Zap, ExternalLink } from "lucide-react";
import { navLinks, projects, profile } from "../data/portfolio.js";

// Ctrl+K quick menu: jump to any section or project, or run an action.
export default function CommandPalette({ open, onClose, onToggleTheme, onOpenProject }) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const items = useMemo(() => {
    const go = (id) => () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    return [
      ...navLinks.map((l) => ({ label: l.label, kind: "Section", icon: Hash, run: go(l.id) })),
      ...projects.map((p) => ({
        label: p.title, kind: "Project", icon: FolderGit2,
        run: () => { go("projects")(); setTimeout(() => onOpenProject(p.id), 400); },
      })),
      { label: "Download resume", kind: "Action", icon: Zap, run: () => { const a = document.createElement("a"); a.href = profile.resume; a.download = ""; a.click(); } },
      { label: "Switch light / dark theme", kind: "Action", icon: Zap, run: onToggleTheme },
      { label: "Copy email address", kind: "Action", icon: Zap, run: () => navigator.clipboard?.writeText(profile.email).catch(() => {}) },
      { label: "Open GitHub", kind: "Link", icon: ExternalLink, run: () => window.open(profile.github, "_blank", "noopener") },
      { label: "Open LinkedIn", kind: "Link", icon: ExternalLink, run: () => window.open(profile.linkedin, "_blank", "noopener") },
    ];
  }, [onToggleTheme, onOpenProject]);

  const filtered = items.filter((it) => (it.label + " " + it.kind).toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    if (open) {
      setQ("");
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => { setActive(0); }, [q]);

  useEffect(() => {
    listRef.current?.querySelector(".is-active")?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const run = (it) => { if (!it) return; onClose(); setTimeout(it.run, 60); };

  const onKey = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(filtered.length - 1, a + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
    else if (e.key === "Enter") { e.preventDefault(); run(filtered[active]); }
    else if (e.key === "Escape") { e.preventDefault(); onClose(); }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="palette" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div
            className="palette__panel"
            role="dialog"
            aria-modal="true"
            aria-label="Quick search"
            initial={{ opacity: 0, y: -20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="palette__search">
              <Search size={18} />
              <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} placeholder="Search sections, projects, actions…" aria-label="Search" />
              <kbd>Esc</kbd>
            </div>
            <ul className="palette__list" ref={listRef} role="listbox">
              {filtered.length === 0 && <li className="palette__empty">Nothing matches. Try "projects" or "resume".</li>}
              {filtered.map((it, i) => {
                const Icon = it.icon;
                return (
                  <li
                    key={it.kind + it.label}
                    role="option"
                    aria-selected={i === active}
                    className={i === active ? "is-active" : ""}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => run(it)}
                  >
                    <Icon size={16} /> <span className="palette__label">{it.label}</span>
                    <span className="palette__kind">{it.kind}</span>
                  </li>
                );
              })}
            </ul>
            <div className="palette__foot"><span>↑ ↓ to move</span><span>Enter to open</span><span>Esc to close</span></div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
