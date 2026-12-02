import { motion } from "framer-motion";
import { Code2, LayoutTemplate, Database, Cpu, Sparkles, Cloud, Brain, Workflow, Users } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import { skills } from "../data/portfolio.js";

const ICONS = { code: Code2, layout: LayoutTemplate, database: Database, cpu: Cpu, sparkles: Sparkles, cloud: Cloud, brain: Brain, workflow: Workflow, users: Users };

export default function Skills() {
  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <SectionHeading eyebrow="Skills" title="My technical toolkit" text="Web, AI, data and desktop: the tools I use to ship complete products." />
        <div className="skills">
          {skills.map((s, i) => {
            const Icon = ICONS[s.icon] || Code2;
            return (
              <motion.div
                key={s.group}
                className="card skill-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                whileHover={{ y: -6 }}
              >
                <div className="skill-card__head">
                  <span className="skill-card__icon"><Icon size={20} /></span>
                  <h3>{s.group}</h3>
                </div>
                <div className="chips">
                  {s.items.map((it) => (
                    <motion.span key={it} className="chip chip--skill" whileHover={{ scale: 1.06 }}>{it}</motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
