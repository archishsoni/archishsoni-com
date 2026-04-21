import { motion } from "framer-motion";
import { Chapter } from "./Chapter";
import { Ornament } from "./Ornament";

const SIGNATURE = "Archish Soni";

export function Correspondence() {
  return (
    <Chapter numeral="V" title="The Correspondence">
      <div className="mx-auto flex max-w-codex flex-col items-center gap-14 text-center">
        <motion.blockquote
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}
          className="font-serif text-[36px] leading-[1.12] md:text-[56px] md:leading-[1.05] tracking-[-0.01em] text-parchment-50"
        >
          Building something{" "}
          <em className="text-gold-400">interesting</em>?
          <br />
          Let us{" "}
          <span className="italic text-parchment-100">correspond</span>.
        </motion.blockquote>

        <Ornament variant="compact" />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex flex-col items-center gap-5"
        >
          <a
            href="mailto:archish@getcybersphere.com"
            className="link-gold font-serif text-[22px] md:text-[26px] text-parchment-50"
          >
            archish@getcybersphere.com
          </a>
          <a
            href="https://instagram.com/archie"
            target="_blank"
            rel="noreferrer"
            className="link-gold font-serif italic text-[16px] md:text-[18px] text-parchment-300"
          >
            @archie on Instagram ↗
          </a>
        </motion.div>

        {/* Signature — each letter fades in with a hand-penned feel */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          transition={{
            staggerChildren: 0.05,
            delayChildren: 0.4,
          }}
          className="mt-6 flex flex-col items-center gap-2"
        >
          <span
            className="font-script text-[40px] md:text-[56px] leading-none text-parchment-100"
            aria-label={SIGNATURE}
          >
            {SIGNATURE.split("").map((ch, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 10, rotate: -6, filter: "blur(4px)" },
                  visible: {
                    opacity: 1,
                    y: 0,
                    rotate: 0,
                    filter: "blur(0px)",
                    transition: {
                      duration: 0.8,
                      ease: [0.2, 0.8, 0.2, 1],
                    },
                  },
                }}
                className="inline-block"
              >
                {ch === " " ? "\u00A0" : ch}
              </motion.span>
            ))}
          </span>
          <motion.span
            variants={{
              hidden: { scaleX: 0, opacity: 0 },
              visible: {
                scaleX: 1,
                opacity: 1,
                transition: { duration: 1.2, ease: [0.2, 0.8, 0.2, 1] },
              },
            }}
            className="h-px w-32 origin-left bg-gold-500/60"
          />
          <motion.span
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { duration: 0.8 } },
            }}
            className="roman text-[10px] tracking-imperial uppercase text-gold-500/80"
          >
            Signed, in New York
          </motion.span>
        </motion.div>
      </div>
    </Chapter>
  );
}
