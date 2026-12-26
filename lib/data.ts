/**
 * All portfolio content lives here, taken from the CV (project details also from the project code).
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
  | "workflow"
  | "calendar"
  | "clipboard"
  | "droplet"
  | "heart"
  | "utensils"
  | "wrench";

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

export interface ProjectFeatureGroup {
  title: string;
  icon: IconKey;
  items: string[];
}

/** The full write-up shown in a project's "View details" dialog. */
export interface ProjectDetails {
  /** Short id for the dialog, e.g. "autofix". */
  slug: string;
  overview: string;
  facts: { label: string; value: string }[];
  features: ProjectFeatureGroup[];
  /** How the pieces fit together, step by step. */
  workflow: string[];
  stackByLayer: { layer: string; items: string[] }[];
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
  details: ProjectDetails;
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
    details: {
      slug: "autofix",
      overview:
        "AutoFix puts every branch of a vehicle service business on one platform. Customers book, pay for and track services online, branch managers run their workshop from a dedicated dashboard, and admins follow bookings, revenue and feedback across all branches. An AI chatbot answers customer questions, and machine-learning models predict when a vehicle needs maintenance.",
      facts: [
        { label: "User roles", value: "Customer, branch manager, admin" },
        { label: "Architecture", value: "React app, Django REST API, FastAPI AI service" },
        { label: "AI", value: "Chatbot and maintenance prediction" },
        { label: "Real-time", value: "Live booking tracking and notifications" },
      ],
      features: [
        {
          title: "For customers",
          icon: "users",
          items: [
            "Sign up with **email OTP verification**, log in with **JWT** and reset a forgotten password by OTP.",
            "Save vehicles (make, model, year, licence plate) and book a service at any branch for a chosen date and time.",
            "Pay by card with **Stripe**, with saved cards, payment history and refunds.",
            "Follow each booking live, from pending to confirmed to completed, on a progress tracker.",
            "Service history, in-app notifications, and a rating and feedback after every service.",
          ],
        },
        {
          title: "For branch managers",
          icon: "wrench",
          items: [
            "A service-centre dashboard to manage the branch's bookings and assign staff to each job.",
            "Services with prices and durations, and staff with their shifts.",
            "Inventory of parts, fluids, tools and accessories, flagged **low** or **critical** automatically when stock falls below its minimum.",
            "Branch profile with photos and opening hours for each day of the week.",
            "Branch reports with line, bar and pie charts.",
          ],
        },
        {
          title: "For admins",
          icon: "chart",
          items: [
            "An overview of active branches, active users, total bookings and total revenue.",
            "One panel to manage branches, users, bookings, payments and customer feedback.",
            "Reports and analytics across all branches.",
          ],
        },
        {
          title: "AI and automation",
          icon: "brain",
          items: [
            "**AI chatbot**: a neural-network intent classifier (**TensorFlow/Keras** with **NLTK**) trained on 23 intents, from bookings and prices to symptoms such as strange noises or warning lights.",
            "**Predictive maintenance**: a **Random Forest** model predicts whether a vehicle needs service and a **Gradient Boosting** model predicts which type, from 14 features such as mileage, age and brake, battery and tyre condition. Both use SMOTE class balancing and hyperparameter search.",
            "Scheduled jobs send booking reminders 24 hours and 1 hour ahead, send maintenance reminders based on each service's interval (an oil change every 3 months, for example), mark past bookings as completed and retry assigning pending ones.",
          ],
        },
      ],
      workflow: [
        "The **React** app talks to a **Django REST API** secured with JWT. Booking progress and notifications stream over **WebSockets** (Django Channels).",
        "Django stores data in **MySQL**, takes card payments through **Stripe** (with webhooks) and runs scheduled jobs with **APScheduler**.",
        "Chat messages and diagnosis requests go to a **FastAPI** service that hosts the chatbot and the maintenance models.",
        "**Docker Compose** runs MySQL, Django, React and FastAPI together, and the front end is deployed on **Vercel**.",
      ],
      stackByLayer: [
        { layer: "Front end", items: ["React.js", "React Router", "Bootstrap", "Recharts", "Framer Motion", "Stripe Elements", "Axios"] },
        { layer: "Back end", items: ["Django 5", "Django REST Framework", "Simple JWT", "Django Channels", "APScheduler", "Stripe API"] },
        { layer: "AI / ML", items: ["Python", "FastAPI", "TensorFlow / Keras", "NLTK", "scikit-learn", "imbalanced-learn", "pandas"] },
        { layer: "Data & DevOps", items: ["MySQL", "Docker Compose", "Vercel"] },
      ],
    },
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
    details: {
      slug: "ams",
      overview:
        "Built at a software house for a client, this platform lets students and employees mark daily attendance, apply for leave and complete assigned tasks, while admins approve requests, correct records and generate reports. Every important update also reaches the user on WhatsApp.",
      facts: [
        { label: "User roles", value: "Student, teacher, HR, admin" },
        { label: "Modules", value: "Attendance, leave, tasks, grades, reports" },
        { label: "Notifications", value: "WhatsApp through the Twilio API" },
        { label: "Platform", value: "Laravel web app with MySQL" },
      ],
      features: [
        {
          title: "Attendance",
          icon: "calendar",
          items: [
            "One-click daily check-in that blocks a second entry for the same day.",
            "Admins can add, correct or remove any attendance record for a student.",
            "A full attendance history for every user.",
          ],
        },
        {
          title: "Automated grading",
          icon: "gauge",
          items: [
            "A monthly grade from A to F based on days present (A from 26 days, B from 20, C from 15, D from 10).",
            "Present, absent and approved-leave days are stored for each month, and grades recalculate whenever attendance or leave changes.",
          ],
        },
        {
          title: "Leave management",
          icon: "clipboard",
          items: [
            "Users apply for leave with dates and a reason.",
            "Admins approve or reject each request with comments, and approved leave counts in reports and grades.",
          ],
        },
        {
          title: "Tasks",
          icon: "file",
          items: [
            "Admins write tasks in a **CKEditor** rich-text editor and assign them to selected students.",
            "Students submit their work, and admins approve or reject each submission with written feedback.",
            "Every task shows how many submissions came in and how many were approved.",
          ],
        },
        {
          title: "Reports and admin panel",
          icon: "chart",
          items: [
            "Student reports for any date range, with present, absent and leave days.",
            "System-wide reports across all users.",
            "Student management with each student's attendance and grade history.",
          ],
        },
        {
          title: "Roles and WhatsApp alerts",
          icon: "message",
          items: [
            "Custom roles and permissions: create, edit and delete roles and assign them to users, with a separate admin login.",
            "Automatic **WhatsApp** messages when attendance is marked or changed, a leave request is submitted, approved or rejected, a task is assigned and a submission is reviewed.",
          ],
        },
      ],
      workflow: [
        "Users sign in to a dashboard for their role, and admins sign in separately to the admin panel.",
        "Laravel controllers validate each action and save it to **MySQL** through Eloquent models.",
        "Attendance and leave changes recalculate that month's grade automatically.",
        "A dedicated WhatsApp service sends each alert through **Twilio**, with a log mode for development.",
      ],
      stackByLayer: [
        { layer: "Back end", items: ["Laravel", "PHP", "Eloquent ORM", "Route middleware"] },
        { layer: "Front end", items: ["Blade templates", "Custom CSS", "CKEditor"] },
        { layer: "Database", items: ["MySQL"] },
        { layer: "Integrations", items: ["Twilio WhatsApp API"] },
      ],
    },
  },
];

