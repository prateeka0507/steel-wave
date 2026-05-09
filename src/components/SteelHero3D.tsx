import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useEffect, useMemo } from "react";

import { useIsMobile } from "@/hooks/use-mobile";

/**
 * CSS/SVG-driven 3D steel structure: rotating wireframe beams that respond to mouse.
 */
export function SteelHero3D() {
  const reduced = !!useReducedMotion();
  const mobile = useIsMobile();
  const particleCount = reduced ? 10 : mobile ? 16 : 30;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const tilt = mobile || reduced ? 3 : 12;
  const rx = useSpring(useTransform(my, [-1, 1], [tilt, -tilt]), { stiffness: 60, damping: 20 });
  const ry = useSpring(useTransform(mx, [-1, 1], [-tilt * 1.4, tilt * 1.4]), { stiffness: 60, damping: 20 });

  useEffect(() => {
    if (mobile || reduced) return;
    const handler = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      mx.set(x);
      my.set(y);
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, [mx, my, mobile, reduced]);

  useEffect(() => {
    if (!(mobile || reduced)) return;
    mx.set(0);
    my.set(0);
  }, [mx, my, mobile, reduced]);

  const floatFragments = useMemo(
    () =>
      [
        { x: "-30%", y: "-20%", d: 0 },
        { x: "120%", y: "10%", d: 1.2 },
        { x: "10%", y: "115%", d: 2.4 },
        { x: "110%", y: "85%", d: 0.6 },
      ].slice(0, mobile ? 3 : 4),
    [mobile],
  );

  return (
    <div
      className={`pointer-events-none absolute inset-0 flex items-center justify-center [perspective:1400px] ${
        mobile ? "opacity-[0.28]" : "opacity-[0.32] md:opacity-[0.38]"
      }`}
    >
      <motion.div
        style={{ rotateX: reduced ? 0 : rx, rotateY: reduced ? 0 : ry, transformStyle: "preserve-3d" }}
        className="relative h-[min(640px,92vw)] w-[min(640px,92vw)] max-h-[92vw] max-w-[92vw]"
      >
        <div className={`absolute inset-0 [transform-style:preserve-3d] ${reduced ? "" : "animate-spin-slow"}`}>
          <svg viewBox="0 0 600 600" className="h-full w-full">
            <defs>
              <linearGradient id="beam" x1="0" x2="1">
                <stop offset="0" stopColor="#0A4DFF" stopOpacity="0.9" />
                <stop offset="1" stopColor="#7DD3FC" stopOpacity="0.6" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" />
              </filter>
            </defs>
            <g stroke="url(#beam)" strokeWidth="1.5" fill="none" filter="url(#glow)">
              <polygon points="300,80 480,180 480,420 300,520 120,420 120,180" />
              <polygon points="300,140 430,210 430,390 300,460 170,390 170,210" opacity="0.6" />
              <polygon points="300,200 380,240 380,360 300,400 220,360 220,240" opacity="0.4" />
              <line x1="300" y1="80" x2="300" y2="520" />
              <line x1="120" y1="180" x2="480" y2="420" />
              <line x1="480" y1="180" x2="120" y2="420" />
              <line x1="120" y1="300" x2="480" y2="300" />
              <line x1="170" y1="210" x2="170" y2="390" />
              <line x1="430" y1="210" x2="430" y2="390" />
            </g>
            <g fill="#0A4DFF">
              {[
                [300, 80],
                [480, 180],
                [480, 420],
                [300, 520],
                [120, 420],
                [120, 180],
                [300, 300],
                [170, 210],
                [430, 210],
                [170, 390],
                [430, 390],
              ].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="4" />
              ))}
            </g>
          </svg>
        </div>

        <div
          className={`absolute inset-[10%] sm:inset-12 ${reduced ? "" : "animate-spin-slow [animation-direction:reverse] [animation-duration:45s]"}`}
        >
          <svg viewBox="0 0 400 400" className="h-full w-full opacity-70">
            <g stroke="#6EB6FF" strokeWidth="1" fill="none">
              <circle cx="200" cy="200" r="180" strokeDasharray="4 8" />
              <circle cx="200" cy="200" r="140" strokeDasharray="2 6" />
              <polygon points="200,40 360,140 360,260 200,360 40,260 40,140" />
            </g>
          </svg>
        </div>

        {floatFragments.map((p, i) => (
          <motion.div
            key={`${p.x}-${p.y}`}
            className="absolute h-3 w-20 rounded-sm sm:w-24"
            style={{
              left: p.x,
              top: p.y,
              background: "linear-gradient(90deg, #0A4DFF, #7DD3FC)",
              boxShadow: "0 0 30px rgba(10,77,255,0.6)",
            }}
            animate={reduced ? false : { y: [0, -18, 0], rotate: [0, 6, 0] }}
            transition={{
              duration: mobile ? 4 + i : 5 + i,
              delay: p.d,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>

      {Array.from({ length: particleCount }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute h-1 w-1 rounded-full bg-primary"
          style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 53) % 100}%`,
            boxShadow: "0 0 8px #0A4DFF",
          }}
          animate={reduced ? false : { y: [0, mobile ? -24 : -40, 0], opacity: [0.2, 1, 0.2] }}
          transition={{
            duration: mobile ? 3 + (i % 4) : 4 + (i % 5),
            repeat: Infinity,
            delay: i * 0.12,
          }}
        />
      ))}
    </div>
  );
}
