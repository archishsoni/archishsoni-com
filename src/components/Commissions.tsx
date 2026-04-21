import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Chapter } from "./Chapter";

type Commission = {
  numeral: string;
  name: string;
  url: string;
  display: string;
  tagline: string;
  description: string;
  status: string;
  craft: string;
};

const commissions: Commission[] = [
  {
    numeral: "I",
    name: "Tabula",
    url: "https://trytabula.ai",
    display: "trytabula.ai",
    tagline: "A platform for the bankruptcy bar",
    description:
      "Ingests client records, performs the means test, and delivers court-ready petitions in twenty-five minutes — where once the craft required four hours of an attorney's labour.",
    status: "In the studio · Active product development",
    craft: "Software · AI · Legal",
  },
  {
    numeral: "II",
    name: "Cybersphere",
    url: "https://getcybersphere.com",
    display: "getcybersphere.com",
    tagline: "A studio of voice agents & automations",
    description:
      "An AI implementation house deploying voice agents, automations, and lead-generation machinery for small businesses. Under active engagement by firms of the legal trade.",
    status: "In public practice · Live, paying clients",
    craft: "Agency · AI · SMB",
  },
];

export function Commissions() {
  return (
    <Chapter numeral="III" title="The Commissions">
      <div className="mx-auto max-w-codex grid gap-6 md:grid-cols-2">
        {commissions.map((c, i) => (
          <CommissionPanel key={c.name} c={c} index={i} />
        ))}
      </div>
    </Chapter>
  );
}

function CommissionPanel({ c, index }: { c: Commission; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 90%", "center 60%"],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    [index === 0 ? -60 : 60, 0]
  );
  const opacity = useTransform(scrollYProgress, [0, 0.8], [0, 1]);
  const blur = useTransform(
    scrollYProgress,
    [0, 1],
    ["blur(10px)", "blur(0px)"]
  );

  return (
    <motion.a
      ref={ref}
      href={c.url}
      target="_blank"
      rel="noreferrer"
      style={{ x, opacity, filter: blur, position: "relative" }}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 140, damping: 20 }}
      className="group relative flex flex-col overflow-hidden rounded-sm border border-gold-700/30 bg-gradient-to-b from-ink-900/80 to-ink-950/90 transition-colors hover:border-gold-500/50"
    >
      {/* Illuminated capital block */}
      <div className="flex items-start justify-between border-b border-gold-700/30 px-6 pt-6 pb-4 md:px-8 md:pt-8">
        <div className="flex items-baseline gap-4">
          <span className="font-display text-[44px] leading-none text-gold-500/90 transition-colors group-hover:text-gold-400">
            {c.numeral}
          </span>
          <div className="flex flex-col">
            <span className="font-display uppercase tracking-regal text-[20px] text-parchment-50">
              {c.name}
            </span>
            <span className="font-serif italic text-[15px] text-parchment-300">
              {c.tagline}
            </span>
          </div>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-regal text-parchment-500 opacity-0 transition-opacity group-hover:opacity-100">
          {c.display} ↗
        </span>
      </div>

      <div className="flex flex-col gap-6 px-6 py-6 md:px-8 md:py-8">
        <p className="font-serif text-[17px] md:text-[18px] leading-[1.7] text-parchment-200">
          {c.description}
        </p>

        <div className="mt-auto flex flex-col gap-3 border-t border-gold-700/20 pt-5">
          <div className="flex items-center gap-2">
            <span className="inline-block h-1 w-6 bg-gold-500/70" />
            <span className="font-mono text-[10px] tracking-regal uppercase text-parchment-400">
              {c.status}
            </span>
          </div>
          <span className="font-mono text-[10px] tracking-regal uppercase text-parchment-600">
            {c.craft}
          </span>
        </div>
      </div>
    </motion.a>
  );
}
