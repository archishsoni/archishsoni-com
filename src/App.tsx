import { motion, useScroll, useSpring } from "framer-motion";
import { Frontispiece } from "./components/Frontispiece";
import { Manifesto } from "./components/Manifesto";
import { Lineage } from "./components/Lineage";
import { Commissions } from "./components/Commissions";
import { Endorsements } from "./components/Endorsements";
import { Correspondence } from "./components/Correspondence";
import { Ornament } from "./components/Ornament";

export default function App() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.4,
  });

  return (
    <div className="paper vignette relative min-h-screen bg-ink-950 text-parchment-200">
      {/* Thin gold progress rule at the top — the reader's place in the folio */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-gold-700 via-gold-400 to-gold-700"
      />

      {/* Chapter indicator — quiet, fixed, roman numerals on the right */}
      <ChapterIndex />

      <div className="relative z-10 mx-auto w-full max-w-4xl px-6 md:px-10">
        <Frontispiece />

        <Ornament variant="full" className="my-4" />

        <Manifesto />
        <SectionRule />

        <Lineage />
        <SectionRule />

        <Commissions />
        <SectionRule />

        <Endorsements />
        <SectionRule />

        <Correspondence />

        <footer className="mt-8 flex flex-col items-center gap-2 border-t border-gold-700/20 py-10 text-center">
          <Ornament variant="mark" className="mb-2" />
          <span className="roman text-[10px] tracking-imperial uppercase text-gold-500/70">
            MMXXVI · Archish Soni
          </span>
          <span className="font-mono text-[9px] tracking-regal uppercase text-parchment-600">
            archishsoni.com · A folio of two ventures
          </span>
        </footer>
      </div>
    </div>
  );
}

function SectionRule() {
  return (
    <div className="mx-auto max-w-2xl">
      <Ornament variant="compact" />
    </div>
  );
}

const chapters = [
  { numeral: "I", id: "#chapter-i", label: "Invocation" },
  { numeral: "II", id: "#chapter-ii", label: "Lineage" },
  { numeral: "III", id: "#chapter-iii", label: "Commissions" },
  { numeral: "IV", id: "#chapter-iv", label: "Endorsements" },
  { numeral: "V", id: "#chapter-v", label: "Correspondence" },
];

function ChapterIndex() {
  return (
    <nav
      aria-label="Chapters"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 lg:flex"
    >
      {chapters.map((c) => (
        <a
          key={c.numeral}
          href={c.id}
          className="group flex items-center gap-3 font-display text-[11px] tracking-imperial uppercase text-gold-500/50 transition-colors hover:text-gold-400"
        >
          <span className="translate-x-2 text-[9px] opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100">
            {c.label}
          </span>
          <span className="w-6 text-right">{c.numeral}</span>
          <span className="h-px w-3 bg-current" />
        </a>
      ))}
    </nav>
  );
}
