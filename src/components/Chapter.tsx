import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { ReactNode } from "react";

type Props = {
  numeral: string;
  title: string;
  children: ReactNode;
  className?: string;
};

export function Chapter({ numeral, title, children, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Subtle parallax on the header — drifts ±30px, never obscures body copy
  const headY = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const numeralLetterSpacing = useTransform(
    scrollYProgress,
    [0, 1],
    ["0.04em", "0.12em"]
  );

  return (
    <section
      ref={ref}
      style={{ position: "relative" }}
      className={`py-24 md:py-32 ${className}`}
      id={`chapter-${numeral.toLowerCase()}`}
    >
      <motion.header
        style={{ y: headY }}
        className="relative mb-16 md:mb-20 flex flex-col items-center text-center"
      >
        {/* Decorative oversized numeral — a chapter-opener, not a watermark */}
        <motion.span
          aria-hidden
          style={{ letterSpacing: numeralLetterSpacing }}
          className="pointer-events-none block select-none font-display uppercase leading-[0.85] text-[120px] md:text-[180px] lg:text-[220px] text-gold-500/15"
        >
          {numeral}
        </motion.span>

        <div className="-mt-2 flex flex-col items-center gap-3">
          <span className="roman text-[10px] tracking-imperial uppercase text-gold-500/80">
            Chapter {numeral}
          </span>
          <span className="h-px w-12 bg-gold-500/40" />
          <h2 className="font-display text-[22px] md:text-[28px] tracking-regal uppercase text-parchment-100">
            {title}
          </h2>
        </div>
      </motion.header>

      <div className="relative">{children}</div>
    </section>
  );
}
