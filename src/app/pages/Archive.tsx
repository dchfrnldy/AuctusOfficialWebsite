import { Link, useSearchParams } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cases, engines, type EngineKey } from "../data";
import { Alt, Eyebrow, PageHeader, display, pad, sans, serif } from "../ui";
import { CTA } from "./Home";

export default function Archive() {
  const [params, setParams] = useSearchParams();
  const q = params.get("engine");
  const f: EngineKey | "all" = engines.some((e) => e.key === q) ? (q as EngineKey) : "all";
  const setF = (k: EngineKey | "all") => setParams(k === "all" ? {} : { engine: k }, { replace: true, preventScrollReset: true });
  const list = cases.filter((c) => f === "all" || c.engines.includes(f));
  const chips: { k: EngineKey | "all"; l: string }[] = [{ k: "all", l: "All" }, ...engines.map((e) => ({ k: e.key, l: e.alias }))];

  return (
    <>
      <PageHeader
        eyebrow="Our archive"
        intro="A look at the brands we have helped grow, and the numbers that came with it."
      >
        What You See
        <br />
        <Alt className="text-[#FF4C00]">Is What You Get</Alt>
      </PageHeader>

      <section className={`${pad} pb-28 lg:pb-44`}>
        <div className="mx-auto max-w-[1800px]">
          <div className="mb-12 flex flex-wrap items-center gap-2">
            {chips.map((c) => (
              <button
                key={c.k}
                onClick={() => setF(c.k)}
                aria-pressed={f === c.k}
                className={`h-12 rounded-full px-5 text-sm font-bold transition-colors ${sans} ${
                  f === c.k ? "bg-[#000509] text-[#F7F7F7]" : "border-2 border-[#000509] hover:bg-[#FF4C00]"
                }`}
              >
                {c.l}
              </button>
            ))}
            <span className="ml-auto flex items-center gap-3">
              <span className={`${serif} text-xl `}>{list.length} of {cases.length} projects</span>
            </span>
          </div>

          <motion.div layout className="grid items-stretch gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((c) => (
                <motion.div
                  layout
                  key={c.slug}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.45 }}
                  className="h-full"
                >
                  <Link to={`/archive/${c.slug}`} className="group flex h-full flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-[#FF4C00]">
                    <img src={c.photo} alt="" className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${c.pos}`} loading="lazy" />
                    <span className={`${display} absolute left-4 top-4 grid size-14 place-items-center rounded-full bg-[#000509] text-2xl leading-none text-[#FF4C00]`}>{String(cases.indexOf(c) + 1).padStart(2, "0")}</span>
                    <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                      {c.engines.map((k) => (
                        <span key={k} className="rounded-full bg-[#F7F7F7] px-3 py-1.5 text-sm font-bold text-[#000509]">{engines.find((e) => e.key === k)!.alias}</span>
                      ))}
                    </div>
                    <span className="absolute bottom-4 right-4 grid size-12 -rotate-45 place-items-center rounded-2xl bg-[#F7F7F7] opacity-0 transition-all duration-300 group-hover:rotate-0 group-hover:opacity-100">
                      <ArrowUpRight />
                    </span>
                  </div>
                  <div className="mt-5 flex flex-1 flex-col">
                    <h2 className={`${display} line-clamp-2 min-h-[2.2em] text-[clamp(2rem,2.6vw,3rem)] !leading-[1.05]`}>{c.brand}</h2>
                    <p className={`${serif} mt-2 text-xl`}>{[c.sector, c.year].filter(Boolean).join(", ")}</p>
                    <p className="mt-3 line-clamp-2 min-h-[3.25rem] text-lg font-medium leading-snug">{c.headline}</p>
                    <dl className="mt-auto grid grid-cols-3 gap-3 border-t-2 border-[#000509] pt-6">
                      {c.metrics.map((m) => (
                        <div key={m.l}>
                          <dt className={`${display} text-[clamp(1.5rem,2.2vw,2.4rem)] text-[#FF4C00]`}>{m.v}</dt>
                          <dd className="mt-1 text-sm font-semibold leading-tight">{m.l}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
      <CTA />
    </>
  );
}
