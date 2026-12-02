// All website content lives here. Edit this file to change any text on the site.

export const profile = {
  name: "Saba Yasmeen M Kamdod",
  firstName: "Saba Yasmeen",
  initials: "SK",
  roles: ["Full Stack Developer", "AI Engineer"],
  location: "Bengaluru, Karnataka",
  email: "sabayasmeenkamdod@gmail.com",
  github: "https://github.com/sabaykamdod07",
  linkedin: "https://www.linkedin.com/in/saba-yasmeen-kamdod-1b70072ab/",
  resume: "/Saba_Yasmeen_Resume.pdf",
  // Put your photo in the "public" folder with exactly this name. Until then, your initials are shown.
  photo: "/profile.jpeg",
  tagline:
    "Final-year Information Science student who builds full-stack applications end to end, from React front ends to FastAPI backends, with AI features like LLMs and voice assistants built in.",
  summary:
    "Final-year Information Science and Engineering student (CGPA 9.5) with a core focus on full-stack web development, and hands-on experience integrating AI capabilities such as LLM APIs, voice AI, and prompt-driven features into production-style applications. Built and shipped 5 full-stack applications end to end, from React front ends to FastAPI backend logic and database design, including a Smart India Hackathon 2025 Grand Finale project for the Government of Punjab. Selected as a finalist at 2 national-level hackathons. Comfortable owning a feature from UI to database to AI integration, with industry experience building BMS desktop software at Fasmho Energy Systems and cloud/GenAI deployment through an AICTE virtual internship. Looking to bring that same ownership to a full-time Full Stack Developer (AI Engineer) role.",
  languages: ["English", "Kannada", "Hindi"],
};

export const stats = [
  { value: 9.5, decimals: 1, label: "CGPA", suffix: "" },
  { value: 5, decimals: 0, label: "Full-stack apps built", suffix: "" },
  { value: 2, decimals: 0, label: "National hackathon finals", suffix: "" },
  { value: 2, decimals: 0, label: "Internships completed", suffix: "" },
];

export const highlights = [
  { title: "End-to-end ownership", text: "From React interfaces to FastAPI backends, databases and AI integration." },
  { title: "AI built in", text: "LLM APIs (Llama 3.3 70B via Groq), voice AI with ElevenLabs, prompt-driven features." },
  { title: "Real hardware software", text: "Customer-facing BMS desktop app with serial communication at Fasmho." },
];

export const experience = [
  {
    role: "Software Developer Intern",
    company: "Fasmho Energy Systems Pvt. Ltd.",
    period: "August 2026 – November 2026",
    type: "Internship",
    points: [
      "Built desktop application interfaces in Python and PySide6 for a customer-facing tool used to monitor and configure Fasmho's Battery Management Systems (BMS).",
      "Developed the device connection module using pyserial: serial (COM) port detection, connect/disconnect, and sending configuration commands to the BMS.",
      "Designed 5+ screens, including the live BMS monitoring dashboard and configuration/settings screens, as modular UI components using Qt Designer.",
      "Rebranded the application from QMax to Fasmho, including the splash screen and branding updates.",
    ],
    tech: ["Python", "PySide6", "Qt Designer", "pyserial"],
  },
  {
    role: "IBM SkillsBuild Virtual Internship – Generative AI & Cloud Computing",
    company: "BharatCares (CSRBOX Group), in collaboration with AICTE",
    period: "June – July 2026",
    type: "Virtual internship",
    points: [
      "Completed a 6-week AICTE-recognized virtual internship under guided mentorship, covering Generative AI, prompt engineering, AI application development, cloud computing, and API architecture.",
      "Built and deployed an AI-powered application on AWS as the internship capstone project.",
    ],
    tech: ["Generative AI", "Prompt Engineering", "AWS", "APIs"],
  },
];

