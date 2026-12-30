export const profile = {
  name: "Tanishq Raj",
  role: "Full-Stack MERN Developer",
  email: "tanishq.bits@gmail.com",
  phone: "+91-9304990914",
  location: "BIT Sindri, Jharkhand",
  github: "https://github.com/TanishqRaj58",
  linkedin: "https://www.linkedin.com/in/tanishq-raj58",
};

export const navLinks = [
  { label: "Stack", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Leadership", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export const proofPoints = [
  { value: "300+ Users", label: "Flagship ERP Scale" },
  { value: "12 Batches", label: "Managed Batches" },
  { value: "3rd Place", label: "DSA Quiz Rank" },
  { value: "GDG & IIC", label: "Community Lead" },
];

export type StackGroup = {
  index: string;
  title: string;
  icon: "server" | "layout" | "database";
  items: string[];
};

export const stackGroups: StackGroup[] = [
  {
    index: "01",
    title: "Core & Backend",
    icon: "server",
    items: [
      "JavaScript (ES6+)",
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT (HttpOnly Cookies)",
      "Joi Validation",
      "Java",
      "Python",
    ],
  },
  {
    index: "02",
    title: "Frontend & UI",
    icon: "layout",
    items: [
      "React",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Responsive Design",
      "Framer Motion",
    ],
  },
  {
    index: "03",
    title: "Database, Tools & CS",
    icon: "database",
    items: [
      "MongoDB Atlas",
      "Mongoose",
      "SQL",
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "OS",
      "Computer Networks",
      "Git & GitHub",
      "Postman",
    ],
  },
];

export type Project = {
  tag: string;
  title: string;
  subtitle: string;
  tech: string[];
  metrics: { label: string; value: string }[];
  bullets: string[];
  live?: string;
  source: string;
};

export const projects: Project[] = [
  {
    tag: "Flagship · Multi-Tenant SaaS",
    title: "Coaching ERP",
    subtitle:
      "Full-stack institute management platform for 300+ students across 12 batches",
    tech: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB Atlas",
      "Mongoose",
      "Joi",
      "PDFKit",
      "ExcelJS",
    ],
    metrics: [
      { label: "Active Scale", value: "300+ Students" },
      { label: "Batches", value: "12 Batches" },
      { label: "Billing", value: "ACID Txns" },
    ],
    bullets: [
      "Architected institute-code login with dedicated Admin, Teacher, and Student portals featuring server-enforced tenant isolation.",
      "Engineered an ACID-transactional fee engine (withTransaction) using integer-paise arithmetic, oldest-due-first auto-allocation, proportional refunds, and atomic PDFKit receipts.",
      "Secured APIs with stateless JWT authentication in HttpOnly cookies, tokenVersion revocation, rate limiting, Joi validation, and single-flight 401 refresh handling in React.",
      "Built multi-board academic workflows with automated timetable conflict checks, S3-compatible DB backups, and CSV/XLSX/PDF exports.",
    ],
    live: "https://coaching-erp.example.com",
    source: "https://github.com/tanishqraj",
  },
  {
    tag: "Systems & Data Pipeline",
    title: "Coal Mine Fire Prevention & Early Warning System",
    subtitle:
      "Real-time multi-class hazard monitoring across 8 underground sensor streams",
    tech: ["Python", "Pandas", "Scikit-learn", "Pickle", "Streamlit", "Plotly"],
    metrics: [
      { label: "Test Accuracy", value: "93.48%" },
      { label: "Macro F1", value: "0.91" },
      { label: "Sensors", value: "8 Streams" },
    ],
    bullets: [
      "Built a leakage-free chronological data pipeline training on 2023–2024 sensor logs (Temp, CH4, CO, O2, airflow, humidity, dust, pressure) and validating on unseen 2025 records.",
      "Trained a class-balanced Random Forest classifier for skewed hazard frequencies with real-time risk-gauge status alerts.",
      "Shipped an interactive Streamlit + Plotly operator dashboard with live simulation sliders and historical trend analytics.",
    ],
    source: "https://github.com/tanishqraj",
  },
];

export const leadership = [
  {
    role: "Core Member — Sponsorship & Editorial",
    org: "Google Developer Groups (GDG), Ranchi",
    period: "2026",
    description:
      "Managed sponsorship outreach, crafted editorial content, and coordinated on-ground execution for community developer events.",
  },
  {
    role: "Associate Coordinator",
    org: "Institution's Innovation Council (IIC), BIT Sindri",
    period: "2025 – 2026",
    description:
      "Organized innovation and entrepreneurial initiatives, supported event logistics, and drove technical and editorial communications.",
  },
];

