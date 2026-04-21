import { motion } from "framer-motion";
import { Chapter } from "./Chapter";

type Item = { label: string; meta: string; href: string };

const items: Item[] = [
  {
    label: "NY Weekly",
    meta: "A feature of record",
    href: "https://nyweeklyjournal.com/blog/cybersphere-by-archish-soni-is-quietly-reshaping-the-future-of-ai-agents",
  },
  {
    label: "WikiGenius",
    meta: "A profile in the biographical register",
    href: "https://wikigenius.org/wiki/Archish_Soni",
  },
  {
    label: "@archie",
    meta: "Verified · A following of 53,800 souls",
    href: "https://instagram.com/archie",
  },
];

export function Endorsements() {
  return (
    <Chapter numeral="IV" title="The Endorsements">
      <ul className="mx-auto max-w-codex divide-y divide-gold-700/25 border-y border-gold-700/25">
        {items.map((it, i) => (
          <motion.li
            key={it.label}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.9,
              delay: i * 0.1,
              ease: [0.2, 0.8, 0.2, 1],
            }}
          >
            <a
              href={it.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-baseline justify-between gap-6 py-6 md:py-7"
            >
              <span className="flex items-baseline gap-4">
                <span className="font-display text-gold-500/80 text-[14px] tracking-regal">
                  ✦
                </span>
                <span className="font-display uppercase tracking-regal text-[16px] md:text-[18px] text-parchment-100 group-hover:text-parchment-50 transition-colors">
                  {it.label}
                </span>
              </span>
              <span className="flex items-baseline gap-4 text-right">
                <span className="font-serif italic text-[15px] md:text-[16px] text-parchment-300">
                  {it.meta}
                </span>
                <span className="text-gold-500 transition-transform group-hover:translate-x-1">
                  →
                </span>
              </span>
            </a>
          </motion.li>
        ))}
      </ul>
    </Chapter>
  );
}
