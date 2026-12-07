import mascotGravity from "../../assets/trail-mascot-1.png";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { EngineCard } from "../components/EngineCard";
import { cases, engines, img } from "../data";
import { Alt, Br, Btn, Eyebrow, Reveal, display, gradient, pad, sans, serif } from "../ui";

/* ------------------------------------------------------------------ */
/* Hero: images pop up along the cursor                                */
/* ------------------------------------------------------------------ */
const photos = [img.photoStudio, img.photoEye, img.photoShadow, img.photoA, img.photoWall, img.photoE];
const mascots = Object.values(
  import.meta.glob("../../assets/trail-mascot-*.png", { eager: true, import: "default" }) as Record<string, string>
);
const pick = <T,>(list: T[], avoid: T | undefined) => {
  const pool = list.filter((x) => x !== avoid);
  return pool[Math.floor(Math.random() * pool.length)];
};

export function TrailSection({ className, children }: { className: string; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const last = useRef({ x: -999, y: -999 });
  const count = useRef(0);
  const lastIdx = useRef(-1);
  const [items, setItems] = useState<{ id: number; x: number; y: number; src: string; kind: string; r: number }[]>([]);

  const lastPhoto = useRef<string>();
  const lastMascot = useRef<string>();

  const spawn = (e: React.PointerEvent, force: boolean) => {
    if (!ref.current) return;
    const b = ref.current.getBoundingClientRect();
    const x = e.clientX - b.left;
    const y = e.clientY - b.top;
    if (!force && Math.hypot(x - last.current.x, y - last.current.y) < 120) return;
    last.current = { x, y };
    const id = count.current++;
    // strict alternation: image, mascot, image, mascot...
    const isPhoto = id % 2 === 0;
    const src = isPhoto ? pick(photos, lastPhoto.current) : pick(mascots, lastMascot.current);
    if (isPhoto) lastPhoto.current = src; else lastMascot.current = src;
    setItems((p) => [...p.slice(-6), { id, x, y, src, kind: isPhoto ? "photo" : "cut", r: (Math.random() - 0.5) * 16 }]);
    setTimeout(() => setItems((p) => p.filter((i) => i.id !== id)), 1100);
  };
  const onMove = (e: React.PointerEvent) => { if (e.pointerType === "mouse") spawn(e, false); };
  const onDown = (e: React.PointerEvent) => { if (e.pointerType !== "mouse") spawn(e, true); };

  return (
    <section ref={ref} onPointerMove={onMove} onPointerDown={onDown} className={className}>
      {/* splash layer: above text (z-20), below buttons (z-30) */}
      <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden" aria-hidden>
        <AnimatePresence>
          {items.map((i) => (
            <div key={i.id} style={{ left: i.x, top: i.y }} className="absolute -translate-x-1/2 -translate-y-1/2">
              <motion.div
                initial={{ scale: 0, rotate: i.r * 1.6 }}
                animate={{ scale: 1, rotate: i.r }}
                exit={{ scale: 0, transition: { duration: 0.18, ease: "easeIn" } }}
                transition={{ type: "spring", stiffness: 520, damping: 17, mass: 0.7 }}
                className="aspect-[4/5] w-36 sm:w-44 lg:w-56"
              >
                {i.kind === "cut" ? (
                  <img src={i.src} alt="" className="h-full w-full object-contain drop-shadow-xl" />
                ) : (
                  <img src={i.src} alt="" className="h-full w-full rounded-2xl object-cover shadow-xl" />
                )}
              </motion.div>
            </div>
          ))}
        </AnimatePresence>
      </div>
      {children}
    </section>
  );
}

function Hero() {
  return (
    <TrailSection className={`relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#F7F7F7] ${pad} pb-16 pt-28`}>
      <div className="relative flex flex-1 flex-col items-center justify-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`${serif} mb-4 text-2xl lg:text-4xl`}
        >
          360 Revenue Partner
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className={`${display} text-[clamp(5.2rem,22vw,26rem)]`}
        >
          Demand
          <span className="block h-[0.5em] text-[0.6em] leading-[0.5] text-[#000509]"><Br>into</Br></span>
          <Alt className="text-[#FF4C00]">Revenue.</Alt>
        </motion.h1>
        <div className="mt-10 flex flex-col items-center gap-6">
          <p className="max-w-xl text-xl font-medium leading-snug lg:text-2xl">
            We get your brand sold everywhere people shop, from the first scroll to the final checkout.
          </p>
          <Btn to="/engines" tone="midnight">See how</Btn>
        </div>
      </div>
    </TrailSection>
  );
}

/* ------------------------------------------------------------------ */
/* Intro                                                               */
/* ------------------------------------------------------------------ */
function Intro() {
  return (
    <section className={`${pad} py-28 lg:py-44`}>
      <div className="mx-auto grid max-w-[1800px] items-stretch gap-12 lg:grid-cols-12">
        <Reveal className="flex flex-col items-start gap-10 lg:col-span-7">
          <div>
            <Eyebrow className="mb-8">Who we are</Eyebrow>
            <h2 className={`${display} text-[clamp(3.4rem,9vw,10rem)]`}>
              The Partner
              <br />
              Behind
              <br />
              The <Alt className="text-[#FF4C00]">Numbers</Alt>
            </h2>
          </div>
          <p className="max-w-2xl text-xl font-medium leading-snug lg:text-2xl">
            Every brand has people who want what it sells. Our job is to make sure that demand reaches checkout. We
            start by understanding the people behind the numbers.
          </p>
          <Btn to="/about" tone="orange">More about us</Btn>
        </Reveal>
        <Reveal delay={0.15} className="lg:col-span-5">
          <img src={mascotGravity} alt="Auctus mascot floating in zero gravity" className="aspect-square w-full scale-[1.15] object-contain drop-shadow-xl lg:aspect-auto lg:h-full" />
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Featured: 3D carousel                                               */
/* ------------------------------------------------------------------ */
function meter(v: string) {
  const n = parseFloat(v.replace(/[^0-9.]/g, "")) || 0;
  const r = v.includes("%") ? n / 250 : /x$/.test(v) ? n / 4 : n > 10 ? n / 150 : n / 6;
  return Math.round(Math.min(Math.max(r, 0.15), 1) * 100);
}

function Featured() {
  const navigate = useNavigate();
  const list = cases.map((c) => ({
    slug: c.slug,
    brand: c.brand,
    tag: engines.find((e) => e.key === c.engines[0])!.alias,
    metrics: c.metrics,
    photo: c.photo,
  }));
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % list.length), 3800);
    return () => clearInterval(t);
  }, [paused, list.length]);
  const n = list.length;

  return (
    <section className="overflow-hidden bg-[#000509] py-28 text-[#F7F7F7] lg:py-40">
      <div className={`${pad} mx-auto max-w-[1800px]`}>
        <Eyebrow className="mb-6 text-[#FF4C00]">Not to miss, made to share.</Eyebrow>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h2 className={`${display} text-[clamp(4rem,13vw,15rem)]`}>
            <Link to="/archive" className="transition-opacity hover:opacity-80">
              Our <Alt className="text-[#FF4C00]">Archive</Alt>
            </Link>
          </h2>
          <div className="mb-3 flex items-center gap-2">
            <button aria-label="Previous" onClick={() => setIdx((idx - 1 + n) % n)} className="grid size-14 place-items-center rounded-2xl bg-[#F7F7F7] text-[#000509] transition-colors hover:bg-[#FF4C00]"><ArrowLeft /></button>
            <button aria-label="Next" onClick={() => setIdx((idx + 1) % n)} className="grid size-14 place-items-center rounded-2xl bg-[#F7F7F7] text-[#000509] transition-colors hover:bg-[#FF4C00]"><ArrowRight /></button>
          </div>
        </div>
      </div>

      <div
        className="relative mx-auto mt-14 h-[26rem] w-full [perspective:1600px] sm:h-[32rem] lg:h-[38rem]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {list.map((s, i) => {
          let off = i - idx;
          if (off > n / 2) off -= n;
          if (off < -n / 2) off += n;
          const abs = Math.abs(off);
          return (
            <motion.button
              key={s.brand}
              onClick={() => (i === idx ? navigate(`/archive/${s.slug}`) : setIdx(i))}
              aria-label={i === idx ? `View ${s.brand} project` : `Show ${s.brand}`}
                            animate={{
                x: `${off * 58}%`,
                rotateY: off * -32,
                scale: 1 - abs * 0.12,
                opacity: abs > 2 ? 0 : 1,
                zIndex: 10 - abs,
              }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
              className="absolute left-1/2 top-0 cursor-pointer aspect-[1.35] h-full max-w-[86vw] -translate-x-1/2 overflow-hidden rounded-3xl bg-[#012E56] text-left"
            >
              <img src={s.photo} alt="" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#000509]/90 via-transparent to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-[#F7F7F7] px-3 py-1.5 text-sm font-bold text-[#000509]">{s.tag}</span>
              <div className="absolute inset-x-0 bottom-0 p-5 lg:p-8">
                <p className={`${display} text-[clamp(2rem,4vw,3.8rem)]`}>{s.brand}</p>
                <p className="mb-3 mt-4 text-xs font-bold uppercase tracking-wider text-[#F7F7F7]/70">Improvement by Auctus</p>
                <div className="grid grid-cols-3 gap-3 lg:gap-6">
                  {s.metrics.map((m) => (
                    <div key={m.l}>
                      <p className={`${display} text-[clamp(1.7rem,3.4vw,3.6rem)] text-[#FF4C00]`}>{m.v}</p>
                      <div className="mt-2 h-1.5 w-full bg-[#F7F7F7]/25">
                        <div className="h-full bg-[#FF4C00]" style={{ width: `${meter(m.v)}%` }} />
                      </div>
                      <p className="mt-2 text-[11px] font-medium leading-tight text-[#F7F7F7] lg:text-sm">{m.l}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-12 flex flex-col items-center gap-5">
        <Btn to="/archive" tone="gold">See the archive</Btn>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Services: horizontal cards                                          */
/* ------------------------------------------------------------------ */
function ServicesRow() {
  return (
    <section className={`${pad} py-28 lg:py-40`}>
      <div className="mx-auto max-w-[1800px]">
        <Eyebrow className="mb-6">Four engines, one goal</Eyebrow>
        <h2 className={`${display} text-[clamp(4rem,13vw,15rem)]`}>
          What We <Alt className="text-[#FF4C00]">Do</Alt>
        </h2>
        <p className="mt-10 max-w-2xl text-xl font-medium leading-snug lg:mt-14 lg:text-2xl">
          We build the brand, create the demand, enable commerce and scale the infrastructure, so every brand we partner with grows its revenue.
        </p>
        <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {engines.map((e) => <EngineCard key={e.key} e={e} />)}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Marquee band                                                        */
/* ------------------------------------------------------------------ */
function Band() {
  const text = "Every Channel, Every Sale, Done Right";
  const row = (
    <div className="flex shrink-0 items-center" aria-hidden>
      {Array(4).fill(text).map((t, i) => (
        <span key={i} className={`${display} whitespace-nowrap px-10 text-[clamp(3rem,7vw,6.5rem)] leading-none`}>{t}<span className="px-10">/</span></span>
      ))}
    </div>
  );
  return (
    <div className="overflow-hidden bg-[#FF4C00] py-5 text-[#000509]" role="img" aria-label={text}>
      <motion.div
        className="flex w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 40, ease: "linear", repeat: Infinity }}
      >
        {row}
        {row}
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CTA                                                                 */
/* ------------------------------------------------------------------ */

const clientLogos = Object.entries(
  import.meta.glob("../../assets/clients/*.png", { eager: true, import: "default" }) as Record<string, string>
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src]) => src);

function MarqueeRow({ logos, reverse = false, duration = 70 }: { logos: string[]; reverse?: boolean; duration?: number }) {
  return (
    <motion.div
      className="flex w-max"
      animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
      transition={{ duration, ease: "linear", repeat: Infinity }}
    >
      {[0, 1].map((k) => (
        <ul key={k} className="flex shrink-0 gap-3 pr-3 lg:gap-5 lg:pr-5" aria-hidden={k === 1}>
          {[...logos, ...logos].map((src, i) => (
            <li key={i} className="grid h-28 w-52 shrink-0 place-items-center rounded-2xl border border-[#000509]/10 bg-white px-8 lg:h-40 lg:w-72 lg:px-10">
              <img src={src} alt={k === 0 ? "Partner logo" : ""} className="max-h-14 w-full object-contain lg:max-h-20" loading="lazy" />
            </li>
          ))}
        </ul>
      ))}
    </motion.div>
  );
}

function Clients() {
  const half = Math.ceil(clientLogos.length / 2);
  const mask = "[mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]";
  return (
    <section className={`${pad} py-28 lg:py-40`}>
      <div className="mx-auto max-w-[1800px]">
        <Eyebrow className="mb-6">Trusted by leading brands</Eyebrow>
        <h2 className={`${display} text-[clamp(4rem,13vw,15rem)]`}>
          Our <Alt className="text-[#FF4C00]">Partners</Alt>
        </h2>
        <p className="mt-10 max-w-2xl text-xl font-medium leading-snug lg:mt-14 lg:text-2xl">
          Partners from many industries, covering most of their 360 needs, powered by all four of our engines.
        </p>
      </div>
      <div className={`-mx-5 mt-14 space-y-3 overflow-hidden lg:-mx-[2.3vw] lg:space-y-5 ${mask}`}>
        <MarqueeRow logos={clientLogos.slice(0, half)} />
        <MarqueeRow logos={clientLogos.slice(half)} reverse duration={80} />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function CTA() {
  return (
    <TrailSection className={`relative overflow-hidden ${gradient} ${pad} pb-28 pt-28 text-[#000509] lg:pb-44 lg:pt-44`}>
      <div className="relative mx-auto max-w-[1800px] text-center">
        <h2 className={`${display} text-[clamp(3.6rem,12vw,14rem)]`}>
          Ready To Turn
          <br />
          Demand <Br>into</Br> <Alt>Revenue?</Alt>
        </h2>
        <p className="mx-auto mt-10 max-w-xl text-xl font-medium leading-snug lg:text-2xl">
          Your brand already has people who want it. Tell us where they shop and we will take it from there.
        </p>
        <div className="mt-10 flex justify-center"><Btn to="/contact" tone="midnight">Let's talk</Btn></div>
      </div>
    </TrailSection>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Band />
      <Intro />
      <ServicesRow />
      <Featured />
      <Clients />
      <CTA />
    </>
  );
}
