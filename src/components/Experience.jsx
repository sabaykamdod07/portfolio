import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import { experience } from "../data/portfolio.js";

export default function Experience() {
  const ref = useRef(null);
  // the timeline line draws itself as you scroll through the section
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });

  return (
    <section id="experience" className="section section--alt">
      <div className="container">
        <SectionHeading eyebrow="Experience" title="Where I've worked" text="Two internships: customer-facing hardware software, and Generative AI with the cloud." />
        <div className="timeline" ref={ref}>
          <div className="timeline__track" aria-hidden="true">
            <motion.div className="timeline__fill" style={{ scaleY: scrollYProgress }} />
          </div>
          {experience.map((job, i) => (
            <motion.article
              key={job.company}
              className="timeline__item"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <span className="timeline__dot" aria-hidden="true"><Briefcase size={15} /></span>
              <div className="card timeline__card">
                <div className="timeline__head">
                  <div>
                    <h3>{job.role}</h3>
                    <p className="timeline__company">{job.company}</p>
                  </div>
                  <div className="timeline__meta">
                    <span className="chip chip--accent">{job.type}</span>
                    <span className="timeline__period"><Calendar size={14} /> {job.period}</span>
                  </div>
                </div>
                <ul className="checklist">
                  {job.points.map((p) => (
                    <li key={p}><CheckCircle2 size={17} /> <span>{p}</span></li>
                  ))}
                </ul>
                <div className="chips">
                  {job.tech.map((t) => <span className="chip" key={t}>{t}</span>)}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
