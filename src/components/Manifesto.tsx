import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useRef } from "react";
import { Ornament } from "./Ornament";

const QUOTE = "Building AI systems that replace the busywork.";

export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 40%"],
  });

  // Subtle zoom as the quote enters — gives the whole manifesto a "close-up"
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1, 1.02]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.95], [0, 1, 1]);

  const words = QUOTE.split(" ");

  return (
    <section
      ref={ref}
      id="chapter-i"
      style={{ position: "relative" }}
      className="py-28 md:py-40"
    >
      <motion.div
        style={{ scale, opacity }}
        className="flex flex-col items-center gap-12 text-center"
      >
        <span className="roman text-[10px] tracking-imperial uppercase text-gold-500/80">
          I — The Invocation
        </span>

        <blockquote className="max-w-codex font-serif text-[34px] leading-[1.12] md:text-[60px] md:leading-[1.05] tracking-[-0.01em] text-parchment-50">
          <span className="text-gold-400/90">&ldquo;</span>
          {words.map((w, i) => {
            const start = 0.12 + (i / words.length) * 0.55;
            const end = start + 0.12;
            return (
              <Word
                key={i}
                progress={scrollYProgress}
                range={[start, end]}
                italic={w.includes("busywork")}
              >
                {w}
              </Word>
            );
          })}
          <span className="text-gold-400/90">&rdquo;</span>
        </blockquote>

        <motion.p
          style={{
            opacity: useTransform(scrollYProgress, [0.6, 0.9], [0, 1]),
            y: useTransform(scrollYProgress, [0.6, 0.9], [12, 0]),
          }}
          className="max-w-folio font-serif text-[18px] md:text-[20px] italic leading-relaxed text-parchment-300/90"
        >
          Co-founder building AI tools for law firms and small businesses.
          Twenty-four years of age. Based between New Jersey and the city of
          New York.
        </motion.p>

        <motion.div
          style={{
            opacity: useTransform(scrollYProgress, [0.75, 1], [0, 1]),
          }}
          className="w-full"
        >
          <Ornament variant="full" className="mx-auto max-w-2xl" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function Word({
  progress,
  range,
  italic,
  children,
}: {
  progress: MotionValue<number>;
  range: [number, number];
  italic?: boolean;
  children: string;
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const y = useTransform(progress, range, [12, 0]);
  const blur = useTransform(
    progress,
    range,
    ["blur(6px)", "blur(0px)"]
  );
  return (
    <motion.span
      style={{ opacity, y, filter: blur }}
      className={`inline-block mr-[0.22em] ${
        italic ? "italic text-parchment-100" : ""
      }`}
    >
      {children}
    </motion.span>
  );
}
