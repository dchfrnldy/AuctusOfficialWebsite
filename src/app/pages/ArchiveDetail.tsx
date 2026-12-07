import { Link, useParams } from "react-router";
import { cases, engines } from "../data";
import { Alt, Btn, display, pad, serif } from "../ui";
import { CTA } from "./Home";

export default function ArchiveDetail() {
  const { slug } = useParams();
  const i = cases.findIndex((c) => c.slug === slug);
  const c = cases[i];
  if (!c) {
    return (
      <section className={`${pad} py-48`}>
        <h1 className={`${display} text-6xl`}>Project not found</h1>
        <div className="mt-8"><Btn to="/archive">Back to archive</Btn></div>
      </section>
    );
  }
  const next = cases[(i + 1) % cases.length];
  const prev = cases[(i - 1 + cases.length) % cases.length];
  const used = engines.filter((e) => c.engines.includes(e.key));

  return (
    <>
      <header className={`${pad} pb-12 pt-36 lg:pt-48`}>
        <div className="mx-auto max-w-[1800px]">
          <Link to="/archive" className="text-sm font-bold underline underline-offset-4">&larr; Our archive</Link>
          <p className={`${serif} mt-8 text-2xl`}>{[c.sector, c.year].filter(Boolean).join(", ")}</p>
          <h1 className={`${display} mt-3 text-[clamp(3.5rem,11vw,12rem)]`}>{c.brand}</h1>
          <p className="mt-8 max-w-3xl text-xl font-medium leading-snug lg:text-3xl">{c.headline}</p>
        </div>
      </header>

      <section className="px-3 pb-12 sm:px-5 lg:px-[2.3vw] lg:pb-16">
          <div className="mx-auto max-w-[1800px]">
          <img src={c.photo} alt={c.brand} className={`aspect-[4/3] w-full rounded-3xl sm:aspect-[16/8] object-cover ${c.pos}`} />
        </div>
      </section>

      <section className={`${pad} pb-20`}>
        <dl className="mx-auto grid max-w-[1800px] grid-cols-3 divide-x-2 divide-[#000509] border-y-2 border-[#000509]">
          {c.metrics.map((m, k) => (
            <div key={m.l} className={`flex flex-col justify-between gap-3 py-5 sm:min-h-[15rem] sm:gap-6 sm:py-10 ${k === 0 ? "pr-3 sm:pr-10" : "px-3 sm:px-10"}`}>
              <dd className="order-2 text-xs font-semibold leading-tight sm:text-lg">{m.l}</dd>
              <dt className={`${display} order-1 whitespace-nowrap text-[clamp(1.6rem,6.5vw,7rem)] leading-none text-[#FF4C00]`}>{m.v}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className={`${pad} pb-24`}>
        <div className="mx-auto grid max-w-[1800px] gap-12 lg:grid-cols-[1fr_2fr]">
          <h2 className={`${display} text-[clamp(2.5rem,5vw,5rem)]`}>The <Alt className="text-[#FF4C00]">story</Alt></h2>
          <div className="space-y-6 text-xl font-medium leading-relaxed">
            {c.story.map((t, k) => <p key={k}>{t}</p>)}
            {c.more.length > 0 && (
              <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-t-2 border-[#000509] pt-8 sm:grid-cols-3">
                {c.more.map((m) => (
                  <div key={m.l}>
                    <dt className={`${display} text-[clamp(2rem,3.4vw,3.4rem)] leading-none text-[#FF4C00]`}>{m.v}</dt>
                    <dd className="mt-2 text-base font-semibold leading-tight">{m.l}</dd>
                  </div>
                ))}
              </dl>
            )}
            <div className="flex flex-wrap gap-2 pt-2">
              {used.map((e) => (
                <Link key={e.key} to="/engines" className="rounded-full bg-[#000509] px-4 py-2 text-sm font-bold text-[#F7F7F7] hover:bg-[#FF4C00] hover:text-[#000509]">{e.alias}</Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={`${pad} pb-28`}>
        <div className="mx-auto grid max-w-[1800px] gap-4 sm:grid-cols-2">
          {[{ p: prev, label: "Previous project", arrow: "\u2190", dir: "" }, { p: next, label: "Next project", arrow: "\u2192", dir: "text-right" }].map(({ p, label, arrow, dir }) => (
            <Link key={label} to={`/archive/${p.slug}`} className={`group flex items-center justify-between gap-4 rounded-2xl bg-[#000509] px-6 py-5 text-[#F7F7F7] transition-colors hover:bg-[#FF4C00] hover:text-[#000509] ${label === "Next project" ? "flex-row-reverse" : ""}`}>
              <span className={dir}>
                <span className={`${serif} block text-base`}>{label}</span>
                <span className={`${display} block text-[clamp(1.5rem,2.4vw,2.5rem)]`}>{p.brand}</span>
              </span>
              <span className="text-2xl">{arrow}</span>
            </Link>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
