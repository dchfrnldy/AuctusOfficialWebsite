import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "motion/react";
import { Link } from "react-router";
import { Image as ImageIcon } from "lucide-react";
import { engines, team } from "../data";
import { Alt, Eyebrow, PageHeader, Tbd, display, pad, sans, serif } from "../ui";
import { CTA } from "./Home";

const tilt = [-2, 1.5, -1, 2, -1.5, 1, -2, 1.5, -1, 2];

function TeamGrid({ members }: { members: typeof team }) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
      {members.map((m, k) => (
        <motion.div
          key={m.name}
          initial={{ rotate: tilt[k % tilt.length] }}
          whileHover={{ rotate: 0, y: -8 }}
          transition={{ type: "spring", stiffness: 220, damping: 16 }}
        >
          <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-[#FF4C00]">
            <img src={m.photo} alt={m.name} className="h-full w-full object-cover transition-transform duration-700 hover:scale-110" loading="lazy" />
          </div>
          <p className={`${display} mt-3 text-xl leading-tight lg:text-2xl`}>{m.name}</p>
          <p className={`${serif} text-base lg:text-lg`}>{m.role}</p>
        </motion.div>
      ))}
    </div>
  );
}

function Leaders() {
  const leaders = team.filter((m) => m.lead);
  return (
    <section className={`${pad} py-20 lg:py-28`}>
      <div className="mx-auto max-w-[1800px]">
        <Eyebrow className="mb-6">Leadership</Eyebrow>
        <h2 className={`${display} mb-12 text-[clamp(4rem,12vw,14rem)]`}>
          The <Alt className="text-[#FF4C00]">People</Alt> Leading
        </h2>
        <TeamGrid members={leaders} />
      </div>
    </section>
  );
}

/* DUMMY figures: replace with the real Unirama Group numbers */
const flex = [
  { to: 1200, suffix: "+", label: "Stores in our network", note: "Owned, partner and marketplace stores working as one shelf." },
  { to: 34, suffix: "", label: "Expanded Warehouse Network", note: "Warehouses placed closer to where customers shop, so stock reaches every store and every order arrives faster." },
  { to: 25, suffix: "+", label: "Years in operation", note: "Decades of discipline in distribution, retail and brand building." },
];

