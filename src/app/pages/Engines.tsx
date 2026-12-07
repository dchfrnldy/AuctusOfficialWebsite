import mascotWheel from "../../assets/trail-mascot-2.png";
import { motion } from "motion/react";
import { engines } from "../data";
import { Alt, Br, Btn, Eyebrow, PageHeader, Reveal, display, pad, serif } from "../ui";
import { EngineCard } from "../components/EngineCard";
import { CTA } from "./Home";

function List({ items, soft }: { items: string[]; soft: string }) {
  return (
    <ul className="mt-5">
      {items.map((it, i) => (
        <li
          key={it}
          className={`flex items-center gap-4 border-t py-4 text-xl font-semibold lg:text-3xl ${soft} ${display} !leading-[1.05] !tracking-[-0.03em]`}
        >
          <span className="flex items-baseline gap-4">
            <span className="w-7 text-sm font-bold tracking-normal opacity-60">{String(i + 1).padStart(2, "0")}</span>
            {it}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function Engines() {
  return (
    <>
      <PageHeader
        eyebrow="Main Revenue Engines"
        intro="We deliver growth through four connected revenue engines. Each one strengthens the others, and all of them move toward one shared goal: revenue growth."
        aside={
          <div className="pointer-events-none absolute bottom-16 right-[3vw] top-36 hidden w-[40vw] lg:bottom-24 lg:top-48 lg:block"><img src={mascotWheel} alt="Auctus mascot at the wheel" className="h-full w-full origin-right scale-[1.25] object-contain drop-shadow-xl" /></div>
        }
      >
        Our
        <br />
        <Alt className="text-[#FF4C00]">Engines</Alt>
      </PageHeader>

      {/* overview: four portrait cards */}
      <section className={`${pad} pb-24 lg:pb-36`}>
        <div className="mx-auto max-w-[1800px]">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {engines.map((e) => <EngineCard key={e.key} e={e} />)}
          </div>
        </div>
      </section>

      {/* flow */}
      <section className={`${pad} pb-3 lg:pb-6`}>
        <div className="overflow-hidden rounded-3xl bg-[#000509] py-10 text-[#F7F7F7] lg:py-14">
          <motion.div
            className="flex w-max"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 30, ease: "linear", repeat: Infinity }}
          >
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0" aria-hidden={k === 1}>
                {[0, 1].map((j) => (
                  <p key={j} className={`${display} whitespace-nowrap px-10 text-[clamp(2.6rem,7vw,8rem)]`}>
                    Attention <Br>into</Br> Demand <Br>into</Br> <Alt className="text-[#FF4C00]">Checkout</Alt>
                    <span className="px-10 text-[#FF4C00]">/</span>
                  </p>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* breakdowns */}
      {engines.map((e) => (
        <section
          key={e.key}
          id={e.key}
          className="px-3 py-3 lg:px-6"
        >
          <div className={`mx-auto grid max-w-[1800px] gap-12 rounded-3xl ${e.bg} ${e.fg} px-6 py-20 lg:grid-cols-12 lg:px-12 lg:py-32`}>
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <span className={`${display} block text-[clamp(5rem,10vw,11rem)]`}>{e.n}</span>
                <h2 className={`${display} mt-4 break-words text-[clamp(2.6rem,4.6vw,5.2rem)] !leading-[0.9]`}>{e.name}</h2>
                {e.alias !== e.name && <p className="mt-5 text-sm font-bold uppercase tracking-wider opacity-70">Also known as {e.alias}</p>}
                <p className={`${serif} mt-6 text-3xl leading-tight lg:text-4xl`}>{e.line}</p>
                <p className="mt-5 max-w-md text-xl font-medium leading-snug">{e.body}</p>
                <div className="mt-8"><Btn to={`/archive?engine=${e.key}`} tone={e.bg.includes("FF4C00") ? "midnight" : "orange"}>See How It Works</Btn></div>
              </div>
            </div>

            <div className="lg:col-span-7 lg:pt-10">
              <Reveal>
                <p className={`${serif} text-2xl lg:text-3xl`}>{e.channelsIntro}</p>
                <List items={e.channels} soft={e.soft} />
              </Reveal>
              <Reveal className="mt-14">
                <p className={`${serif} text-2xl lg:text-3xl`}>{e.capsIntro}</p>
                <List items={e.caps} soft={e.soft} />
              </Reveal>
              <Reveal className="mt-16">
                <p className={`${display} text-[clamp(2.2rem,4.4vw,4.8rem)]`}>{e.role}</p>
              </Reveal>
            </div>
          </div>
        </section>
      ))}
      <CTA />
    </>
  );
}
