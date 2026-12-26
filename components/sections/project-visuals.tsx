"use client";

import { motion } from "motion/react";
import {
  Bot,
  CalendarCheck,
  CalendarDays,
  ChartColumn,
  Clock,
  CreditCard,
  Droplet,
  Gauge,
  Heart,
  LayoutDashboard,
  MapPin,
  Package,
  Salad,
  Soup,
  Sparkles,
  Stethoscope,
  UserRound,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import type { ProjectVisualKind } from "@/lib/data";
import { asset } from "@/lib/site";
import { cn } from "@/lib/utils";

/*
 * Illustrated previews of each project's UI, drawn with HTML/CSS
 * (labels mirror the features listed on the CV).
 */

const ease = [0.22, 1, 0.36, 1] as const;

function Skeleton({ className }: { className?: string }) {
  return <span aria-hidden className={cn("block rounded-full", className)} />;
}

function BrowserFrame({
  url,
  light = false,
  children,
  className,
}: {
  url: string;
  light?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex h-full flex-col overflow-hidden rounded-xl border shadow-2xl",
        light ? "border-white/50 bg-white text-slate-700 shadow-black/40" : "border-white/10 bg-[#0a0f1f] text-slate-200 shadow-black/60",
        className,
      )}
    >
      <div
        className={cn(
          "flex shrink-0 items-center gap-2 border-b px-3 py-2",
          light ? "border-slate-200 bg-slate-100" : "border-white/10 bg-white/[0.03]",
        )}
      >
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span
          className={cn(
            "mx-auto max-w-[70%] truncate rounded-md px-3 py-0.5 font-mono text-[10px]",
            light ? "bg-white text-slate-500" : "bg-white/5 text-slate-400",
          )}
        >
          {url}
        </span>
        <span className="w-[42px]" aria-hidden />
      </div>
      <div className="relative min-h-0 flex-1">{children}</div>
    </div>
  );
}

function Bars({ heights, className, barClassName }: { heights: number[]; className?: string; barClassName?: string }) {
  return (
    <div className={cn("flex items-end gap-1.5", className)} aria-hidden>
      {heights.map((h, i) => (
        <motion.span
          key={i}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15 + i * 0.06, ease }}
          style={{ height: `${h}%` }}
          className={cn("block flex-1 origin-bottom rounded-t-md", barClassName)}
        />
      ))}
    </div>
  );
}

function TypingDots({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-1", className)} aria-hidden>
      {[0, 1, 2].map((i) => (
        <span key={i} className="h-1.5 w-1.5 animate-typing rounded-full bg-current" style={{ animationDelay: `${i * 0.18}s` }} />
      ))}
    </span>
  );
}

function FloatingCard({
  children,
  className,
  delay = 0.4,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay, ease }}
      className={cn("absolute z-10", className)}
    >
      <div className="animate-float" style={{ animationDelay: `${-delay * 4}s` }}>
        {children}
      </div>
    </motion.div>
  );
}

