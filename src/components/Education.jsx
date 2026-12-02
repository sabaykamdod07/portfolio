import { motion } from "framer-motion";
import { GraduationCap, School, BookOpen } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import { education } from "../data/portfolio.js";

const icons = [GraduationCap, School, BookOpen];

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeading eyebrow="Education" title="Academic background" />
        <div className="edu">
          {education.map((e, i) => {
            const Icon = icons[i] || BookOpen;
            return (
              <motion.div
                key={e.degree}
                className={`card edu__card ${i === 0 ? "edu__card--main" : ""}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <span className="edu__icon"><Icon size={22} /></span>
                <div className="edu__body">
                  <span className="edu__period">{e.period}</span>
                  <h3>{e.degree}</h3>
                  <p>{e.school}</p>
                </div>
                <div className="edu__score">
                  <strong>{e.score}</strong>
                  <span>{e.scoreLabel}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
