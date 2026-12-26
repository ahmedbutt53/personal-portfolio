/** Name and brand colour of each technology (logos live in tech-icons.ts). */
export interface Tech {
  label: string;
  /** Brand colour, brightened where needed so it reads on the dark background. */
  color: string;
}

export const tech = {
  javascript: { label: "JavaScript", color: "#F7DF1E" },
  python: { label: "Python", color: "#5A9FD4" },
  pythonMl: { label: "Python (ML)", color: "#5A9FD4" },
  php: { label: "PHP", color: "#8892BF" },
  dart: { label: "Dart", color: "#40C4FF" },
  java: { label: "Java", color: "#F89820" },
  cpp: { label: "C++", color: "#659AD2" },
  c: { label: "C", color: "#A8B9CC" },
  react: { label: "React.js", color: "#61DAFB" },
  nextjs: { label: "Next.js", color: "#FFFFFF" },
  html: { label: "HTML5", color: "#F16529" },
  css: { label: "CSS3", color: "#42A5F5" },
  bootstrap: { label: "Bootstrap", color: "#A47AF0" },
  chartjs: { label: "Chart.js", color: "#FF6384" },
  nodejs: { label: "Node.js", color: "#6CC24A" },
  django: { label: "Django", color: "#44B78B" },
  flask: { label: "Flask", color: "#E8EAF3" },
  fastapi: { label: "FastAPI", color: "#05BFA5" },
  laravel: { label: "Laravel", color: "#FF4A3D" },
  rest: { label: "RESTful APIs", color: "#A5B4FC" },
  jwt: { label: "JWT Auth", color: "#FB5B8D" },
  whatsapp: { label: "WhatsApp API", color: "#25D366" },
  mysql: { label: "MySQL", color: "#5B9BD5" },
  mongodb: { label: "MongoDB", color: "#4DB33D" },
  firebase: { label: "Firebase", color: "#FFCA28" },
  firestore: { label: "Cloud Firestore", color: "#FFA000" },
  flutter: { label: "Flutter", color: "#54C5F8" },
  firebaseAuth: { label: "Firebase Auth", color: "#FFCA28" },
  llm: { label: "LLM Integration", color: "#C084FC" },
  chatbot: { label: "AI Chatbots", color: "#22D3EE" },
  ml: { label: "Predictive ML", color: "#F59E0B" },
  n8n: { label: "n8n", color: "#EA4B71" },
  git: { label: "Git", color: "#F05032" },
  github: { label: "GitHub", color: "#E8EAF3" },
  gitlab: { label: "GitLab", color: "#FC6D26" },
  docker: { label: "Docker", color: "#2496ED" },
  postman: { label: "Postman", color: "#FF6C37" },
  ckeditor: { label: "CKEditor", color: "#38BDF8" },
} satisfies Record<string, Tech>;

export type TechKey = keyof typeof tech;