function Count({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "-80px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const c = animate(0, to, { duration: 1.8, ease: "easeOut", onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [seen, to]);
  return <span ref={ref} className="tabular-nums">{v.toLocaleString("en-US")}{suffix}</span>;
}

function Story() {
  return (
    <section className={`${pad} py-3 lg:py-6`}>
      <div className="mx-auto max-w-[1800px] rounded-3xl bg-[#FF4C00] px-6 py-20 text-[#000509] lg:px-12 lg:py-32">
        <Eyebrow className="mb-6">Our story</Eyebrow>
        <div className="grid gap-12 lg:grid-cols-12">
          <h2 className={`${display} text-[clamp(3.4rem,9vw,10rem)] lg:col-span-8`}>
            Born Inside <Alt className="text-[#F7F7F7]">Unirama</Alt> Group
          </h2>
          <div className="space-y-6 lg:col-span-4 lg:pt-6">
            <p className="text-xl font-medium leading-snug lg:text-2xl">
              Auctus is the revenue arm of Unirama Group. We inherited a store network built over decades, and pointed it at one goal: helping brands sell more, everywhere people shop.
            </p>
            <p className="text-lg font-medium leading-snug">
              Every engine we run stands on that foundation: real shelves, real logistics and real relationships, now connected to creators, platforms and data.
            </p>
            <Tbd>Dummy figures</Tbd>
          </div>
        </div>

        <div className="mt-20 grid border-t-2 border-[#000509] lg:mt-28 lg:grid-cols-3 lg:divide-x-2 lg:divide-[#000509]">
          {flex.map((f, k) => (
            <div key={f.label} className={`flex flex-col gap-5 py-10 lg:py-14 ${k === 0 ? "lg:pr-10" : "lg:px-10"} ${k > 0 ? "border-t-2 border-[#000509] lg:border-t-0" : ""}`}>
              <p className={`${display} whitespace-nowrap text-[clamp(3.2rem,6vw,7rem)] leading-none`}>
                <Count to={f.to} suffix={f.suffix} />
              </p>
              <div>
                <h3 className={`${serif} text-3xl leading-tight`}>{f.label}</h3>
                <p className="mt-3 max-w-sm text-lg font-medium leading-snug">{f.note}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-6 border-t-2 border-[#000509] pt-8">
          <p className={`${serif} text-2xl lg:text-3xl`}>One group. One network. One partner for your revenue.</p>
          <a href="https://unirama.id" target="_blank" rel="noreferrer" className={`${serif} text-2xl underline decoration-2 underline-offset-8`}>Visit Unirama Group</a>
        </div>
      </div>
    </section>
  );
}

/* 360 coverage: orange = Auctus, grey = Unirama. Channel examples are text only (no logos). */
const channels = [
  { n: "Reseller / B2B", by: "auctus", ex: "Reseller network, wholesaler, distributor, Horeca, corporate and B2B marketplace" },
  { n: "Social Commerce", by: "auctus", ex: "TikTok Shop, TikTok, Shopee Live" },
  { n: "Marketplace", by: "auctus", ex: "Tokopedia, Shopee, Lazada, Blibli, Bukalapak" },
  { n: "Quick Commerce", by: "auctus", ex: "GoMart, GrabMart, Astro, Segari, Sayurbox" },
  { n: "Brand.com (D2C)", by: "auctus", ex: "Official brand website, brand-owned e-commerce, subscription, membership, CRM and loyalty" },
  { n: "Event BTL", by: "unirama", ex: "Brand activation, exhibition, trade show, pop-up store, sampling, roadshow, community activation" },
  { n: "Modern Trade", by: "unirama", ex: "Transmart, Alfamart, Alfamidi, Indomaret, Lotte, Super Indo, Aeon, Ranch Market, Hypermart, Foodhall, Farmers Market" },
  { n: "General Trade", by: "unirama", ex: "Warung, traditional market, independent retail, kiosks" },
] as const;

function Coverage() {
  const [hot, setHot] = useState<number | null>(null);
  const R = 37;
  return (
    <section className={`${pad} py-3 lg:py-6`}>
      <div className="mx-auto max-w-[1800px] rounded-3xl bg-[#000509] px-6 py-20 text-[#F7F7F7] lg:px-12 lg:py-32">
        <Eyebrow className="mb-6 text-[#FF4C00]">Every place people buy</Eyebrow>
        <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
          <h2 className={`${display} text-[clamp(3.4rem,9vw,10rem)]`}>
            360 <Alt className="text-[#FF4C00]">Coverage</Alt>
          </h2>
          <div className="flex flex-wrap gap-3 text-sm font-bold">
            <span className="flex items-center gap-2 rounded-full border border-[#F7F7F7]/30 px-4 py-2"><i className="size-3 rounded-full bg-[#FF4C00]" />Run by Auctus</span>
            <span className="flex items-center gap-2 rounded-full border border-[#F7F7F7]/30 px-4 py-2"><i className="size-3 rounded-full bg-[#C9CCCF]" />Run by Unirama</span>
          </div>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="relative mx-auto aspect-square w-full max-w-[44rem] lg:col-span-7">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
              <circle cx="50" cy="50" r={R} fill="none" stroke="#F7F7F7" strokeOpacity="0.35" strokeWidth="0.3" strokeDasharray="0.6 1.4" strokeLinecap="round" />
            </svg>
            <div className="absolute left-1/2 top-1/2 grid aspect-square w-[24%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#F7F7F7] text-[#000509]">
              <span className={`${display} text-[clamp(1.1rem,2.6vw,2.4rem)]`}>Consumer</span>
            </div>
            {channels.map((c, i) => {
              const a = ((-90 + 22.5 + i * 45) * Math.PI) / 180;
              const mine = c.by === "auctus";
              const dim = hot !== null && hot !== i;
              return (
                <motion.button
                  key={c.n}
                  type="button"
                  onMouseEnter={() => setHot(i)}
                  onMouseLeave={() => setHot(null)}
                  onFocus={() => setHot(i)}
                  onBlur={() => setHot(null)}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ type: "spring", stiffness: 220, damping: 16, delay: i * 0.08 }}
                  style={{ left: `${50 + R * Math.cos(a)}%`, top: `${50 + R * Math.sin(a)}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <span
                    className={`grid aspect-square w-[clamp(4.6rem,15vw,10.5rem)] place-items-center rounded-full p-2 text-center text-[clamp(0.6rem,1.5vw,1.2rem)] font-bold leading-tight text-[#000509] transition-all duration-300 ${sans} ${
                      mine ? "bg-[#FF4C00]" : "bg-[#C9CCCF]"
                    } ${dim ? "opacity-30" : ""} ${hot === i ? "scale-110" : ""}`}
                  >
                    {c.n}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <ul className="divide-y divide-[#F7F7F7]/20 border-y border-[#F7F7F7]/20 lg:col-span-5">
            {channels.map((c, i) => (
              <li
                key={c.n}
                onMouseEnter={() => setHot(i)}
                onMouseLeave={() => setHot(null)}
                className={`flex gap-4 py-4 transition-opacity ${hot !== null && hot !== i ? "opacity-40" : ""}`}
              >
                <i className={`mt-2 size-3 shrink-0 rounded-full ${c.by === "auctus" ? "bg-[#FF4C00]" : "bg-[#C9CCCF]"}`} />
                <div>
                  <h3 className={`${display} text-2xl`}>{c.n}</h3>
                  <p className="mt-1 text-base font-medium leading-snug text-[#F7F7F7]/75">{c.ex}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default function About() {
  const rest = team.filter((m) => !m.lead);
  return (
    <>
      <PageHeader
        eyebrow="About us"
        intro={<>Auctus is a 360 revenue partner. We build the brand, create the demand, enable commerce and scale the infrastructure, so every brand we partner with grows its revenue.</>}
      >
        We Help
        <br />
        Brands <Alt className="text-[#FF4C00]">Grow</Alt>
      </PageHeader>

      <Story />

      <Coverage />

      {/* capabilities index, like a services list */}
      <section className={`${pad} py-3 lg:py-6`}>
        <div className="mx-auto max-w-[1800px] rounded-3xl bg-[#000509] px-6 py-20 text-[#F7F7F7] lg:px-12 lg:py-28">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <h2 className={`${display} text-[clamp(3.4rem,9vw,10rem)]`}>
              What We <Alt className="text-[#FF4C00]">Run</Alt>
            </h2>
            <Link to="/engines" className={`${serif} text-2xl underline decoration-[#FF4C00] decoration-2 underline-offset-8`}>See every engine</Link>
          </div>
          <div className="grid gap-x-8 gap-y-12 border-t border-[#F7F7F7]/25 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {engines.map((e) => (
              <div key={e.key}>
                <h3 className={`${display} text-3xl text-[#FF4C00] lg:text-4xl`}>{e.alias}</h3>
                <ul className="mt-5 space-y-1.5 text-lg font-medium text-[#F7F7F7]/85">
                  {[...e.channels, ...e.caps].map((x) => <li key={x}>{x}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* full-width team image */}
      <section className="px-3 pb-24 lg:px-6 lg:pb-40">
        <div className="grid h-[75vh] min-h-[30rem] w-full place-items-center rounded-3xl border-2 border-dashed border-[#000509]/40 text-center lg:h-[100vh]">
          <div>
            <ImageIcon className="mx-auto mb-3 size-10" />
            <p className="text-sm font-bold uppercase tracking-wider">Full-width team photo placeholder</p>
          </div>
        </div>
      </section>

      <Leaders />

      {/* team */}
      <section className={`bg-[#F7F7F7] ${pad} pb-28 lg:pb-44`}>
        <div className="mx-auto max-w-[1800px]">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6 border-t-2 border-[#000509] pt-14">
            <h2 className={`${display} text-[clamp(3.4rem,9vw,10rem)]`}>
              The Core <Alt className="text-[#FF4C00]">Team</Alt>
            </h2>
            <p className="flex items-center gap-3"><span className={`${serif} text-2xl `}>{team.length} people</span><Tbd>Dummy team</Tbd></p>
          </div>
          <TeamGrid members={rest} />
        </div>
      </section>
      <CTA />
    </>
  );
}
