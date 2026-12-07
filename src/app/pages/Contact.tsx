import mascotBoxes from "../../assets/trail-mascot-5.png";
import { useState } from "react";
import { Alt, Btn, PageHeader, display, gradient, sans, serif } from "../ui";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const field = `w-full border-b-2 border-[#000509] bg-transparent py-5 text-xl font-medium outline-none transition-colors placeholder:text-[#000509]/60 focus:border-[#FF4C00] ${sans}`;
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        intro="Tell us where your customers shop and what you want to grow. We will take it from there."
        bg={`${gradient} text-[#000509]`}
        aside={
          <div className="pointer-events-none absolute bottom-16 right-[3vw] top-36 hidden w-[40vw] lg:bottom-24 lg:top-48 lg:block"><img src={mascotBoxes} alt="Auctus mascot carrying boxes" className="h-full w-full origin-right scale-[1.25] object-contain drop-shadow-xl" /></div>
        }
      >
        Let's
        <br />
        <Alt>Talk</Alt>
      </PageHeader>
      <section className="px-5 pb-24 pt-8 lg:px-[2.3vw] lg:pb-40 lg:pt-12">
        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="mx-auto flex max-w-[1100px] flex-col"
        >
          {sent ? (
            <div className="py-20">
              <p className={`${display} text-[clamp(4rem,9vw,9rem)]`}>Thank <Alt className="text-[#FF4C00]">You.</Alt></p>
              <p className="mt-4 text-xl font-medium">We read every message and will write back soon.</p>
            </div>
          ) : (
            <>
              <label className="sr-only" htmlFor="n">Your name</label>
              <input id="n" required className={field} placeholder="Your name" />
              <label className="sr-only" htmlFor="b">Brand</label>
              <input id="b" required className={field} placeholder="Your brand" />
              <label className="sr-only" htmlFor="e">Email</label>
              <input id="e" required type="email" className={field} placeholder="Email" />
              <label className="sr-only" htmlFor="m">What do you want to grow?</label>
              <textarea id="m" rows={4} className={field} placeholder="What do you want to grow?" />
              <div className="mt-10"><Btn type="submit" tone="orange">Send it</Btn></div>
            </>
          )}
        </form>
      </section>
    </>
  );
}