/* ---------- AutoFix: multi-branch service dashboard ---------- */
function AutoFixVisual() {
  const sideIcons = [LayoutDashboard, CalendarDays, Package, CreditCard, Bot];
  const kpis = [
    { label: "Bookings", Icon: CalendarDays, tone: "bg-blue-50 text-blue-600" },
    { label: "Inventory", Icon: Package, tone: "bg-amber-50 text-amber-600" },
    { label: "Payments", Icon: CreditCard, tone: "bg-emerald-50 text-emerald-600" },
  ];
  return (
    <>
      <BrowserFrame url="autofix · branch dashboard" light>
        <div className="flex h-full">
          <aside className="hidden w-12 shrink-0 flex-col items-center gap-2.5 border-r border-slate-200 bg-slate-50 py-3 sm:flex">
            {sideIcons.map((Icon, i) => (
              <span
                key={i}
                className={cn(
                  "grid h-7 w-7 place-items-center rounded-lg",
                  i === 0 ? "bg-blue-600 text-white shadow-md shadow-blue-600/30" : "text-slate-400",
                )}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden />
              </span>
            ))}
          </aside>
          <div className="flex min-w-0 flex-1 flex-col gap-2.5 p-3 sm:p-4">
            <div className="flex items-center justify-between gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset("/images/projects/autofix-logo.png")} alt="AutoFix logo" className="h-5 w-auto sm:h-6" />
              <div className="flex gap-1.5" aria-hidden>
                <Skeleton className="h-4 w-10 bg-blue-100 sm:w-12" />
                <Skeleton className="h-4 w-10 bg-slate-100 sm:w-12" />
                <Skeleton className="hidden h-4 w-12 bg-slate-100 sm:block" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {kpis.map(({ label, Icon, tone }) => (
                <div key={label} className="rounded-lg border border-slate-200 bg-white p-2 shadow-sm">
                  <span className={cn("grid h-6 w-6 place-items-center rounded-md", tone)}>
                    <Icon className="h-3.5 w-3.5" aria-hidden />
                  </span>
                  <p className="mt-1.5 truncate text-[10px] font-semibold text-slate-700 sm:text-[11px]">{label}</p>
                  <Skeleton className="mt-1 h-1.5 w-3/4 bg-slate-200" />
                </div>
              ))}
            </div>
            <div className="flex min-h-0 flex-1 flex-col rounded-lg border border-slate-200 bg-white p-2.5 shadow-sm">
              <div className="flex items-center justify-between text-[10px] font-semibold text-slate-500 sm:text-[11px]">
                <span className="inline-flex items-center gap-1">
                  <ChartColumn className="h-3 w-3 text-blue-600" aria-hidden />
                  Multi-branch analytics
                </span>
                <span className="flex gap-1" aria-hidden>
                  <span className="h-2 w-2 rounded-sm bg-blue-600" />
                  <span className="h-2 w-2 rounded-sm bg-sky-300" />
                </span>
              </div>
              <Bars
                heights={[38, 62, 48, 78, 56, 90, 66, 84, 58, 72]}
                className="mt-2 min-h-[3.5rem] flex-1"
                barClassName="bg-gradient-to-t from-blue-600 to-sky-400"
              />
            </div>
          </div>
        </div>
      </BrowserFrame>

      <FloatingCard className="-bottom-3 right-2 sm:bottom-auto sm:-right-3 sm:-top-4" delay={0.55}>
        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#0d1328]/95 px-3 py-2.5 shadow-xl shadow-black/50 backdrop-blur">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 text-white">
            <Bot className="h-4 w-4" aria-hidden />
          </span>
          <div>
            <p className="text-[11px] font-semibold text-white">AI assistant</p>
            <TypingDots className="mt-1 text-cyan-300" />
          </div>
        </div>
      </FloatingCard>
      <FloatingCard className="-bottom-4 -left-3 hidden sm:block" delay={0.75}>
        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#0d1328]/95 px-3 py-2.5 shadow-xl shadow-black/50 backdrop-blur">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-white">
            <Gauge className="h-4 w-4" aria-hidden />
          </span>
          <div>
            <p className="text-[11px] font-semibold text-white">Predictive maintenance</p>
            <p className="text-[10px] text-slate-400">Random Forest · Gradient Boosting</p>
          </div>
        </div>
      </FloatingCard>
    </>
  );
}

/* ---------- Attendance Management System ---------- */
const attendancePattern = [
  "p", "p", "l", "p", "p", "w", "w",
  "p", "a", "p", "p", "p", "w", "w",
  "p", "p", "p", "l", "p", "w", "w",
  "p", "p", "a", "p", "p", "w", "w",
];
const attendanceTone: Record<string, string> = {
  p: "bg-emerald-400/80",
  l: "bg-amber-400/80",
  a: "bg-rose-400/80",
  w: "bg-white/[0.06]",
};

