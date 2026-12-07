import { Link, useParams } from "react-router";
import { posts, postBodies } from "../data";
import { Btn, display, pad, serif } from "../ui";
import { CTA } from "./Home";

export default function JournalDetail() {
  const { slug } = useParams();
  const i = posts.findIndex((p) => p.slug === slug);
  const p = posts[i];
  if (!p) {
    return (
      <section className={`${pad} py-48`}>
        <h1 className={`${display} text-6xl`}>Post not found</h1>
        <div className="mt-8"><Btn to="/journal">Back to journal</Btn></div>
      </section>
    );
  }
  const next = posts[(i + 1) % posts.length];
  const prev = posts[(i - 1 + posts.length) % posts.length];

  return (
    <>
      <header className={`${pad} pb-12 pt-36 lg:pt-48`}>
        <div className="mx-auto max-w-[1100px]">
          <Link to="/journal" className="text-sm font-bold underline underline-offset-4">&larr; Journal</Link>
          <p className={`${serif} mt-8 text-2xl`}>{p.category} · {p.date} · {p.read} read</p>
          <h1 className={`${display} mt-3 text-[clamp(2.75rem,7vw,7rem)]`}>{p.title}</h1>
          <p className="mt-8 text-xl font-medium leading-snug lg:text-2xl">{p.excerpt}</p>
        </div>
      </header>

      <section className="px-3 pb-12 sm:px-5 lg:px-[2.3vw] lg:pb-16">
        <div className="mx-auto max-w-[1800px]">
          <img src={p.photo} alt="" className="aspect-[4/3] w-full rounded-3xl sm:aspect-[16/8] object-cover object-center" />
        </div>
      </section>

      <article className={`${pad} pb-24`}>
        <div className="mx-auto max-w-[760px] space-y-6 text-xl font-medium leading-relaxed">
          {(postBodies[p.slug] ?? []).map((t, k) => <p key={k}>{t}</p>)}
          <p className={`${serif} text-base`}>Dummy content: replace with the real article.</p>
        </div>
      </article>

      <section className={`${pad} pb-28`}>
        <div className="mx-auto grid max-w-[1800px] gap-4 sm:grid-cols-2">
          {[{ p: prev, label: "Previous post", arrow: "\u2190", dir: "" }, { p: next, label: "Next post", arrow: "\u2192", dir: "text-right" }].map(({ p: t, label, arrow, dir }) => (
            <Link key={label} to={`/journal/${t.slug}`} className={`group flex items-center justify-between gap-4 rounded-2xl bg-[#000509] px-6 py-5 text-[#F7F7F7] transition-colors hover:bg-[#FF4C00] hover:text-[#000509] ${label === "Next post" ? "flex-row-reverse" : ""}`}>
              <span className={dir}>
                <span className={`${serif} block text-base`}>{label}</span>
                <span className={`${display} line-clamp-2 block text-[clamp(1.25rem,2vw,2rem)] !leading-[1.05]`}>{t.title}</span>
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
