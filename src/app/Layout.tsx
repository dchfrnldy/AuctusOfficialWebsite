import { useEffect, useState } from "react";
import { Outlet, Link, useLocation } from "react-router";
import { motion } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Btn, DrawLink, Logo, RoughFilter, display, pad, sans, serif } from "./ui";

export const nav = [
  { label: "Home", to: "/" },
  { label: "Our Engines", to: "/engines" },
  { label: "Our Archive", to: "/archive" },
  { label: "Journal", to: "/journal" },
  { label: "About", to: "/about" },
];

function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > last && y > 160);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[100] transition-transform duration-500 ${hidden && !open ? "-translate-y-full" : ""}`}
      >
        <div className={`relative flex h-[5.25rem] items-center justify-between pt-4 ${pad}`}>
          <Link to="/" aria-label="Auctus home" className="flex h-12 items-center rounded-2xl bg-[#F7F7F7] px-4 text-base">
            <Logo />
          </Link>

          <nav className={`absolute left-1/2 hidden h-12 -translate-x-1/2 items-center gap-9 rounded-2xl bg-[#F7F7F7] px-7 pt-0.5 lg:flex ${sans}`}>
            {nav.map((l) => (
              <span key={l.to} className="text-sm font-bold uppercase tracking-[0.02em] text-[#000509]">
                <DrawLink to={l.to} active={pathname === l.to}>{l.label}</DrawLink>
              </span>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden lg:block">
              <Btn to="/contact" small>Let's Talk</Btn>
            </div>
            <button
              className={`grid size-12 place-items-center rounded-2xl text-[#F7F7F7] transition-colors lg:hidden ${open ? "bg-[#F7F7F7]/15" : "bg-[#000509]"}`}
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <motion.div
          initial={{ y: "-100%" }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[90] flex flex-col justify-center gap-3 bg-[#000509] px-5 text-[#F7F7F7] lg:hidden"
        >
          {nav.map((l) => (
            <Link key={l.to} to={l.to} className={`${display} text-[15vw] uppercase`}>
              {l.label}
            </Link>
          ))}
          <Link to="/contact" className={`${serif} mt-4 text-4xl text-[#FF4C00]`}>Let's Talk</Link>
        </motion.div>
      )}
    </>
  );
}

function Footer() {
  return (
    <footer className={`relative overflow-hidden bg-[#000509] text-[#F7F7F7] ${pad} pt-24 ${sans}`}>
      <div className="mx-auto grid max-w-[1800px] gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className={`${serif} text-4xl leading-[1.05] lg:text-6xl`}>Every Channel.<br />Every Sale.<br />Done Right.</p>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7 lg:pl-16">
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-[#FF4C00]">Navigation</h3>
            <ul className="space-y-3 text-xl font-medium">
              {nav.map((l) => (
                <li key={l.to}><DrawLink to={l.to}>{l.label}</DrawLink></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-[#FF4C00]">Contact</h3>
            <dl className="space-y-6 text-xl font-medium">
              <div>
                <dt className="mb-1 text-sm font-bold uppercase tracking-wider text-[#F7F7F7]/60">Office Address</dt>
                <dd>B302a, Jl. Ciputat Raya, Pd. Pinang, DKI Jakarta, 12310</dd>
              </div>
              <div>
                <dt className="mb-1 text-sm font-bold uppercase tracking-wider text-[#F7F7F7]/60">Email</dt>
                <dd><a href="mailto:account@auctus.id" className="hover:text-[#FF4C00]">account@auctus.id</a></dd>
              </div>
              <div>
                <dt className="mb-1 text-sm font-bold uppercase tracking-wider text-[#F7F7F7]/60">Phone Number</dt>
                <dd><a href="tel:+6285832644319" className="hover:text-[#FF4C00]">+62 858 3264 4319</a></dd>
              </div>
            </dl>
          </div>
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-[#FF4C00]">Socials</h3>
            <ul className="space-y-3 text-xl font-medium">
              {[
                ["LinkedIn", "https://www.linkedin.com/company/auctus-commerce/"],
                ["Instagram", "https://www.instagram.com/auctuscommerce/"],
                ["TikTok", "https://www.tiktok.com/@lifeatauctus"],
              ].map(([s, url]) => (
                <li key={s}><DrawLink to={url}>{s}</DrawLink></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-20 flex max-w-[1800px] flex-wrap justify-between gap-3 border-t border-[#F7F7F7]/20 py-5 text-sm text-[#F7F7F7]/75">
        <span>All Rights Reserved © Auctus {new Date().getFullYear()}</span>
        <span>360 Revenue Partner</span>
        <span className="flex gap-6"><a href="#">Privacy Policy</a><a href="#">Terms</a></span>
      </div>
      <p aria-hidden className="select-none whitespace-nowrap text-center font-['Poppins',sans-serif] text-[24vw] font-extrabold leading-[0.74] tracking-[-0.05em] text-[#FF4C00]">
        AUCTUS
      </p>
    </footer>
  );
}

export default function Layout() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" }), 100);
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  // quick fade-in for every section and header on every page
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("main > * , main section, main header"));
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const el = en.target as HTMLElement;
          el.style.opacity = "1";
          io.unobserve(el);
          setTimeout(() => { el.style.transition = ""; el.style.opacity = ""; }, 500);
        });
      },
      { threshold: 0.05 }
    );
    els.forEach((el) => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.4s ease-out";
      io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);
  return (
    <div className={`min-h-screen overflow-x-clip bg-[#F7F7F7] text-[#000509] antialiased ${sans}`}>
      <RoughFilter />
      <Nav />
      <motion.main key={pathname} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
        <Outlet />
      </motion.main>
      <Footer />
    </div>
  );
}