function AmsVisual() {
  const roles = ["Students", "Teachers", "HR", "Admins"];
  return (
    <>
      <BrowserFrame url="ams · admin dashboard">
        <div className="flex h-full flex-col gap-3 p-3 sm:p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-[12px] font-semibold text-white">
              <span className="grid h-6 w-6 place-items-center rounded-md bg-emerald-500/20 text-emerald-300">
                <CalendarCheck className="h-3.5 w-3.5" aria-hidden />
              </span>
              Attendance
            </span>
            <div className="flex gap-1">
              {roles.map((role, i) => (
                <span
                  key={role}
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[9px] font-medium sm:text-[10px]",
                    i === 0 ? "bg-emerald-400/20 text-emerald-200" : "bg-white/5 text-slate-400",
                    i > 1 && "hidden sm:inline",
                  )}
                >
                  {role}
                </span>
              ))}
            </div>
          </div>

          <div className="grid min-h-0 flex-1 grid-cols-[1.4fr_1fr] gap-3">
            <div className="flex flex-col rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
              <div className="mb-2 grid grid-cols-7 gap-1 text-center text-[8px] font-medium text-slate-500" aria-hidden>
                {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                  <span key={i}>{d}</span>
                ))}
              </div>
              <div className="grid flex-1 grid-cols-7 gap-1">
                {attendancePattern.map((state, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.4 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + i * 0.018, ease }}
                    className={cn("min-h-3 rounded-[4px]", attendanceTone[state])}
                    aria-hidden
                  />
                ))}
              </div>
              <div className="mt-2 flex gap-2.5 text-[8px] text-slate-400 sm:text-[9px]" aria-hidden>
                <span className="inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Present
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  Leave
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                  Absent
                </span>
              </div>
            </div>
            <div className="flex min-h-0 flex-col gap-2">
              <div className="flex-1 rounded-lg border border-white/10 bg-white/[0.03] p-2">
                <p className="text-[9px] font-semibold text-slate-300 sm:text-[10px]">Leave requests</p>
                {[0, 1].map((row) => (
                  <div key={row} className="mt-1.5 flex items-center gap-1.5">
                    <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-white/10 text-slate-300">
                      <UserRound className="h-2.5 w-2.5" aria-hidden />
                    </span>
                    <Skeleton className="h-1.5 flex-1 bg-white/10" />
                    <span className="rounded-full bg-emerald-400/20 px-1.5 text-[8px] text-emerald-200">✓</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-1 flex-col rounded-lg border border-white/10 bg-white/[0.03] p-2">
                <p className="text-[9px] font-semibold text-slate-300 sm:text-[10px]">Reports</p>
                <Bars
                  heights={[55, 80, 45, 90, 70]}
                  className="mt-1.5 min-h-6 flex-1"
                  barClassName="bg-gradient-to-t from-emerald-500 to-teal-300"
                />
              </div>
            </div>
          </div>
        </div>
      </BrowserFrame>

      <FloatingCard className="-bottom-3 left-3 sm:-bottom-4 sm:-left-3" delay={0.6}>
        <div className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#0d1328]/95 px-3 py-2.5 shadow-xl shadow-black/50 backdrop-blur">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[#25D366] text-white">
            <SiWhatsapp className="h-4 w-4" aria-hidden />
          </span>
          <div>
            <p className="text-[11px] font-semibold text-white">Leave request approved</p>
            <p className="text-[10px] text-slate-400">Automated WhatsApp alert</p>
          </div>
        </div>
      </FloatingCard>
      <FloatingCard className="-right-3 -top-4 hidden sm:block" delay={0.8}>
        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#0d1328]/95 px-3 py-2 shadow-xl shadow-black/50 backdrop-blur">
          <Users className="h-4 w-4 text-emerald-300" aria-hidden />
          <p className="text-[11px] font-semibold text-white">Role-based access</p>
        </div>
      </FloatingCard>
    </>
  );
}

/* ---------- Meal Recommendation System ---------- */
function MealVisual() {
  const meals = [
    { Icon: Salad, tone: "from-lime-400/30 to-emerald-500/20 text-lime-300" },
    { Icon: Soup, tone: "from-amber-400/30 to-orange-500/20 text-amber-300" },
    { Icon: UtensilsCrossed, tone: "from-rose-400/30 to-pink-500/20 text-rose-300" },
  ];
  return (
    <BrowserFrame url="meals · for you">
      <div className="flex h-full flex-col gap-2.5 p-3">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-white">
          <Sparkles className="h-3.5 w-3.5 text-amber-300" aria-hidden />
          Recommended for you
        </div>
        <div className="grid flex-1 grid-cols-3 gap-2">
          {meals.map(({ Icon, tone }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.1, ease }}
              className="flex flex-col rounded-lg border border-white/10 bg-white/[0.03] p-1.5"
            >
              <span className={cn("grid flex-1 place-items-center rounded-md bg-gradient-to-br", tone)}>
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <span className="mt-1.5 flex items-center justify-between gap-1">
                <Skeleton className="h-1.5 w-3/5 bg-white/15" />
                <Heart className={cn("h-3 w-3", i === 0 ? "fill-rose-400 text-rose-400" : "text-slate-500")} aria-hidden />
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  );
}

/* ---------- Clinic Appointment System ---------- */
function ClinicVisual() {
  const slots = ["09:00", "10:30", "12:00", "14:30", "16:00", "17:30"];
  return (
    <BrowserFrame url="clinic · appointments">
      <div className="grid h-full grid-cols-[1fr_1.2fr] gap-2.5 p-3">
        <div className="flex flex-col rounded-lg border border-white/10 bg-white/[0.03] p-2">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-white">
            <Stethoscope className="h-3.5 w-3.5 text-sky-300" aria-hidden />
            Patients
          </span>
          {[0, 1, 2].map((row) => (
            <div key={row} className="mt-2 flex items-center gap-1.5">
              <span className="h-4 w-4 shrink-0 rounded-full bg-gradient-to-br from-sky-400/50 to-indigo-500/50" />
              <Skeleton className="h-1.5 flex-1 bg-white/10" />
            </div>
          ))}
        </div>
        <div className="flex flex-col rounded-lg border border-white/10 bg-white/[0.03] p-2">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-white">
            <Clock className="h-3.5 w-3.5 text-sky-300" aria-hidden />
            Available slots
          </span>
          <div className="mt-2 grid flex-1 grid-cols-2 content-start gap-1.5">
            {slots.map((slot, i) => (
              <motion.span
                key={slot}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.15 + i * 0.06, ease }}
                className={cn(
                  "rounded-md py-1 text-center font-mono text-[9px]",
                  i === 2 ? "bg-sky-400 font-semibold text-[#06121f]" : "bg-white/[0.06] text-slate-300",
                )}
              >
                {slot}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

/* ---------- Blood Donation Mobile App ---------- */
function BloodVisual() {
  const donors = ["O+", "A−", "B+"];
  return (
    <div className="flex h-full items-center justify-center gap-4">
      <div className="relative h-full max-h-[15rem] w-[8.5rem] rounded-[1.6rem] border-[5px] border-[#1c2238] bg-[#0a0f1f] p-2 shadow-2xl shadow-black/60">
        <span className="absolute left-1/2 top-1 h-1.5 w-10 -translate-x-1/2 rounded-full bg-[#1c2238]" aria-hidden />
        <div className="mt-2 flex items-center justify-between">
          <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-white">
            <Droplet className="h-3 w-3 fill-rose-500 text-rose-500" aria-hidden />
            Donors
          </span>
          <MapPin className="h-3 w-3 text-rose-300" aria-hidden />
        </div>
        <div className="mt-2 space-y-1.5">
          {donors.map((group, i) => (
            <motion.div
              key={group}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.12, ease }}
              className="flex items-center gap-1.5 rounded-lg bg-white/[0.05] p-1.5"
            >
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-rose-500/20 text-[8px] font-bold text-rose-300">
                {group}
              </span>
              <Skeleton className="h-1.5 flex-1 bg-white/15" />
            </motion.div>
          ))}
        </div>
        <span className="mt-2 block rounded-lg bg-gradient-to-r from-rose-500 to-pink-500 py-1 text-center text-[8px] font-semibold text-white">
          Find a match
        </span>
      </div>
      <div className="hidden flex-col gap-2 sm:flex">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 text-white shadow-lg shadow-rose-500/30">
          <Droplet className="h-6 w-6 fill-white/90" aria-hidden />
        </span>
        <span className="rounded-full bg-white/[0.06] px-2.5 py-1 text-[10px] font-medium text-rose-200">Real-time</span>
      </div>
    </div>
  );
}

const visualTheme: Record<ProjectVisualKind, string> = {
  autofix: "from-blue-600/30 via-indigo-600/20 to-cyan-500/20",
  ams: "from-emerald-500/25 via-teal-600/15 to-cyan-600/20",
  meal: "from-amber-500/25 via-orange-600/15 to-lime-500/15",
  clinic: "from-sky-500/25 via-blue-600/15 to-indigo-600/20",
  blood: "from-rose-500/25 via-pink-600/15 to-red-600/20",
};

const visuals: Record<ProjectVisualKind, () => React.JSX.Element> = {
  autofix: AutoFixVisual,
  ams: AmsVisual,
  meal: MealVisual,
  clinic: ClinicVisual,
  blood: BloodVisual,
};

export function ProjectVisual({
  kind,
  size = "lg",
  className,
}: {
  kind: ProjectVisualKind;
  size?: "lg" | "sm";
  className?: string;
}) {
  const Visual = visuals[kind];
  return (
    <div
      className={cn(
        "group/visual relative isolate overflow-hidden border border-line bg-gradient-to-br",
        visualTheme[kind],
        size === "lg" ? "aspect-[16/11] rounded-3xl p-5 sm:p-8" : "aspect-[16/10] rounded-2xl p-4",
        className,
      )}
    >
      <div
        aria-hidden
        className="bg-dots absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
      />
      <div
        aria-hidden
        className="absolute -right-16 -top-16 -z-10 h-56 w-56 rounded-full bg-white/10 blur-3xl transition-transform duration-700 group-hover/visual:scale-125"
      />
      <div className="relative h-full transition-transform duration-700 ease-out group-hover/visual:scale-[1.03]">
        <Visual />
      </div>
    </div>
  );
}
