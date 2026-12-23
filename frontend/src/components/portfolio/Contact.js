import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { PROFILE } from "../../data/content";
import { MaskedLines, SectionLabel } from "./motion";

const NAV = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Work", "#projects"],
];

export default function Contact({ onNavigate }) {
  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-ink px-[6vw] pb-8 pt-[16vh] max-md:px-5"
    >
      <div>
        <SectionLabel num="03" text="Contact" className="mb-10" />
        <MaskedLines
          inview
          as="h2"
          testid="contact-headline"
          lines={["GET IN", "TOUCH."]}
          className="font-display text-[clamp(4rem,11vw,12rem)] font-black leading-[0.8] tracking-[-0.065em] text-bone"
        />
        <div className="mt-14 flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
          <motion.a
            href={`mailto:${PROFILE.email}`}
            data-testid="contact-email-link"
            className="group inline-flex items-center gap-3 self-start font-tech text-[clamp(1.05rem,2vw,1.7rem)] font-extralight text-white/85 transition-colors duration-300 hover:text-white"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          >
            {PROFILE.email}
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </motion.a>
          <motion.div
            className="flex flex-col gap-5"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.45, ease: "easeOut" }}
          >
            <span className="font-tech text-[10px] uppercase tracking-[0.2em] text-white/40">
              Elsewhere
            </span>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact-social-github"
              className="group inline-flex items-center gap-3 font-tech text-sm font-extralight text-white/70 transition-colors duration-300 hover:text-white"
            >
              <Github className="h-4 w-4" />
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact-social-linkedin"
              className="group inline-flex items-center gap-3 font-tech text-sm font-extralight text-white/70 transition-colors duration-300 hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </a>
          </motion.div>
        </div>
      </div>
      <motion.footer
        className="mt-20 flex flex-col gap-6 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <span className="font-tech text-[9px] uppercase tracking-[0.2em] text-white/35">
          © 2026 {PROFILE.name}
        </span>
        <nav className="flex items-center gap-6">
          {NAV.map(([label, target]) => (
            <button
              key={target}
              data-testid={`footer-nav-${target.slice(1)}`}
              onClick={() => onNavigate(target)}
              className="group inline-flex items-center gap-1.5 font-tech text-[10px] uppercase tracking-[0.2em] text-white/55 transition-colors duration-300 hover:text-white"
            >
              {label}
              <ArrowUpRight className="h-3 w-3" />
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-6">
          <span className="font-tech text-[9px] uppercase tracking-[0.2em] text-white/35">
            {PROFILE.location}
          </span>
          <button
            data-testid="go-to-top-button"
            onClick={() => onNavigate("#home")}
            aria-label="Go to top"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors duration-300 hover:border-white/60 hover:text-white"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </motion.footer>
    </section>
  );
}
