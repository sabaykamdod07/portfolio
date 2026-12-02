import { motion } from "framer-motion";
import { Trophy, Medal, Flag, BadgeCheck, Star } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import Reveal from "./Reveal.jsx";
import { hackathons, certifications, activities } from "../data/portfolio.js";

const levelIcon = { gold: Trophy, silver: Medal, plain: Flag };

export default function Achievements() {
  return (
    <section id="achievements" className="section section--alt">
      <div className="container">
        <SectionHeading eyebrow="Achievements" title="Hackathons, certifications & activities" />

        <div className="hacks">
          {hackathons.map((h, i) => {
            const Icon = levelIcon[h.level];
            return (
              <motion.div
                key={h.name}
                className={`card hack hack--${h.level}`}
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
              >
                <span className="hack__icon"><Icon size={22} /></span>
                <h3>{h.name}</h3>
                <p>{h.result}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="ach">
          <Reveal className="card ach__panel">
            <h3 className="ach__title"><BadgeCheck size={19} /> Certifications</h3>
            <ul className="cert-list">
              {certifications.map((c) => (
                <li key={c.name}>
                  <span className="cert-list__name">{c.name}</span>
                  <span className="cert-list__issuer">{c.issuer}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="card ach__panel" delay={0.1}>
            <h3 className="ach__title"><Star size={19} /> Achievements & activities</h3>
            <ul className="checklist checklist--star">
              {activities.map((a) => <li key={a}><Star size={15} /> <span>{a}</span></li>)}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
