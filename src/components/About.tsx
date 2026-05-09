import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1600;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.floor(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <span ref={ref}>
      {n.toLocaleString()}
      {suffix}
    </span>
  );
}

const stats = [
  { n: 180, s: "+", l: "Students placed in industry roles" },
  { n: 8, s: "+", l: "Years as authorized Tekla training center" },
  { n: 99, s: "%", l: "Model & drawing accuracy focus" },
  { n: 100, s: "%", l: "Commitment to schedules & quality" },
];

const highlights = [
  "Authorized Tekla training center — learn from accredited instructors with programs aligned to industry standards for 8+ years.",
  "Interview preparation — resume workshops, mock interviews, and personalized feedback so you can approach employers with confidence.",
  "Structured detailing processes — every assignment is led by a project manager with checkers, modelers, editors, and detailers.",
  "Strict quality gates, clear schedules, and traceable approvals from input review through fabrication release.",
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 md:py-28">
      <div className="pointer-events-none absolute right-0 top-1/2 h-[min(100vw,600px)] w-[min(100vw,600px)] -translate-y-1/2 translate-x-1/3 rounded-full bg-gradient-to-br from-primary/15 via-transparent to-accent/10 blur-3xl animate-orb-drift" />
      <div className="absolute inset-0 grid-bg opacity-35" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="section-eyebrow mb-3">About us</div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-navy md:text-5xl">
              Steel Wave — <span className="text-gradient">Tekla training</span> &amp; structural detailing
            </h2>
            <p className="mt-6 text-base leading-relaxed text-navy/70 md:text-lg">
              Steel Wave was established in <strong className="font-semibold text-navy">2018</strong> to provide the
              training and hands-on practice students need to succeed in structural steel and Tekla-centric roles. To
              date, we have successfully placed <strong className="font-semibold text-navy">over 180 students</strong> in
              industry positions.
            </p>
            <p className="mt-4 text-base leading-relaxed text-navy/70 md:text-lg">
              Beyond the classroom, we deliver the same discipline to our detailing customers: well-defined processes,
              strict quality, and dependable schedules. Each assignment is managed by a dedicated team headed by a
              project manager, supported by checkers, modelers, editors, and detailers.
            </p>
            <ul className="mt-8 space-y-4">
              {highlights.map((p, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 260, damping: 24, delay: i * 0.06 }}
                  className="flex items-start gap-3 text-sm leading-relaxed text-navy/80 md:text-base"
                >
                  <motion.span
                    className="mt-2 h-1 w-4 shrink-0 rounded-full bg-primary"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.12 + i * 0.06, duration: 0.35 }}
                    style={{ transformOrigin: "left center" }}
                  />
                  {p}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="grid grid-cols-2 gap-4"
          >
            <motion.div
              className="neon-border relative flex flex-col justify-center overflow-hidden rounded-xl bg-card p-5 md:col-span-2 md:p-6"
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <div className="text-xs font-semibold uppercase tracking-wide text-primary">Established</div>
              <div className="font-display text-4xl font-bold tabular-nums text-gradient md:text-5xl">2018</div>
              <div className="mt-1 text-sm font-medium text-navy/70">Serving students &amp; industry clients since day one.</div>
            </motion.div>
            {stats.map((s, i) => (
              <motion.div
                key={s.l}
                initial={{ opacity: 0, scale: 0.94, rotateX: 8 }}
                whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 200, damping: 22, delay: i * 0.06 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="neon-border relative overflow-hidden rounded-xl bg-card p-5 md:p-6"
              >
                <motion.div
                  className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-accent/25 blur-2xl"
                  animate={{ opacity: [0.35, 0.75, 0.35], scale: [1, 1.08, 1] }}
                  transition={{ duration: 5 + i * 0.4, repeat: Infinity }}
                />
                <div className="font-display text-4xl font-bold tabular-nums text-gradient md:text-5xl">
                  <Counter to={s.n} suffix={s.s} />
                </div>
                <div className="mt-1.5 text-sm font-medium text-navy/70">{s.l}</div>
                <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-secondary">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, delay: 0.2 + i * 0.08 }}
                    className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
