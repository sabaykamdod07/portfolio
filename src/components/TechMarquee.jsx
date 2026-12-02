const tech = [
  "React", "FastAPI", "Python", "JavaScript", "Java", "MySQL", "MongoDB", "PySide6", "Qt Designer",
  "Framer Motion", "Llama 3.3 70B", "Groq API", "ElevenLabs", "AWS", "Google Cloud", "GitHub",
];

// An endlessly scrolling strip of technologies. Pauses on hover.
export default function TechMarquee() {
  const row = [...tech, ...tech];
  return (
    <div className="marquee" aria-label="Technologies I work with">
      <div className="marquee__track">
        {row.map((t, i) => (
          <span className="marquee__item" key={i} aria-hidden={i >= tech.length}>
            <span className="marquee__dot" /> {t}
          </span>
        ))}
      </div>
    </div>
  );
}
