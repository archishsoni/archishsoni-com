import { motion, useScroll, useTransform } from "framer-motion";
import { Ornament } from "./Ornament";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.18, delayChildren: 0.3 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.2, ease: [0.2, 0.8, 0.2, 1] },
  },
};

export function Frontispiece() {
  const { scrollY } = useScroll();
  // Cinematic opening: as the reader scrolls away from the title page,
  // the frontispiece gently recedes (scale + y + fade) like a book closing.
  const opacity = useTransform(scrollY, [0, 600], [1, 0]);
  const scale = useTransform(scrollY, [0, 600], [1, 0.94]);
  const y = useTransform(scrollY, [0, 600], [0, -80]);
  const letterSpacing = useTransform(
    scrollY,
    [0, 600],
    ["0.04em", "0.12em"]
  );

  return (
    <header className="relative flex min-h-[92vh] flex-col items-center justify-center px-6 py-24 text-center">
      <motion.div
        style={{ opacity, scale, y }}
        variants={container}
        initial="hidden"
        animate="show"
        className="flex flex-col items-center gap-8 md:gap-10"
      >
        <motion.span
          variants={item}
          className="font-mono text-[10px] tracking-imperial uppercase text-gold-500/80"
        >
          Being an Accounting of
        </motion.span>

        <motion.h1
          variants={item}
          style={{ letterSpacing }}
          className="font-display text-[44px] leading-[1] md:text-[88px] md:leading-[0.95] uppercase text-parchment-50"
        >
          Archish
          <br className="md:hidden" /> <span className="md:inline">Soni</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="font-serif italic text-[20px] md:text-[26px] leading-snug text-parchment-200/90 max-w-[40ch]"
        >
          An operator of two ventures, a builder of systems that replace the
          busywork of professional work.
        </motion.p>

        <motion.div variants={item} className="w-full max-w-md">
          <Ornament variant="compact" />
        </motion.div>

        <motion.div
          variants={item}
          className="flex flex-col items-center gap-2"
        >
          <span className="roman text-[11px] tracking-imperial uppercase text-gold-500/90">
            Est. MMXXVI
          </span>
          <span className="font-mono text-[10px] tracking-regal uppercase text-parchment-600">
            New Jersey → New York
          </span>
        </motion.div>

        {/* scroll hint — fades out as soon as the reader begins scrolling */}
        <motion.div
          style={{ opacity: useTransform(scrollY, [0, 120], [1, 0]) }}
          className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[9px] tracking-imperial uppercase text-gold-500/70">
            Turn the page
          </span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="block h-4 w-px bg-gold-500/50"
          />
        </motion.div>
      </motion.div>

      {/* Corner marks */}
      <CornerMark className="left-6 top-6 md:left-10 md:top-10" />
      <CornerMark className="right-6 top-6 md:right-10 md:top-10" flipX />
      <CornerMark className="bottom-6 left-6 md:bottom-10 md:left-10" flipY />
      <CornerMark
        className="bottom-6 right-6 md:bottom-10 md:right-10"
        flipX
        flipY
      />
    </header>
  );
}

function CornerMark({
  className = "",
  flipX = false,
  flipY = false,
}: {
  className?: string;
  flipX?: boolean;
  flipY?: boolean;
}) {
  const sx = flipX ? -1 : 1;
  const sy = flipY ? -1 : 1;
  return (
    <motion.svg
      viewBox="0 0 40 40"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.4, duration: 1.2 }}
      className={`absolute h-8 w-8 md:h-10 md:w-10 text-gold-500/70 draw-in ${className}`}
      style={{ transform: `scale(${sx}, ${sy})` }}
      aria-hidden
    >
      <g fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round">
        <path d="M2 18 L2 2 L18 2" />
        <path d="M6 10 C 10 6, 14 6, 18 10" />
        <circle cx="2" cy="2" r="1" fill="currentColor" />
      </g>
    </motion.svg>
  );
}
