import { motion, useReducedMotion } from "framer-motion";

import { useMotionProfile } from "@/hooks/use-motion-profile";
import { SteelHero3D } from "./SteelHero3D";

const easeOut = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const mp = useMotionProfile();
  const reduced = !!useReducedMotion();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: mp.reduceMotion ? 0 : mp.staggerChildren,
        delayChildren: mp.delayChildren,
      },
    },
  };

  const fadeUp = {
    hidden: reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 },
    show: {
      opacity: 1,
      y: 0,
      transition: reduced ? { duration: 0 } : { duration: 0.5, ease: easeOut },
    },
  };

  const statItem = {
    hidden: reduced ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 16, scale: 0.98 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: reduced ? { duration: 0 } : { duration: 0.4, ease: easeOut },
    },
  };

  return (
    <section id="top" className="relative min-h-screen overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
      <div className="pointer-events-none absolute -left-[20%] top-[10%] h-[min(80vw,520px)] w-[min(80vw,520px)] rounded-full bg-primary/20 blur-[100px] animate-orb-drift" />
      <div className="pointer-events-none absolute -right-[15%] bottom-[5%] h-[min(70vw,480px)] w-[min(70vw,480px)] rounded-full bg-accent/25 blur-[90px] animate-orb-drift-reverse" />
      <div className="pointer-events-none absolute left-1/3 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl animate-blink-soft" />

      <div className="absolute inset-0 grid-bg opacity-55" />
      <div className="absolute inset-x-0 top-0 h-px scan-line opacity-40 animate-scan" />

      <SteelHero3D />

      <motion.div
        variants={container}
        initial={reduced ? "show" : "hidden"}
        animate="show"
        className="relative z-10 mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center px-6 pt-32 pb-24 text-center sm:pt-36 lg:pt-44 lg:max-w-5xl"
      >
        <motion.div
          variants={fadeUp}
          className="glass-blue inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary shadow-sm"
        >
          <motion.span
            className="h-2 w-2 rounded-full bg-primary"
            animate={reduced ? false : { scale: [1, 1.2, 1], opacity: [1, 0.65, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          Tekla training &amp; structural detailing — Trichy
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="mt-8 max-w-4xl text-4xl font-bold leading-[1.12] tracking-tight text-navy md:text-6xl lg:text-[4.25rem]"
        >
          <span className="text-navy">Steel Wave.</span> Engineering precision through{" "}
          <span className="text-gradient relative inline-block">
            advanced steel detailing
            <motion.span
              className="absolute -bottom-1 left-0 right-0 h-0.5 origin-left rounded-full bg-gradient-to-r from-primary via-accent to-primary/30"
              initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={
                reduced ? { duration: 0 } : { delay: 0.65, duration: 0.75, ease: easeOut }
              }
            />
          </span>
        </motion.h1>

        <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-base leading-relaxed text-navy/65 md:text-lg">
          Authorized Tekla training and structural steel detailing — from classroom placements to fabrication-ready
          drawings, with the same rigor on every assignment.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <motion.a
            href="#services"
            className="magnetic-btn inline-flex touch-manipulation items-center gap-2 rounded-md px-7 py-3.5 text-sm font-semibold"
            whileHover={mp.reduceMotion ? undefined : { scale: 1.03 }}
            whileTap={mp.tap}
          >
            View capabilities
            <motion.svg
              className="h-4 w-4 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              animate={reduced ? false : { x: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <path d="M5 12h14M13 5l7 7-7 7" />
            </motion.svg>
          </motion.a>
          <motion.a
            href="#workflow"
            className="inline-flex touch-manipulation items-center rounded-md border border-border bg-background/90 px-7 py-3.5 text-sm font-semibold text-navy shadow-sm backdrop-blur-sm transition-colors active:bg-secondary hover:bg-secondary"
            whileHover={mp.reduceMotion || mp.isMobile ? undefined : { scale: 1.03, y: -1 }}
            whileTap={mp.tap}
          >
            Our process
          </motion.a>
        </motion.div>

        <motion.div
          variants={{
            hidden: { opacity: reduced ? 1 : 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: mp.reduceMotion ? 0 : mp.isMobile ? 0.05 : 0.07,
                delayChildren: mp.reduceMotion ? 0 : 0.06,
              },
            },
          }}
          initial={reduced ? "show" : "hidden"}
          animate="show"
          className="mt-16 grid w-full max-w-3xl grid-cols-2 gap-3 md:grid-cols-4 md:gap-4"
        >
          {[
            ["180+", "Students placed"],
            ["8+", "Years Tekla training"],
            ["2018", "Established"],
            ["99%", "Accuracy focus"],
          ].map(([n, l]) => (
            <motion.div
              key={l}
              variants={statItem}
              whileHover={mp.reduceMotion || mp.isMobile ? undefined : { y: -4, boxShadow: "0 12px 40px -12px oklch(0.55 0.24 264 / 0.2)" }}
              whileTap={mp.reduceMotion ? undefined : { scale: 0.98 }}
              transition={mp.spring}
              className="rounded-lg border border-border bg-card/95 px-4 py-3 text-left shadow-sm backdrop-blur-sm touch-manipulation active:border-primary/30"
            >
              <div className="font-display text-xl font-bold tabular-nums text-navy md:text-2xl">{n}</div>
              <div className="mt-0.5 text-xs font-medium uppercase tracking-wide text-navy/55">{l}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        className="pointer-events-none absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-xs font-medium uppercase tracking-widest text-navy/45"
        initial={reduced ? { opacity: 1 } : { opacity: 0 }}
        animate={
          reduced
            ? { opacity: 1 }
            : {
                opacity: 1,
                y: [0, 8, 0],
              }
        }
        transition={
          reduced
            ? {}
            : { opacity: { delay: 0.9 }, y: { duration: 2.2, repeat: Infinity, ease: "easeInOut" } }
        }
      >
        Scroll
        <svg className="h-4 w-4 animate-bounce opacity-70 md:hidden" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
        <svg className="hidden h-4 w-4 md:block" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </motion.div>
    </section>
  );
}
