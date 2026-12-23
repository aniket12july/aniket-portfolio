import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "../../data/content";
import { MaskedLines, EASE } from "./motion";

export default function Hero({ loaded }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <section
      id="home"
      ref={ref}
      data-testid="hero-section"
      className="relative h-screen w-full overflow-hidden bg-black"
    >
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.12 }}
          animate={loaded ? { scale: 1 } : { scale: 1.12 }}
          transition={{ duration: 2.4, ease: EASE }}
        >
          <img
            src={PROFILE.heroImage}
            alt=""
            draggable="false"
            className="h-full w-full object-cover object-center"
          />
        </motion.div>
      </motion.div>
      <div className="hero-glow pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40" />
      <div className="pointer-events-none absolute inset-0 z-20">
        <div className="absolute bottom-[15vh] left-[6vw] z-20 w-[70vw] max-w-[1050px] max-lg:w-[78vw] max-md:bottom-[19vh] max-md:left-[5vw] max-md:w-[90vw] max-sm:bottom-[21vh] max-sm:w-[91vw]">
          <MaskedLines
            as="h1"
            play={loaded}
            delay={0.15}
            testid="hero-headline"
            lines={PROFILE.hero.lines}
            className="select-none font-display text-[clamp(4rem,8.4vw,10rem)] font-black leading-[0.76] tracking-[-0.065em] text-white antialiased max-lg:text-[clamp(3.5rem,9vw,7rem)] max-md:text-[clamp(3.1rem,14vw,6rem)] max-md:leading-[0.79] max-sm:text-[clamp(2.65rem,14.2vw,5rem)]"
          />
        </div>
        <motion.div
          className="absolute bottom-[6.5vh] left-[6vw] z-20 max-md:bottom-[8vh] max-md:left-[5vw] max-sm:bottom-[9vh]"
          initial={{ opacity: 0, y: 16 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.9, duration: 0.8, ease: "easeOut" }}
        >
          <div className="flex items-start gap-3 sm:gap-4">
            <span className="mt-[0.48em] h-px w-7 shrink-0 bg-white/55 sm:w-9 md:w-11" />
            <p className="max-w-[270px] font-tech text-[clamp(0.7rem,0.9vw,0.92rem)] font-extralight uppercase leading-[1.5] tracking-[0.08em] text-white/70 max-md:max-w-[240px] max-sm:max-w-[200px]">
              {PROFILE.hero.tagline[0]}
              <br />
              {PROFILE.hero.tagline[1]}
            </p>
          </div>
        </motion.div>
        <motion.div
          className="absolute bottom-[6.5vh] right-[6vw] z-20 max-md:bottom-[8vh] max-md:right-[5vw] max-sm:bottom-[9vh] max-sm:right-[5vw]"
          initial={{ opacity: 0, y: 16 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.05, duration: 0.8, ease: "easeOut" }}
        >
          <a
            href={`mailto:${PROFILE.email}`}
            data-testid="hero-lets-talk-link"
            aria-label="Let's talk"
            className="group pointer-events-auto relative inline-flex items-center gap-3 pb-2 font-tech text-[10px] uppercase tracking-[0.22em] text-white/85 transition-colors duration-300 hover:text-white sm:text-[11px] md:text-xs"
          >
            <span>Let's talk</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-white/65 transition-transform duration-500 ease-out group-hover:scale-x-100" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
