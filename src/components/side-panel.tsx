"use client";

import { motion, useReducedMotion } from "framer-motion";
import { shop } from "@/lib/content";

const anchors = [
  { label: "Menu", href: "#menu" },
  { label: "Roast", href: "#roast" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit", href: "#visit" },
];

export function SidePanel() {
  const reduceMotion = useReducedMotion();

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.1, delayChildren: 0.15 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] as const },
    },
  };

  return (
    <aside className="bg-forest text-cream lg:fixed lg:inset-y-0 lg:left-0 lg:w-[40%] lg:overflow-y-auto">
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="flex min-h-full flex-col gap-8 p-8 lg:p-10"
      >
        <motion.div variants={item}>
          <p className="font-display text-3xl leading-tight sm:text-4xl">
            Wren <span className="text-terracotta">&amp;</span> Kettle
          </p>
          <p className="mt-2 text-xs font-bold tracking-[0.3em] text-cream/60 uppercase">
            {shop.nameSuffix} · Louisville
          </p>
        </motion.div>

        <motion.div
          variants={item}
          className="placeholder-hatch-dark flex aspect-[16/9] items-center justify-center border border-dashed border-cream/25 lg:aspect-auto lg:min-h-0 lg:flex-1"
        >
          <span className="px-4 text-center text-xs font-bold tracking-[0.2em] text-cream/50 uppercase">
            Photo · The shop, steam on the window
          </span>
        </motion.div>

        <motion.p
          variants={item}
          className="font-display text-2xl leading-snug text-balance"
        >
          {shop.tagline}
        </motion.p>

        <motion.div variants={item} className="text-sm leading-relaxed text-cream/70">
          <p className="text-xs font-bold tracking-[0.25em] text-cream/50 uppercase">
            Hours
          </p>
          <p className="mt-2">{shop.hoursGlance}</p>
          <p className="mt-1">{shop.address}</p>
        </motion.div>

        <motion.div variants={item}>
          <a
            href={shop.phoneHref}
            className="block bg-terracotta px-6 py-4 text-center text-sm font-bold tracking-[0.15em] text-cream uppercase transition-colors duration-300 hover:bg-cream hover:text-forest"
          >
            Call {shop.phoneDisplay}
          </a>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs font-bold tracking-[0.2em] uppercase">
            {anchors.map((anchor) => (
              <a
                key={anchor.href}
                href={anchor.href}
                className="text-cream/60 transition-colors hover:text-cream"
              >
                {anchor.label}
              </a>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </aside>
  );
}