export const projects = [
  {
    id: "pindroute",
    title: "PindRoute – Real-Time Bus Tracking System",
    subtitle: "Smart India Hackathon 2025, Grand Finale Project",
    badge: "National Grand Finalist",
    categories: ["Web", "AI"],
    summary:
      "Engineered a real-time public transport tracking system for the Government of Punjab, delivering live GPS bus location updates plus an offline-tracking mode so commuters could check routes and status without a stable connection.",
    points: [
      "Engineered a real-time public transport tracking system for the Government of Punjab, delivering live GPS bus location updates plus an offline-tracking mode so commuters could check routes and status without a stable connection.",
      "Integrated ElevenLabs voice AI to power a voice assistant, making the platform accessible to low-literacy and visually impaired commuters.",
      "Implemented Framer Motion animations across the platform, including page transitions, animated bus movement tracking on the map, fade-in result panels, and interactive hover/click effects.",
      "Selected as a National Grand Finalist, recognized for improving reliability, inclusivity, and efficiency in public transport access.",
    ],
    tech: ["React", "Framer Motion", "ElevenLabs", "Offline mode"],
    github: "https://github.com/sabaykamdod07/pindroute",
    featured: true,
  },
  {
    id: "career",
    title: "AI Career & Internship Advisor",
    subtitle: "Full-stack AI application",
    badge: "6+ core modules",
    categories: ["AI", "Web"],
    summary:
      "A React + FastAPI platform that parses resumes against job descriptions to surface structured skill-gap insights, with an adaptive AI mock-interview agent.",
    points: [
      "Built a full-stack platform with 6+ core modules, using a React frontend and a FastAPI (Python, Uvicorn) backend that parses resumes against job descriptions to surface structured skill-gap insights.",
      "Integrated Llama 3.3 70B via the Groq Inference API, tuning temperature per task (low for analytical scoring, higher for open-ended interview and roadmap generation) to balance consistency and creativity across features.",
      "Built a real-time recommendation engine that returns match scores and personalized suggestions.",
      "Built an adaptive AI mock-interview agent that adjusts its next question based on the candidate's previous answers and delivers structured feedback.",
      "Implemented a persistent, database-backed data store to track each user's progress across sessions, with password hashing applied for account security.",
    ],
    tech: ["React", "FastAPI", "Uvicorn", "Llama 3.3 70B", "Groq API"],
    github: "https://github.com/sabaykamdod07/ai-career-advisor-new",
    featured: true,
  },
  {
    id: "alzheimers",
    title: "AI-Based Early Detection of Alzheimer's Disease",
    subtitle: "Using Daily Language Pattern Analysis",
    categories: ["AI", "ML"],
    summary:
      "An AI screening system combining speech and text analysis to enable continuous cognitive monitoring, rather than one-time assessment.",
    points: [
      "Built an AI screening system combining speech and text analysis to enable continuous cognitive monitoring, rather than one-time assessment.",
      "Designed models to identify meaningful linguistic pattern shifts over time and generate early risk insights to support timely clinical intervention.",
      "Built the frontend result-visualization interface with animated charts and graphs for accessible, real-time reporting.",
    ],
    tech: ["Speech & Text Analysis", "Data Visualization"],
    github: "https://github.com/sabaykamdod07/cognitive-ai",
  },
  {
    id: "risk",
    title: "Student Academic Risk Prediction System",
    subtitle: "Machine learning · EdTech",
    badge: "89% accuracy",
    categories: ["ML"],
    summary:
      "A Random Forest-based predictive system that scores student academic risk using performance trends, attendance, and behavioral data, achieving 89% accuracy.",
    points: [
      "Built a Random Forest-based predictive system that scores student academic risk using performance trends, attendance, and behavioral data, achieving 89% accuracy.",
      "Generated actionable risk insights to enable proactive intervention, supporting improved student outcomes and reduced dropout rates.",
    ],
    tech: ["Python", "Random Forest", "Machine Learning"],
    github: "https://github.com/sabaykamdod07/student-risk-prediction-app",
  },
  {
    id: "fitneed",
    title: "Fitneed Gym Web Application (Chatbot Feature)",
    subtitle: "Chatbot development & integration",
    categories: ["Web", "AI"],
    summary:
      "Developed an intelligent chatbot for a gym information website (HTML, CSS, JavaScript) that answers visitor queries instantly, improving visitor engagement and responsiveness.",
    points: [
      "Developed an intelligent chatbot for a gym information website (HTML, CSS, JavaScript) that answers visitor queries instantly, improving visitor engagement and responsiveness.",
      "Integrated the chatbot into the existing website code and structure without breaking any existing functionality.",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Chatbot"],
  },
  {
    id: "bus",
    title: "Bus Reservation System",
    subtitle: "Database application",
    categories: ["Web"],
    summary:
      "Designed a MySQL-backed reservation system (HTML, CSS, JavaScript) supporting real-time seat availability checks, booking, and an admin dashboard.",
    points: [
      "Designed a MySQL-backed reservation system (HTML, CSS, JavaScript) supporting real-time seat availability checks, booking, and an admin dashboard.",
    ],
    tech: ["MySQL", "HTML", "CSS", "JavaScript"],
  },
];

export const skills = [
  { group: "Languages", icon: "code", items: ["Python", "Java", "C", "JavaScript"] },
  { group: "Frontend", icon: "layout", items: ["React", "HTML", "CSS", "Framer Motion"] },
  { group: "Backend & Databases", icon: "database", items: ["FastAPI", "Uvicorn", "MySQL", "MongoDB", "Database Design", "DBMS Concepts"] },
  { group: "Desktop & Hardware Interfacing", icon: "cpu", items: ["PySide6 (Qt)", "Qt Designer", "pyserial", "Serial Communication"] },
  { group: "AI Integration", icon: "sparkles", items: ["LLM API Integration (Llama 3.3 70B via Groq)", "Voice AI (ElevenLabs)", "Prompt-driven Recommendation Logic", "Speech & Text Analysis"] },
  { group: "Cloud & Platforms", icon: "cloud", items: ["Google Cloud", "AWS (via internship)", "GitHub"] },
  { group: "Core CS", icon: "brain", items: ["Data Structures", "Object-Oriented Programming", "Database Management Systems"] },
  { group: "Practices", icon: "workflow", items: ["Debugging & Testing", "Agile Collaboration", "Project Management"] },
  { group: "Soft Skills", icon: "users", items: ["Communication", "Leadership", "Team Coordination"] },
];

export const education = [
  {
    degree: "Bachelor of Engineering – Information Science & Engineering",
    school: "Sai Vidya Institute of Technology, Bangalore | VTU",
    period: "2023 – 2027",
    score: "9.5",
    scoreLabel: "CGPA (through 3rd year)",
  },
  {
    degree: "Pre-University Education",
    school: "Sir M V PU College, Davanagere, Karnataka",
    period: "2021 – 2023",
    score: "92.5%",
    scoreLabel: "Percentage",
  },
  {
    degree: "Secondary School (SSLC)",
    school: "Cambridge Public School",
    period: "2021",
    score: "79%",
    scoreLabel: "Percentage",
  },
];

export const certifications = [
  { name: "IBM AI Fundamentals", issuer: "IBM" },
  { name: "GenAI-Powered Data Analytics Job Simulation", issuer: "Tata (via Forage)" },
  { name: "MongoDB Python Developer Path", issuer: "MongoDB" },
  { name: "Advanced Data Structures in Java", issuer: "Infosys Springboard" },
  { name: "Google Cloud", issuer: "Google" },
  { name: "Software Engineering", issuer: "Infosys Springboard" },
];

export const hackathons = [
  { name: "Smart India Hackathon 2025", result: "National Grand Finalist", level: "gold" },
  { name: "AI Arena 2.0 National Hackathon", result: "Finalist", level: "silver" },
  { name: "Microsoft Denovate Hackathon 2026", result: "Participant", level: "plain" },
];

export const activities = [
  "Maintained a 9.5 CGPA through the third year of a Full Stack and AI-focused Information Science curriculum.",
  "Built and shipped 5 full-stack applications with integrated AI features, spanning transport, healthcare, EdTech, and career-tech domains.",
  "Reached the finals at 2 national-level hackathons, including a Grand Finale placement at Smart India Hackathon 2025 for a real-time public transport tracking system built for the Government of Punjab.",
  "Coordinated technical events and led team collaboration efforts across multiple hackathon and academic projects.",
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];
