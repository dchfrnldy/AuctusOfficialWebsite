import auctusLogo from "../assets/auctus-logo.png";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { EngineKey } from "./data";

/* Brand: Ignite #FF4C00 · Beacon #FF4C00 · Gold #FF4C00 · Harbour #012E56 · Midnight #000509 · Cloud #F7F7F7 */
export const sans = "font-['Inter_Tight',sans-serif]";
export const serif = "font-['Caladea',serif] tracking-[-0.045em]";
/* giant tight display type, like the reference's condensed grotesk */
export const display = `${sans} font-extrabold leading-[0.8] tracking-[-0.06em]`;
export const gradient = "bg-[linear-gradient(200deg,#FF4C00_25%,#FF4C00_62%,#FF4C00_118%)]";
export const pad = "px-5 lg:px-[2.3vw]";

/* the one serif accent word inside a sans headline */
export function Alt({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`${serif} font-normal ${className}`}>{children}</span>
  );
}

/* bracket expression: connecting word, half-size, headlines only */
export function Br({ children }: { children: string }) {
  return <Alt className="text-[0.5em] tracking-normal">[{children}]</Alt>;
}

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`${serif} text-3xl leading-none lg:text-5xl ${className}`}>{children}</p>;
}

export function Tbd({ children = "Placeholder" }: { children?: string }) {
  return (
    <span className={`inline-block border border-dashed border-current px-2 py-0.5 text-xs font-semibold uppercase tracking-wider opacity-70 ${sans}`}>
      {children}
    </span>
  );
}

export function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Links & buttons ---------- */