export const achievements = [
  {
    title: "3rd Place — GFG x HnCC DSA Quiz Challenge",
    meta: "2026 · Competitive DSA",
    description:
      "Secured a podium finish among campus participants in the assessment by GeeksforGeeks and HnCC, BIT Sindri.",
  },
  {
    title: "Amazon ML Challenge 2026 Participant",
    meta: "Business Entity Resolution",
    description:
      "Processed 12.5M+ records (2.2M reference vs 10.3M noisy) with country-partitioned blocking and threshold tuning (~0.844 macro F0.5).",
  },
  {
    title: "Finalist — UDAAN UG Fellowship & Vibe-a-thon",
    meta: "IIC BIT Sindri, TEXMIN IIT (ISM) & IETE",
    description:
      "Selected among top student innovators for demonstrating the real-time coal mine early warning prototype.",
  },
  {
    title: "Regional Round — NTPC Electron Quiz",
    meta: "2025–26 · Ranchi",
    description:
      "Represented BIT Sindri at the Ranchi Regional Round of the national quiz competition.",
  },
];

export const resume = {
  summary:
    "B.Tech Computer Science undergraduate building full-stack MERN applications with an emphasis on multi-tenant architecture, transactional data integrity, and secure API design. Comfortable owning features end to end — from Mongoose schemas and Express middleware to responsive React interfaces — with consistent Java DSA practice and community leadership experience.",
  education: {
    school: "Birsa Institute of Technology, Sindri",
    degree: "B.Tech in Computer Science & Engineering",
    period: "Sept 2024 – Expected 2028",
  },
  skills: [
    {
      label: "Languages",
      value: "JavaScript (ES6+), Java, Python, SQL, HTML5, CSS3",
    },
    {
      label: "Backend",
      value:
        "Node.js, Express.js, REST APIs, JWT (HttpOnly Cookies), Joi Validation",
    },
    {
      label: "Frontend",
      value: "React, Tailwind CSS, Responsive Design, Framer Motion",
    },
    {
      label: "Database & Tools",
      value:
        "MongoDB Atlas, Mongoose, Git & GitHub, Postman",
    },
    {
      label: "CS Fundamentals",
      value:
        "Data Structures & Algorithms, OOP, DBMS, Operating Systems, Computer Networks",
    },
  ],
  projects: [
    {
      title: "Coaching ERP — Multi-Tenant Institute Management Platform",
      period: "Flagship Project",
      points: [
        "Built a full-stack platform serving 300+ students across 12 batches with institute-code login and dedicated Admin, Teacher, and Student portals using server-enforced tenant isolation.",
        "Engineered an ACID-transactional fee engine (withTransaction) with integer-paise arithmetic, oldest-due-first auto-allocation, proportional refunds, and atomic PDFKit receipts.",
        "Secured APIs with stateless JWT authentication in HttpOnly cookies, tokenVersion revocation, rate limiting, Joi validation, and single-flight 401 refresh handling in React.",
        "Implemented multi-board academic workflows with timetable conflict checks, S3-compatible database backups, and CSV/XLSX/PDF exports.",
      ],
      tech:
        "React, JavaScript, Tailwind CSS, Node.js, Express, MongoDB Atlas, Mongoose, Joi, PDFKit, ExcelJS",
    },
    {
      title:
        "Coal Mine Fire Prevention & Early Warning System — Hazard Monitoring",
      period: "Systems & Data Pipeline",
      points: [
        "Built a leakage-free chronological pipeline training on 2023–2024 sensor logs and validating on unseen 2025 records, reaching 93.48% test accuracy and 0.91 macro F1.",
        "Trained a class-balanced Random Forest for skewed hazard frequencies across 8 sensor streams with real-time risk-gauge status alerts.",
        "Shipped an interactive Streamlit + Plotly operator dashboard with live simulation sliders and historical trend analytics.",
      ],
      tech: "Python, Pandas, Scikit-learn, Pickle, Streamlit, Plotly",
    },
  ],
  activities: [
    {
      title: "Core Member — Sponsorship & Editorial, Google Developer Groups (GDG), Ranchi",
      period: "2026",
      points: [
        "Managed sponsorship outreach and crafted editorial content for community developer events.",
        "Coordinated on-ground execution across event teams.",
      ],
    },
    {
      title: "Associate Coordinator, Institution's Innovation Council (IIC), BIT Sindri",
      period: "2025 – 2026",
      points: [
        "Organized innovation and entrepreneurial initiatives and supported event logistics.",
        "Drove technical and editorial communications for council programs.",
      ],
    },
  ],
  awards: [
    "3rd Place — GFG x HnCC DSA Quiz Challenge, 2026 (Competitive DSA).",
    "Amazon ML Challenge 2026 — processed 12.5M+ records with country-partitioned blocking and threshold tuning (~0.844 macro F0.5).",
    "Finalist — UDAAN UG Fellowship & Vibe-a-thon, IIC BIT Sindri, TEXMIN IIT (ISM) & IETE, for the real-time coal mine early warning prototype.",
    "Regional Round — NTPC Electron Quiz, 2025–26, representing BIT Sindri at Ranchi.",
  ],
};
