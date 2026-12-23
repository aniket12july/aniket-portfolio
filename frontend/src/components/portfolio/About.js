import { motion } from "framer-motion";
import { PROFILE } from "../../data/content";
import { BlurWords, SectionLabel } from "./motion";

export default function About() {
  return (
    <section id="about" data-testid="about-section" className="relative w-full overflow-hidden bg-ink">
      <div className="relative h-screen w-full overflow-hidden bg-black">
        <motion.div
          className="absolute inset-0 overflow-hidden"
          initial={{ scale: 1.06 }}
          whileInView={{ scale: 1.02 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.6, ease: "easeOut" }}
        >
          <img
            src={PROFILE.heroImage}
            alt=""
            draggable="false"
            className="h-full w-full object-cover object-center opacity-[0.56] grayscale contrast-[1.05]"
          />
        </motion.div>
        <div className="pointer-events-none absolute inset-0 bg-black/25" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/60" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[65vw] w-[65vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-700/[0.12] blur-[150px]" />
        <div className="absolute left-[5vw] top-[7vh] z-20">
          <SectionLabel num="01" text="About" />
        </div>
        <div className="absolute left-1/2 top-1/2 z-20 w-[90vw] -translate-x-1/2 -translate-y-1/2 text-center">
          <BlurWords
            text={PROFILE.about.statement}
            italicFrom={PROFILE.about.statementItalicFrom}
            className="mx-auto max-w-[860px] font-tech text-[clamp(1.7rem,3.2vw,3.6rem)] font-extralight leading-[1.08] tracking-[-0.025em] text-white/90"
          />
        </div>
        <div className="absolute bottom-[6vh] left-1/2 z-20 -translate-x-1/2">
          <div className="flex items-center gap-3">
            <span className="h-px w-7 bg-white/20" />
            <span className="font-tech text-[8px] uppercase tracking-[0.23em] text-white/35">
              Keep scrolling
            </span>
            <span className="h-px w-7 bg-white/20" />
          </div>
        </div>
      </div>

      <div className="relative flex min-h-[100svh] w-full overflow-hidden bg-[#080808] py-[14vh] text-bone lg:py-0">
        <div className="absolute right-[2.2vw] top-1/2 z-30 hidden -translate-y-1/2 items-center lg:flex">
          <div className="flex h-[72vh] items-center gap-4">
            <div className="h-full w-px bg-white/[0.1]" />
            <span className="rotate-90 whitespace-nowrap font-tech text-[9px] uppercase tracking-[0.24em] text-white/[0.42]">
              About
            </span>
          </div>
        </div>
        <div className="relative z-20 flex w-full flex-col justify-center px-[6vw] lg:w-[56%] lg:px-[5vw] lg:pr-[4vw]">
          <SectionLabel num="01" text="About" className="mb-8" />
          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="max-w-[880px] font-display text-[clamp(2.15rem,3.65vw,4.45rem)] font-normal leading-[1.03] tracking-[-0.048em] text-bone"
          >
            I build models that <span className="italic text-[#D7D5CF]">explain</span> and
            pipelines that <span className="italic text-[#D7D5CF]">deliver.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.12, ease: "easeOut" }}
            className="mt-8 max-w-[600px] font-body text-[11px] font-light leading-[1.75] tracking-[0.01em] text-white/[0.52] sm:text-xs md:text-[13px]"
          >
            {PROFILE.about.paragraph}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.22, ease: "easeOut" }}
            className="mt-10 flex flex-wrap items-center overflow-hidden whitespace-nowrap font-tech text-[8px] uppercase tracking-[0.18em] text-white/[0.42] sm:text-[9px]"
          >
            {PROFILE.about.meta.map((item, i) => (
              <span key={item.label} className="flex items-center">
                {i > 0 && <span className="mx-4 h-3 w-px shrink-0 bg-red-500/[0.65]" />}
                <span
                  className={`transition-colors duration-300 hover:text-white/[0.85] ${item.bright ? "text-white/[0.62] hover:!text-white/[0.9]" : ""}`}
                >
                  {item.label}
                </span>
              </span>
            ))}
          </motion.div>
        </div>
        <motion.div
          className="absolute right-0 top-0 hidden h-full w-[46%] overflow-hidden lg:block"
          initial={{ opacity: 0, x: 70 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
        >
          <img
            src={PROFILE.heroImage}
            alt=""
            draggable="false"
            className="h-full w-full object-cover object-center opacity-90 saturate-[0.9] contrast-[1.02] brightness-[0.92]"
          />
          <div className="pointer-events-none absolute inset-y-0 left-0 w-[38%] bg-gradient-to-r from-[#080808] via-[#080808]/60 to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-red-900/[0.08] mix-blend-screen" />
        </motion.div>
      </div>
    </section>
  );
}