/* hand-drawn underline that draws itself on hover */
export function DrawLink({ to, children, active = false, className = "" }: { to: string; children: React.ReactNode; active?: boolean; className?: string }) {
  const external = to.startsWith("http") || to === "#";
  const inner = (
    <>
      <span>{children}</span>
      <svg className="absolute -bottom-1.5 left-0 h-2 w-full overflow-visible" viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden>
        <path
          d="M0 4 Q 10 0 20 4 T 40 4 T 60 4 T 80 4 T 100 4"
          pathLength={1}
          fill="none"
          stroke="#FF4C00"
          strokeWidth="2.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          className={`[stroke-dasharray:1] transition-[stroke-dashoffset] duration-500 group-hover:[stroke-dashoffset:0] ${
            active ? "[stroke-dashoffset:0]" : "[stroke-dashoffset:1]"
          }`}
        />
      </svg>
    </>
  );
  const cls = `group relative inline-block ${className}`;
  return external ? (
    <a href={to} className={cls} {...(to.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>{inner}</a>
  ) : (
    <Link to={to} className={cls}>{inner}</Link>
  );
}

const tones = {
  orange: { box: "bg-[#FF4C00] text-[#000509]", sweep: "bg-[#FF4C00]", icon: "bg-[#000509] text-[#F7F7F7]" },
  gold: { box: "bg-[#FF4C00] text-[#000509]", sweep: "bg-[#F7F7F7]", icon: "bg-[#000509] text-[#F7F7F7]" },
  midnight: { box: "bg-[#000509] text-[#F7F7F7]", sweep: "bg-[#012E56]", icon: "bg-[#FF4C00] text-[#000509]" },
  cloud: { box: "bg-[#F7F7F7] text-[#000509]", sweep: "bg-[#FF4C00]", icon: "bg-[#000509] text-[#F7F7F7]" },
};

/* rectangular button: colour sweep + text swap on hover, like the reference */
export function Btn({ to, children, tone = "orange", small = false, onClick, type }: {
  to?: string; children: string; tone?: keyof typeof tones; small?: boolean; onClick?: () => void; type?: "submit";
}) {
  const t = tones[tone];
  const body = (
    <>
      <span className={`absolute -left-[10%] bottom-0 h-full w-[120%] translate-y-[175%] rotate-[15deg] transition-transform duration-500 ease-out group-hover:translate-y-0 ${t.sweep}`} />
      <span className="relative grid overflow-hidden">
        <span className="col-start-1 row-start-1 transition-transform duration-300 group-hover:-translate-y-full">{children}</span>
        <span aria-hidden className="col-start-1 row-start-1 translate-y-full transition-transform duration-300 group-hover:translate-y-0">{children}</span>
      </span>
      <span className={`relative grid place-items-center rounded-xl ${small ? "size-7" : "size-9"} ${t.icon}`}>
        <ArrowUpRight className="size-4" />
      </span>
    </>
  );
  const cls = `group relative z-30 inline-flex items-center gap-4 overflow-hidden rounded-2xl ${small ? "h-12 pl-4 pr-2.5 text-sm" : "h-14 pl-6 pr-2.5 text-base"} font-bold ${sans} ${t.box} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF4C00]`;
  return to ? (
    <Link to={to} className={cls} onClick={onClick}>{body}</Link>
  ) : (
    <button type={type} onClick={onClick} className={cls}>{body}</button>
  );
}

/* ---------- Logo ---------- */
export function Logo({ className = "" }: { tone?: "color" | "white"; className?: string }) {
  return <img src={auctusLogo} alt="Auctus" className={`h-7 w-auto ${className}`} />;
}

/* ---------- Hand-drawn doodles: loose black line, one orange accent ---------- */
export function RoughFilter() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      <filter id="rough">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="3" />
      </filter>
    </svg>
  );
}
const ink = { stroke: "#000509", strokeWidth: 3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };
const hot = "#FF4C00";

export function Doodle({ kind }: { kind: EngineKey }) {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
      <g filter="url(#rough)" {...ink}>
        {kind === "media" && (
          <>
            <rect x="24" y="30" width="52" height="28" rx="4" fill="#fff" />
            <rect x="34" y="23" width="14" height="7" rx="2" />
            <circle cx="50" cy="44" r="9" stroke={hot} strokeWidth="5" />
            <path d="M50 58 L32 91 M50 58 L68 91 M50 58 V91" />
          </>
        )}
        {kind === "social" && (
          <>
            <circle cx="50" cy="34" r="23" stroke={hot} strokeWidth="5" />
            <rect x="43" y="24" width="14" height="22" rx="2.5" fill="#fff" />
            <path d="M50 57 V88 M50 88 L35 96 M50 88 L65 96 M50 88 V97" />
          </>
        )}
        {kind === "store" && (
          <>
            <path d="M16 36 L23 18 H77 L84 36 Z" fill="#fff" />
            <path d="M16 36 q6 8 12 0 q6 8 12 0 q6 8 12 0 q6 8 12 0 q6 8 12 0 q6 8 6 0" />
            <path d="M22 44 V86 H78 V44" />
            <rect x="56" y="54" width="16" height="32" />
            <rect x="30" y="54" width="20" height="18" />
            <rect x="59" y="60" width="10" height="7" fill={hot} stroke={hot} />
          </>
        )}
        {kind === "c2c" && (
          <>
            <circle cx="20" cy="36" r="7" />
            <path d="M20 43 V66 M20 50 L36 58 M20 66 L13 88 M20 66 L28 88" />
            <circle cx="80" cy="36" r="7" />
            <path d="M80 43 V66 M80 50 L64 58 M80 66 L72 88 M80 66 L87 88" />
            <rect x="41" y="50" width="18" height="18" fill="#fff" />
            <path d="M50 50 V68" stroke={hot} strokeWidth="5" />
            <path d="M28 24 Q50 8 72 24" strokeDasharray="1 7" />
          </>
        )}
      </g>
    </svg>
  );
}

/* brand shapes: perfect circle, rounded rectangle, organic line */
export function Shape({ i, className = "" }: { i: number; className?: string }) {
  const k = i % 3;
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      {k === 0 && <circle cx="50" cy="50" r="46" fill="#FF4C00" />}
      {k === 1 && <rect x="6" y="6" width="88" height="88" rx="24" fill="#012E56" />}
      {k === 2 && <path d="M4 70 C 25 70, 30 28, 52 40 S 80 80, 96 18" fill="none" stroke="#FF4C00" strokeWidth="9" strokeLinecap="round" />}
    </svg>
  );
}

/* ---------- Cursor follower: label grows over [data-cursor] elements ---------- */
export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 380, damping: 32 });
  const sy = useSpring(y, { stiffness: 380, damping: 32 });
  const [label, setLabel] = useState("");
  const [fine, setFine] = useState(false);
  useEffect(() => {
    setFine(window.matchMedia("(pointer: fine)").matches);
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = (e.target as HTMLElement | null)?.closest?.("[data-cursor]") as HTMLElement | null;
      setLabel(el?.dataset.cursor ?? "");
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);
  if (!fine) return null;
  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[200]"
    >
      <motion.div
        animate={{ width: label ? 96 : 14, height: label ? 96 : 14, opacity: 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
        className={`-translate-x-1/2 -translate-y-1/2 grid place-items-center rounded-full bg-[#FF4C00] ${sans} text-sm font-bold text-[#000509] mix-blend-normal`}
      >
        {label}
      </motion.div>
    </motion.div>
  );
}

/* big marquee strip */
export function Marquee({ items, className = "", speed = 40 }: { items: string[]; className?: string; speed?: number }) {
  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden ${className}`} aria-hidden>
      <div className="flex w-max animate-auctus-marquee items-center" style={{ animationDuration: `${speed}s` }}>
        {row.map((w, i) => (
          <span key={i} className="flex items-center">
            <span className={`${display} px-8 text-[clamp(4rem,9vw,9rem)] pb-[0.08em]`}>{w}</span>
            <Shape i={i} className="size-[clamp(2.5rem,5vw,5rem)] shrink-0" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function PageHeader({ eyebrow, children, intro, bg = "bg-[#F7F7F7] text-[#000509]", aside, className = "" }: {
  eyebrow: string; children: React.ReactNode; intro?: React.ReactNode; bg?: string; aside?: React.ReactNode; className?: string;
}) {
  return (
    <header className={`relative overflow-hidden ${bg} ${className} ${pad} pb-16 pt-36 lg:pb-24 lg:pt-48`}>
      <div className="relative z-10 mx-auto max-w-[1800px]">
        <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
        <h1 className={`${display} text-[clamp(4.5rem,15vw,17rem)]`}>{children}</h1>
        {intro && <p className="mt-10 max-w-2xl text-xl font-medium leading-snug lg:mt-14 lg:text-2xl">{intro}</p>}
      </div>
      {aside}
    </header>
  );
}
