import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { LOGO_ALT, LOGO_PATH } from "@/config/seo";

const links = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#workflow", label: "Workflow" },
  { href: "#showcase", label: "3D Showcase" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const reduced = !!useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  const overlayTransition = reduced ? { duration: 0 } : { duration: 0.22 };
  const sheetTransition = reduced
    ? { duration: 0.22 }
    : { type: "spring", stiffness: 420, damping: 36, mass: 0.75 };

  return (
    <>
      <motion.header
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: reduced ? 0.15 : 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-[padding,border-color,background-color] duration-300 ${
          scrolled
            ? "border-b border-border bg-background/90 py-4 shadow-sm backdrop-blur-md"
            : "border-b border-transparent bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <motion.a
            href="#top"
            className="flex min-w-0 shrink items-center outline-none ring-primary/30 focus-visible:ring-2 focus-visible:ring-offset-2"
            whileHover={reduced ? undefined : { scale: 1.02 }}
            whileTap={reduced ? undefined : { scale: 0.98 }}
            transition={{ type: "spring", stiffness: 440, damping: 30 }}
          >
            <img
              src={LOGO_PATH}
              alt={LOGO_ALT}
              width={520}
              height={120}
              className="h-20 w-auto max-w-[min(92vw,420px)] object-contain object-left sm:h-24 sm:max-w-[min(92vw,500px)] lg:h-[120px] lg:max-w-[min(94vw,560px)]"
              decoding="async"
              fetchPriority="high"
            />
          </motion.a>
          <nav className="hidden items-center gap-8 text-sm font-medium text-navy/70 md:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="group relative transition-colors hover:text-navy">
                {l.label}
                <span className="absolute -bottom-0.5 left-0 right-0 h-px origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <motion.a
              href="#contact"
              className="magnetic-btn hidden rounded-md px-5 py-2.5 text-sm font-semibold md:inline-flex"
              whileHover={reduced ? undefined : { scale: 1.04 }}
              whileTap={reduced ? undefined : { scale: 0.97 }}
            >
              Request a quote
            </motion.a>

            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="relative z-[60] flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-background md:hidden active:scale-95 transition-transform touch-manipulation"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span className="sr-only">{menuOpen ? "Close navigation" : "Open navigation"}</span>
              <div className="flex h-[14px] w-[22px] flex-col justify-between">
                <motion.span
                  className="block h-0.5 w-full origin-center rounded-full bg-navy"
                  animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                  transition={sheetTransition}
                />
                <motion.span
                  className="block h-0.5 w-full rounded-full bg-navy"
                  animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                  transition={{ duration: reduced ? 0 : 0.15 }}
                />
                <motion.span
                  className="block h-0.5 w-full origin-center rounded-full bg-navy"
                  animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                  transition={sheetTransition}
                />
              </div>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen ? (
          <>
            <motion.button
              key="nav-overlay"
              type="button"
              aria-label="Close menu overlay"
              className="fixed inset-0 z-40 bg-navy/50 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={overlayTransition}
              onClick={() => setMenuOpen(false)}
            />
            <motion.nav
              key="nav-panel"
              id="mobile-nav"
              className="fixed right-0 top-0 z-50 flex h-[100dvh] w-[min(100%,20rem)] flex-col border-l border-border bg-background/97 pt-[calc(env(safe-area-inset-top)+5.25rem)] shadow-2xl backdrop-blur-lg md:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={sheetTransition}
              style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
            >
              <div className="flex flex-col gap-0.5 overflow-y-auto px-4 pb-8">
                {links.map((l, i) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    initial={reduced ? false : { opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={reduced ? { duration: 0 } : { delay: 0.04 + i * 0.05, type: "spring", stiffness: 400, damping: 32 }}
                    whileTap={reduced ? undefined : { scale: 0.98, backgroundColor: "rgba(10, 77, 255, 0.06)" }}
                    className="rounded-xl px-4 py-3.5 text-base font-medium text-navy active:bg-primary/10 touch-manipulation"
                  >
                    {l.label}
                  </motion.a>
                ))}
                <motion.a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  initial={reduced ? false : { opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={reduced ? { duration: 0 } : { delay: 0.28, type: "spring", stiffness: 400, damping: 32 }}
                  className="magnetic-btn mx-2 mt-4 rounded-xl px-4 py-3.5 text-center text-sm font-semibold touch-manipulation"
                  whileTap={reduced ? undefined : { scale: 0.98 }}
                >
                  Request a quote →
                </motion.a>
              </div>
            </motion.nav>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}
