/**
 * All portfolio content lives here, taken from the CV.
 * Update this file to change the text on the site; `**text**` renders as highlighted text.
 */
import type { TechKey } from "./tech";

/** Names of the icons used by the content below (mapped to components in lib/icons.ts). */
export type IconKey =
  | "bot"
  | "brain"
  | "chart"
  | "code"
  | "database"
  | "file"
  | "gauge"
  | "layers"
  | "message"
  | "monitor"
  | "server"
  | "shield"
  | "smartphone"
  | "terminal"
  | "users"
  | "workflow";

export const profile = {
  name: "Ahmad Ali",
  role: "Full-Stack Web Developer",
  tagline: "Building fast, secure & intelligent web experiences",
  location: "Rawalpindi, Pakistan",
  email: "buttahmeddd51@gmail.com",
  phone: "+92 337 7089909",
  phoneHref: "tel:+923377089909",
  /** WhatsApp number in international format without "+", for wa.me links. */
  whatsapp: "923377089909",
  /** Opens a WhatsApp chat with a greeting, so you can tell the message came from the portfolio. */
  whatsappHref: `https://wa.me/923377089909?text=${encodeURIComponent("Hi Ahmad, I found your portfolio and would like to connect.")}`,
  github: "https://github.com/ahmedbutt53",
  githubHandle: "ahmedbutt53",
  cv: "/Ahmad_Ali_CV.pdf",
  photo: "/images/ahmad-ali.jpg",
  current: { title: "Web Developer", company: "NoteWander" },
  /** Phrases cycled by the typewriter in the hero: "I build …" */
  building: [
    "Next.js & Firebase products",
    "secure RESTful APIs",
    "LLM-powered features",
    "n8n workflow automations",
    "Flutter mobile apps",
  ],
  heroIntro:
    "Computer Science graduate engineering fast, secure and scalable web applications, from responsive interfaces to production-ready APIs. Currently shipping Next.js and Firebase features at NoteWander.",
  /** CV profile, split into paragraphs. */
  summary: [
    "Full-stack web developer and Computer Science graduate who engineers **fast, secure and scalable** web applications, from responsive interfaces to production-ready APIs. Currently shipping **Next.js** and **Firebase** features at **NoteWander**, with hands-on depth in **React.js**, **Node.js**, **Django**, **Flask**, **Laravel** and **PHP**.",
    "Adept at designing secure **RESTful APIs**, implementing robust authentication and testing endpoints in **Postman**. Brings a distinctive edge in **LLM integrations**, **n8n** workflow automation and **Flutter** mobile apps, all grounded in clean, modular, performance-first code.",
  ],
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

export const education = {
  degree: "Bachelor of Science in Computer Science",
  school: "COMSATS University Islamabad, Wah Campus",
  period: "2022 – 2026",
};

export const coreStrengths = [
  "Clean, modular architecture",
  "Performance optimization",
  "Auth & role-based access",
  "API design & Postman testing",
  "Responsive, user-centric UI",
  "Agile teamwork & reviews",
];

export interface FocusArea {
  title: string;
  description: string;
  icon: IconKey;
  stack: TechKey[];
  /** Tailwind gradient classes for the icon tile. */
  accent: string;
  glow: string;
}

export const focusAreas: FocusArea[] = [
  {
    title: "Full-Stack Web",
    description: "Next.js, React.js and Node.js apps backed by secure, well-tested APIs.",
    icon: "layers",
    stack: ["nextjs", "react", "nodejs", "rest"],
    accent: "from-cyan-400 to-blue-500",
    glow: "rgba(34, 211, 238, 0.16)",
  },
  {
    title: "AI Integration",
    description: "LLM-powered features, AI chatbots and predictive ML models.",
    icon: "brain",
    stack: ["llm", "chatbot", "ml"],
    accent: "from-violet-400 to-fuchsia-500",
    glow: "rgba(167, 139, 250, 0.18)",
  },
  {
    title: "Workflow Automation",
    description: "n8n workflows that streamline customer interactions and order processing.",
    icon: "workflow",
    stack: ["n8n"],
    accent: "from-pink-400 to-rose-500",
    glow: "rgba(244, 114, 182, 0.16)",
  },
  {
    title: "Cross-Platform Mobile",
    description: "Flutter apps with Firebase authentication and real-time data.",
    icon: "smartphone",
    stack: ["flutter", "firebaseAuth", "firebase"],
    accent: "from-emerald-400 to-teal-500",
    glow: "rgba(52, 211, 153, 0.16)",
  },
];

export interface SkillGroup {
  title: string;
  icon: IconKey;
  items: TechKey[];
}

export const skillGroups: SkillGroup[] = [
  { title: "Languages", icon: "code", items: ["javascript", "python", "php", "dart", "java", "cpp", "c"] },
  { title: "Front-End", icon: "monitor", items: ["react", "nextjs", "html", "css", "bootstrap", "chartjs"] },
  {
    title: "Back-End & APIs",
    icon: "server",
    items: ["nodejs", "django", "flask", "fastapi", "laravel", "rest", "jwt", "whatsapp"],
  },
  { title: "Databases & Cloud", icon: "database", items: ["mysql", "mongodb", "firebase", "firestore"] },
  { title: "Mobile", icon: "smartphone", items: ["flutter", "firebaseAuth"] },
  { title: "AI & Automation", icon: "brain", items: ["llm", "chatbot", "ml", "n8n"] },
  { title: "Tools & DevOps", icon: "terminal", items: ["git", "github", "gitlab", "docker", "postman"] },
];

export interface Experience {
  role: string;
  company: string;
  /** Shown only when the CV gives it. */
  period?: string;
  location?: string;
  type?: string;
  current?: boolean;
  bullets: string[];
  stack?: TechKey[];
}

export const experience: Experience[] = [
  {
    role: "Web Developer",
    company: "NoteWander",
    period: "Jun 2026 – Present",
    location: "Remote",
    current: true,
    bullets: [
      "Engineer and maintain scalable product features with **Next.js** and **Firebase** in a fast-paced, remote-first startup environment.",
      "Craft responsive, intuitive interfaces using modern, component-driven front-end practices that keep the experience consistent across devices.",
      "Integrate **Firebase Authentication**, **Cloud Firestore** and supporting backend services that power core application functionality.",
      "Collaborate through code reviews, feature delivery and agile workflows.",
      "Diagnose bugs, tune performance and write clean, maintainable code.",
    ],
    stack: ["nextjs", "firebase", "firebaseAuth", "firestore"],
  },
  {
    role: "Full-Stack Web Intern",
    company: "Revotic AI Pvt Ltd",
    period: "Aug 2025 – Oct 2025",
    type: "Internship",
    bullets: [
      "Contributed to key builds, including an **e-commerce platform** and a **meal recommendation system**, developed with **React.js**, **Node.js** and **MongoDB**.",
      "Partnered on the design, development and maintenance of company websites, safeguarding both functionality and a polished user experience.",
      "Applied HTML, CSS, JavaScript, PHP, React.js and Node.js across the stack.",
      "Brainstormed with the team and turned shared ideas into working solutions.",
      "Boosted performance and reliability via clean code, debugging and tuning.",
    ],
    stack: ["react", "nodejs", "mongodb", "php", "javascript", "html", "css"],
  },
  {
    role: "Back-End Developer Intern",
    company: "DevelopersHub Corporation",
    type: "Internship",
    bullets: [
      "Selected to join a mentorship-driven tech community offering structured training, learning materials and collaborative resources.",
      "Built practical back-end skills on projects with real-world impact.",
      "Elevated code quality and delivered functional, industry-ready solutions.",
    ],
  },
  {
    role: "Web Development Intern",
    company: "SyntecxHub",
    type: "Internship",
    bullets: [
      "Tackled real-world web development projects, gaining practical exposure while strengthening a growing, hands-on portfolio.",
      "Developed web solutions aligned with company standards and best practices.",
      "Championed problem-solving, code quality and dependable project delivery.",
    ],
  },
];

export type ProjectVisualKind = "autofix" | "ams" | "meal" | "clinic" | "blood";

export interface ProjectLinks {
  live?: string;
  source?: string;
}

export interface FeaturedProject {
  title: string;
  subtitle: string;
  type: string;
  summary: string;
  bullets: string[];
  stack: TechKey[];
  highlights: { icon: IconKey; label: string }[];
  links: ProjectLinks;
  visual: ProjectVisualKind;
}

export const featuredProjects: FeaturedProject[] = [
  {
    title: "AutoFix",
    subtitle: "Intelligent Multi-Branch Vehicle Service Hub",
    type: "Final Year Project",
    summary:
      "Delivered a centralized web platform that streamlines automotive service operations across multiple branches.",
    bullets: [
      "Secured access with **JWT-based authentication** and **role-based dashboards**; shipped real-time booking, inventory management and payment integration.",
      "Embedded an **AI chatbot** and **predictive maintenance** (Random Forest, Gradient Boosting) to automate support and suggest proactive servicing.",
      "Enabled multi-branch analytics with **Chart.js** dashboards, alongside service-history tracking, notifications and customer feedback.",
    ],
    stack: ["react", "nodejs", "django", "fastapi", "pythonMl", "flutter", "firebase", "chartjs"],
    highlights: [
      { icon: "shield", label: "JWT & role-based dashboards" },
      { icon: "bot", label: "AI support chatbot" },
      { icon: "gauge", label: "Predictive maintenance" },
      { icon: "chart", label: "Multi-branch analytics" },
    ],
    links: {
      live: "https://auto-fix-intelligent-multibranch-v-ten.vercel.app",
      source: "https://github.com/ahmedbutt53/AutoFix-Intelligent-Multi-Branch-Vehicle-Service-Hub",
    },
    visual: "autofix",
  },
  {
    title: "Attendance Management System",
    subtitle: "Software House · Client-Based Development",
    type: "Client Project",
    summary: "Shipped a role-based attendance platform for students and employees.",
    bullets: [
      "Implemented attendance marking, leave management, attendance reports and automated grading driven by attendance records.",
      "Introduced a **CKEditor**-powered task module covering assignment, submission, approval and feedback workflows.",
      "Designed an admin dashboard for user management, attendance monitoring, leave approvals and report generation.",
      "Automated **WhatsApp** alerts for attendance updates, leave requests, task assignments and status changes.",
      "Configured role-based permissions for Students, Teachers, HR and Admins.",
    ],
    stack: ["laravel", "php", "mysql", "bootstrap", "ckeditor", "whatsapp"],
    highlights: [
      { icon: "users", label: "Students, Teachers, HR & Admins" },
      { icon: "file", label: "CKEditor task workflows" },
      { icon: "message", label: "Automated WhatsApp alerts" },
      { icon: "chart", label: "Reports & auto-grading" },
    ],
    links: {
      source: "https://github.com/ahmedbutt53/Attendance-Management-System-AMS-",
    },
    visual: "ams",
  },
];

export interface MoreProject {
  title: string;
  description: string;
  stack: TechKey[];
  links: ProjectLinks;
  visual: ProjectVisualKind;
}

export const moreProjects: MoreProject[] = [
  {
    title: "Meal Recommendation System",
    description:
      "Built a dynamic web app that serves personalized meal suggestions, with user authentication, full CRUD operations and MongoDB integration.",
    stack: ["react", "nodejs", "mongodb"],
    links: {},
    visual: "meal",
  },
  {
    title: "Clinic Appointment System",
    description:
      "Streamlined clinic workflows with appointment scheduling, patient-record management and a dedicated admin dashboard.",
    stack: ["laravel", "php", "mysql"],
    links: { source: "https://github.com/ahmedbutt53/Clinic-appointment-booking-system" },
    visual: "clinic",
  },
  {
    title: "Blood Donation Mobile App",
    description:
      "Created a real-time app that matches blood donors with recipients, powered by Firebase Authentication and a cloud database.",
    stack: ["flutter", "firebase"],
    links: { source: "https://github.com/ahmedbutt53/Blood-Donation-App" },
    visual: "blood",
  },
];

const technologyCount = skillGroups.reduce((total, group) => total + group.items.length, 0);

export const stats = [
  { value: experience.length, suffix: "", label: "Roles & internships" },
  { value: featuredProjects.length + moreProjects.length, suffix: "", label: "Featured projects" },
  { value: Math.floor(technologyCount / 5) * 5, suffix: "+", label: "Technologies" },
];
