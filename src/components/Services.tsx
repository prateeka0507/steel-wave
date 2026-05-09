import { motion, useReducedMotion } from "framer-motion";

import { useMotionProfile } from "@/hooks/use-motion-profile";
import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  Building2,
  ClipboardList,
  Factory,
  FileQuestion,
  FileText,
  GitBranch,
  Layers,
  ListChecks,
  ScanSearch,
  Send,
  ShieldCheck,
} from "lucide-react";

const services: { Icon: LucideIcon; t: string; d: string }[] = [
  {
    Icon: ClipboardList,
    t: "Structural input review",
    d:
      "Gain a complete picture before execution. We review structural sets, scope sheets, and project requirements for accuracy from day one — including detailed review of drawings and documents, clear scope and deliverables, early identification of gaps, and a smooth workflow that minimizes rework.",
  },
  {
    Icon: FileQuestion,
    t: "Job study & RFI preparation",
    d:
      "Avoid delays by addressing issues early. We conduct a thorough job study to surface missing or unclear information and raise RFIs at the right time — with proactive communication so stakeholders resolve questions quickly and teams stay aligned.",
  },
  {
    Icon: Layers,
    t: "Tekla 3D modeling",
    d:
      "A precise Tekla model is the foundation of every project. We build each element to match engineering intent in a coordinated digital environment — supporting visualization, clash reduction, and confident progression into detailing, fabrication, and construction planning.",
  },
  {
    Icon: GitBranch,
    t: "Detailing workflow",
    d:
      "We convert approved design intent into a standardized detailing pipeline — turning concepts into fabrication-ready outputs through disciplined workflows, revision control, and clear handoffs between modeling, checking, and release.",
  },
  {
    Icon: FileText,
    t: "Shop drawings",
    d:
      "Fabrication-grade drawings verified against design — including assembly and part drawings, bills of materials, NC files for CNC equipment, and DXF outputs for cutting, packaged for shop use.",
  },
  {
    Icon: Building2,
    t: "Erection drawings",
    d:
      "Field packages that show how the steel goes together on site — marking plans, assembly sequencing, and bolt locations so erection crews can build safely and efficiently.",
  },
  {
    Icon: ShieldCheck,
    t: "Quality assurance (checking)",
    d:
      "Multi-stage checking so drawings are accurate and code-aligned before fabrication: model and GA review, connection checks against calculations, clash review with other trades, and BOM verification for quantities, weights, and grades.",
  },
  {
    Icon: ScanSearch,
    t: "Clash detection",
    d:
      "Structured coordination checks to minimize clashes between structural steel and adjacent systems — resolving issues in the model before they become costly field problems.",
  },
  {
    Icon: ListChecks,
    t: "BOM verification",
    d:
      "Auditable BOMs matched to the model — validating quantities, member marks, weights, and material grades so procurement and fabrication stay aligned.",
  },
  {
    Icon: Send,
    t: "Drawing submission & approval",
    d:
      "We manage submission and approval end to end: packages prepared to project standards, active tracking of review status, fast turnaround on comments, and coordinated resubmissions until approval is secured.",
  },
  {
    Icon: Factory,
    t: "Fabrication release",
    d:
      "Only verified, coordinated drawings are released for fabrication — clear packages for the shop, fewer surprises on site, and smoother execution from beam to erection.",
  },
  {
    Icon: BadgeCheck,
    t: "Final drawing verification",
    d:
      "Last-line verification before issue — dimensions, connections, and materials checked; design vs. detailing coordination confirmed; all comments incorporated; readable, error-reduced packages for fabrication and erection teams.",
  },
];

function Card({
  Icon,
  t,
  d,
  i,
}: {
  Icon: LucideIcon;
  t: string;
  d: string;
  i: number;
}) {
  const mp = useMotionProfile();
  const reduced = !!useReducedMotion();
  const delay = (i % 4) * (mp.isMobile ? 0.035 : 0.05);

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={mp.viewport}
      transition={
        reduced
          ? { duration: 0 }
          : { delay, duration: 0.42, ease: [0.22, 1, 0.36, 1] }
      }
      whileHover={mp.reduceMotion || mp.isMobile ? undefined : { y: -6, transition: { duration: 0.22 } }}
      whileTap={mp.tap}
      className="group neon-border relative flex flex-col overflow-hidden rounded-xl bg-card p-5 transition-shadow duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10 touch-manipulation active:shadow-md"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/[0.04] via-transparent to-accent/[0.06] opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-active:opacity-100" />
      <div className="relative flex items-start justify-between gap-3">
        <motion.span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15"
          whileHover={mp.reduceMotion ? undefined : { rotate: [0, -8, 8, 0], transition: { duration: 0.45 } }}
          whileTap={mp.tapSoft}
        >
          <Icon className="h-5 w-5" strokeWidth={1.75} />
        </motion.span>
        <span className="font-mono text-xs tabular-nums text-navy/35">{String(i + 1).padStart(2, "0")}</span>
      </div>
      <h3 className="relative mt-4 font-display text-base font-semibold leading-snug text-navy">{t}</h3>
      <p className="relative mt-2 text-sm leading-relaxed text-navy/65">{d}</p>
      <div className="relative mt-4 h-px w-0 bg-gradient-to-r from-primary to-accent opacity-0 transition-all duration-500 group-hover:w-full group-hover:opacity-80" />
    </motion.div>
  );
}

export function Services() {
  const reduced = !!useReducedMotion();

  return (
    <section id="services" className="relative overflow-hidden bg-secondary/50 py-24 md:py-28">
      <motion.div
        className="pointer-events-none absolute -left-32 top-1/3 h-80 w-80 rounded-full bg-primary/[0.08] blur-3xl"
        animate={reduced ? false : { scale: [1, 1.08, 1], opacity: [0.45, 0.65, 0.45] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute -right-32 bottom-1/4 h-80 w-80 rounded-full bg-accent/12 blur-3xl"
        animate={reduced ? false : { scale: [1.05, 1, 1.05], opacity: [0.5, 0.75, 0.5] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          className="mx-auto mb-12 max-w-2xl text-center md:mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <div className="section-eyebrow mb-3">Services</div>
          <h2 className="text-3xl font-bold tracking-tight text-navy md:text-5xl">
            A full <span className="text-gradient">detailing stack</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-navy/70 md:text-lg">
            From structural review and Tekla modeling through checking, approvals, and fabrication release — one connected
            process for students, fabricators, and project teams.
          </p>
        </motion.div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Card key={s.t} Icon={s.Icon} t={s.t} d={s.d} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
