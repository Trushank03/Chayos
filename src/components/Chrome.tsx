import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "motion/react";
import { PAGES, CAFE } from "../lib/data";
import { cn } from "../utils/cn";
import { Btn, EASE, Leaf, Marquee, TLink } from "./ui";

export function Nav() {
  const { pathname } = useLocation();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(v > 40);
    setHidden(v > 240 && v > prev);
  });

  useEffect(() => setOpen(false), [pathname]);

  // let sticky bars elsewhere react to the nav hiding
  useEffect(() => {
    document.documentElement.dataset.nav = hidden && !open ? "hidden" : "shown";
  }, [hidden, open]);

  const links = PAGES.slice(1);

  return (
    <>
      <motion.header
        className={cn(
          "fixed inset-x-0 top-0 z-[70] transition-colors duration-700",
          solid ? "bg-cream/80 backdrop-blur-xl shadow-[0_1px_0_rgba(15,90,44,0.08)]" : "bg-transparent"
        )}
        animate={{ y: hidden && !open ? "-100%" : "0%" }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-6 py-4 md:px-12 md:py-5">
          <TLink to="/" className="group flex items-center gap-3">
            <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-leaf text-butter transition-transform duration-700 group-hover:rotate-[360deg]">
              <span className="font-display text-xl italic leading-none">C</span>
            </span>
            <span className="leading-none">
              <span className="font-display block text-2xl italic tracking-tight text-leaf">Chaayos</span>
              <span className="eyebrow mt-1 block !text-[0.58rem] text-ink/55">Mindspace · Airoli</span>
            </span>
          </TLink>

          <nav className="hidden items-center gap-9 lg:flex">
            {links.map((l) => (
              <TLink
                key={l.to}
                to={l.to}
                className={cn("link-grow text-sm tracking-wide text-leaf", pathname === l.to && "active")}
              >
                {l.label}
              </TLink>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${CAFE.phone}`}
              className="hidden rounded-full border border-leaf/25 px-5 py-2.5 text-sm text-leaf transition hover:bg-leaf hover:text-butter md:block"
            >
              {CAFE.phoneDisplay}
            </a>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label="Menu"
              aria-expanded={open}
              className="relative z-[80] flex h-11 w-11 flex-col items-center justify-center gap-[6px] rounded-full bg-leaf lg:hidden"
            >
              <span className={cn("h-px w-5 bg-butter transition-transform duration-500", open && "translate-y-[3.5px] rotate-45")} />
              <span className={cn("h-px w-5 bg-butter transition-transform duration-500", open && "-translate-y-[3.5px] -rotate-45")} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[65] flex flex-col justify-center bg-leaf px-8 text-butter lg:hidden"
            initial={{ clipPath: "circle(0% at 90% 6%)" }}
            animate={{ clipPath: "circle(150% at 90% 6%)" }}
            exit={{ clipPath: "circle(0% at 90% 6%)" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="space-y-2">
              {PAGES.map((p, i) => (
                <motion.li
                  key={p.to}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0, transition: { delay: 0.35 + i * 0.07, duration: 0.8, ease: EASE } }}
                  exit={{ opacity: 0 }}
                >
                  <TLink to={p.to} className="flex items-baseline gap-4 py-1" onClick={() => setOpen(false)}>
                    <span className="eyebrow w-6 text-gold-soft/70">0{i + 1}</span>
                    <span className={cn("font-display text-5xl italic", pathname === p.to && "text-gold-soft")}>{p.label}</span>
                  </TLink>
                </motion.li>
              ))}
            </ul>
            <a href={`tel:${CAFE.phone}`} className="mt-12 text-lg text-gold-soft">
              {CAFE.phoneDisplay}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-leaf-deep text-butter">
      <div className="border-b border-butter/10 py-6 font-display text-3xl italic text-butter/70 md:text-5xl">
        <Marquee
          slow
          items={["Chai + Snacks = Relax", "Kadak, mild, your way", "Take a chill pill", "Ek cutting, please", "Dine @ ₹99", "Monsoon mood"]}
        />
      </div>

      <div className="mx-auto grid max-w-[1500px] gap-14 px-6 pb-12 pt-20 md:grid-cols-12 md:px-12">
        <div className="md:col-span-5">
          <p className="font-deva text-2xl text-gold-soft">चायोस</p>
          <p className="font-display mt-1 text-6xl italic md:text-7xl">Chaayos</p>
          <p className="mt-6 max-w-sm text-butter/70">
            The Mindspace outpost for people who believe a good day is made of three or four good cups.
          </p>
          <div className="mt-8">
            <Btn to="/chai-studio" variant="cream">
              Build your chai
            </Btn>
          </div>
        </div>

        <div className="md:col-span-3">
          <p className="eyebrow mb-5 text-gold-soft">Explore</p>
          <ul className="space-y-3">
            {PAGES.map((p) => (
              <li key={p.to}>
                <TLink to={p.to} className="link-grow text-lg text-butter/90">
                  {p.label}
                </TLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="eyebrow mb-5 text-gold-soft">Find us</p>
          <address className="text-lg not-italic leading-relaxed text-butter/90">{CAFE.address}</address>
          <a href={`tel:${CAFE.phone}`} className="link-grow mt-5 inline-block text-2xl font-display italic text-gold-soft">
            {CAFE.phoneDisplay}
          </a>
          <p className="mt-6 text-sm leading-relaxed text-butter/55">
            Located inside the Mindspace business park — access may be limited to building occupants and their guests. Please check entry policy before visiting.
          </p>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1500px] flex-col items-start justify-between gap-3 border-t border-butter/10 px-6 py-6 text-xs text-butter/45 md:flex-row md:px-12">
        <p className="flex items-center gap-2">
          Brewed with <Leaf className="h-3 w-3 text-gold" /> for Airoli
        </p>
        <p>A fan-made tribute site for Chaayos, Mindspace Airoli. Menu prices are indicative — confirm at the counter.</p>
      </div>
    </footer>
  );
}
