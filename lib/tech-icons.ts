import type { ComponentType, CSSProperties } from "react";
import type { TechKey } from "./tech";
import { FaJava } from "react-icons/fa6";
import {
  SiBootstrap,
  SiC,
  SiChartdotjs,
  SiCplusplus,
  SiCss,
  SiDart,
  SiDjango,
  SiDocker,
  SiFastapi,
  SiFirebase,
  SiFlask,
  SiFlutter,
  SiGit,
  SiGithub,
  SiGitlab,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiLaravel,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostman,
  SiPython,
  SiReact,
  SiWhatsapp,
} from "react-icons/si";
import { ArrowLeftRight, Bot, BrainCircuit, FileText, ShieldCheck, TrendingUp, Workflow } from "lucide-react";

export type IconComponent = ComponentType<{
  className?: string;
  style?: CSSProperties;
  size?: string | number;
  "aria-hidden"?: boolean;
}>;

/** Logo for each technology. Only the server-rendered sprite imports this file. */
export const techIcons: Record<TechKey, IconComponent> = {
  javascript: SiJavascript,
  python: SiPython,
  pythonMl: SiPython,
  php: SiPhp,
  dart: SiDart,
  java: FaJava,
  cpp: SiCplusplus,
  c: SiC,
  react: SiReact,
  nextjs: SiNextdotjs,
  html: SiHtml5,
  css: SiCss,
  bootstrap: SiBootstrap,
  chartjs: SiChartdotjs,
  nodejs: SiNodedotjs,
  django: SiDjango,
  flask: SiFlask,
  fastapi: SiFastapi,
  laravel: SiLaravel,
  rest: ArrowLeftRight,
  jwt: SiJsonwebtokens,
  whatsapp: SiWhatsapp,
  mysql: SiMysql,
  mongodb: SiMongodb,
  firebase: SiFirebase,
  firestore: SiFirebase,
  flutter: SiFlutter,
  firebaseAuth: ShieldCheck,
  llm: BrainCircuit,
  chatbot: Bot,
  ml: TrendingUp,
  n8n: Workflow,
  git: SiGit,
  github: SiGithub,
  gitlab: SiGitlab,
  docker: SiDocker,
  postman: SiPostman,
  ckeditor: FileText,
};