export interface MoreProject {
  title: string;
  /** Short label shown above the title in the details dialog. */
  type: string;
  description: string;
  stack: TechKey[];
  links: ProjectLinks;
  visual: ProjectVisualKind;
  details: ProjectDetails;
}

export const moreProjects: MoreProject[] = [
  {
    title: "Meal Recommendation System",
    type: "Full-stack web app",
    description:
      "Built a dynamic web app that serves personalized meal suggestions, with user authentication, full CRUD operations and MongoDB integration.",
    stack: ["react", "nodejs", "mongodb"],
    links: {},
    visual: "meal",
    details: {
      slug: "meal",
      overview:
        "A full-stack web app that suggests meals tailored to each user. People create an account, manage their data through full create, read, update and delete operations, and get personalised meal suggestions, with everything stored in MongoDB.",
      facts: [
        { label: "Focus", value: "Personalised meal suggestions" },
        { label: "Stack", value: "React.js, Node.js, MongoDB" },
        { label: "Core features", value: "User accounts and full CRUD" },
      ],
      features: [
        {
          title: "What it does",
          icon: "utensils",
          items: [
            "Personalised meal suggestions for each user.",
            "User accounts with sign-up and login.",
            "Full CRUD: create, view, update and delete data.",
            "Data stored and queried in **MongoDB**.",
          ],
        },
      ],
      workflow: [
        "A **React.js** front end where users browse suggestions and manage their data.",
        "A **Node.js** back end that handles authentication and the CRUD operations.",
        "**MongoDB** stores users and meal data.",
      ],
      stackByLayer: [
        { layer: "Front end", items: ["React.js"] },
        { layer: "Back end", items: ["Node.js"] },
        { layer: "Database", items: ["MongoDB"] },
      ],
    },
  },
  {
    title: "Clinic Appointment System",
    type: "Web app",
    description:
      "Streamlined clinic workflows with appointment scheduling, patient-record management and a dedicated admin dashboard.",
    stack: ["laravel", "php", "mysql"],
    links: { source: "https://github.com/ahmedbutt53/Clinic-appointment-booking-system" },
    visual: "clinic",
    details: {
      slug: "clinic",
      overview:
        "A clinic management web app where staff register patients, book appointments with doctors and manage every appointment from one dashboard, behind secure logins.",
      facts: [
        { label: "Framework", value: "Laravel 12 on PHP 8.2" },
        { label: "Records", value: "Patients, doctors, appointments" },
        { label: "Sign-in", value: "Laravel Breeze" },
      ],
      features: [
        {
          title: "Appointments",
          icon: "calendar",
          items: [
            "Book an appointment by choosing the doctor, the patient and the date.",
            "View, edit and delete appointments, and track the status of each one.",
            "Doctors are stored with their specialization.",
          ],
        },
        {
          title: "Patients",
          icon: "users",
          items: [
            "Patient registration with validated name, email and phone number.",
            "Each email can be registered only once, so patient records stay unique.",
          ],
        },
        {
          title: "Accounts and security",
          icon: "shield",
          items: [
            "Login, registration, password reset and email verification with **Laravel Breeze**.",
            "Profile management, and pages that only signed-in users can open.",
          ],
        },
      ],
      workflow: [
        "**Blade** views styled with **Tailwind CSS** and **Alpine.js**, bundled with **Vite**.",
        "Laravel resource controllers validate every request before saving it.",
        "Eloquent models link each appointment to a doctor and a patient in **MySQL**.",
      ],
      stackByLayer: [
        { layer: "Back end", items: ["Laravel 12", "PHP 8.2", "Eloquent ORM", "Laravel Breeze"] },
        { layer: "Front end", items: ["Blade", "Tailwind CSS", "Alpine.js", "Vite"] },
        { layer: "Database", items: ["MySQL"] },
      ],
    },
  },
  {
    title: "Blood Donation Mobile App",
    type: "Mobile app",
    description:
      "Created a real-time app that matches blood donors with recipients, powered by Firebase Authentication and a cloud database.",
    stack: ["flutter", "firebase"],
    links: { source: "https://github.com/ahmedbutt53/Blood-Donation-App" },
    visual: "blood",
    details: {
      slug: "blood",
      overview:
        "A Flutter app that connects blood donors with people who need blood. After signing up, users choose to donate or to request blood, and donor lists and requests update in real time.",
      facts: [
        { label: "Platform", value: "Flutter for Android, iOS and web" },
        { label: "Back end", value: "Firebase Authentication and Cloud Firestore" },
        { label: "User roles", value: "Donor, receiver" },
      ],
      features: [
        {
          title: "Accounts and roles",
          icon: "users",
          items: [
            "Email and password sign-up and login with **Firebase Authentication**.",
            "Users choose a role: donor, to donate blood, or receiver, to request blood for themselves or someone else.",
            "A profile screen to keep details up to date.",
          ],
        },
        {
          title: "Donors",
          icon: "heart",
          items: [
            "Donors register their blood group, units available, location and contact number.",
            "A donor list with search by name or location and a blood-group filter.",
          ],
        },
        {
          title: "Blood requests",
          icon: "droplet",
          items: [
            "Receivers post requests with blood group, units needed, location, contact number and urgency: low, medium, high or critical.",
            "Users see the requests that match their blood group, and request lists show the newest first.",
          ],
        },
      ],
      workflow: [
        "**Firebase Authentication** handles sign-up and login.",
        "Donor and receiver details are saved to **Cloud Firestore**.",
        "Lists listen to live Firestore streams, so new donors and requests appear instantly.",
      ],
      stackByLayer: [
        { layer: "Mobile", items: ["Flutter", "Dart"] },
        { layer: "Back end", items: ["Firebase Authentication", "Cloud Firestore"] },
      ],
    },
  },
];

const technologyCount = skillGroups.reduce((total, group) => total + group.items.length, 0);

export const stats = [
  { value: experience.length, suffix: "", label: "Roles & internships" },
  { value: featuredProjects.length + moreProjects.length, suffix: "", label: "Featured projects" },
  { value: Math.floor(technologyCount / 5) * 5, suffix: "+", label: "Technologies" },
];
