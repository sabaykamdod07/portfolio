import { motion } from "framer-motion";
import { Layers, Sparkles, Cpu, Languages } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import Reveal from "./Reveal.jsx";
import { profile, highlights } from "../data/portfolio.js";

const icons = [Layers, Sparkles, Cpu];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading eyebrow="About me" title="Building complete products, from UI to AI" />
        <div className="about">
          <Reveal className="about__text">
            <p>{profile.summary}</p>
            <div className="about__langs">
              <Languages size={16} /> Speaks {profile.languages.join(", ")}
            </div>
          </Reveal>
          <div className="about__cards">
            {highlights.map((h, i) => {
              const Icon = icons[i];
              return (
                <motion.div
                  key={h.title}
                  className="mini-card"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.55, delay: i * 0.1 }}
                  whileHover={{ x: 6 }}
                >
                  <span className="mini-card__icon"><Icon size={20} /></span>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
