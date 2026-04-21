import { motion } from "framer-motion";

type Props = {
  variant?: "full" | "compact" | "mark";
  className?: string;
};

// A symmetric fleuron + rule — three-leaf scroll flanked by hairline rules.
export function Ornament({ variant = "full", className = "" }: Props) {
  if (variant === "mark") {
    return (
      <motion.svg
        viewBox="0 0 60 30"
        className={`h-6 w-12 text-gold-500 ${className}`}
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
        aria-hidden
      >
        <g fill="none" stroke="currentColor" strokeWidth="0.75" strokeLinecap="round">
          <path d="M30 4 C 24 10, 24 18, 30 24 C 36 18, 36 10, 30 4 Z" />
          <path d="M14 15 C 22 11, 22 19, 30 15" />
          <path d="M46 15 C 38 11, 38 19, 30 15" />
          <circle cx="30" cy="15" r="1" fill="currentColor" />
        </g>
      </motion.svg>
    );
  }

  if (variant === "compact") {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className={`flex items-center justify-center gap-4 ${className}`}
        aria-hidden
      >
        <span className="rule-gold h-px w-16 md:w-24" />
        <Ornament variant="mark" />
        <span className="rule-gold h-px w-16 md:w-24" />
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 1.4, ease: "easeOut" }}
      className={`flex items-center justify-center gap-5 ${className}`}
      aria-hidden
    >
      <span className="rule-gold h-px flex-1" />
      <motion.svg
        viewBox="0 0 120 40"
        className="h-8 w-28 text-gold-500"
        initial={{ opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 1.2, delay: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
        aria-hidden
      >
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeLinecap="round"
        >
          {/* center bloom */}
          <path d="M60 8 C 52 16, 52 24, 60 32 C 68 24, 68 16, 60 8 Z" />
          <circle cx="60" cy="20" r="1.4" fill="currentColor" />
          {/* left scroll */}
          <path d="M50 20 C 42 14, 34 14, 28 20 C 34 26, 42 26, 50 20" />
          <path d="M28 20 C 22 17, 16 17, 10 20" />
          <circle cx="10" cy="20" r="0.9" fill="currentColor" />
          {/* right scroll */}
          <path d="M70 20 C 78 14, 86 14, 92 20 C 86 26, 78 26, 70 20" />
          <path d="M92 20 C 98 17, 104 17, 110 20" />
          <circle cx="110" cy="20" r="0.9" fill="currentColor" />
        </g>
      </motion.svg>
      <span className="rule-gold h-px flex-1" />
    </motion.div>
  );
}
