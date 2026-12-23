import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, X } from "lucide-react";
import { PROFILE } from "../../data/content";

const LINKS = [
  { num: "01", label: "ABOUT", target: "#about" },
  { num: "02", label: "WORK", target: "#projects" },
  { num: "03", label: "CONTACT", target: "#contact" },
];

export default function MenuOverlay({ open, onClose, onNavigate }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          data-testid="menu-overlay"
          className="fixed inset-0 z-[70] bg-ink"
          initial={{ y: "-100%" }}
          animate={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          <button
            data-testid="menu-close-button"
            onClick={onClose}
            className="absolute right-[6vw] top-7 z-10 flex items-center gap-3 font-tech text-[11px] uppercase tracking-[0.22em] text-white/85 transition-colors duration-300 hover:text-white max-md:right-5"
          >
            Close
            <X className="h-4 w-4" />
          </button>
          <div className="flex h-full flex-col justify-center gap-14 px-[6vw] py-24 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
            <nav className="flex flex-col gap-2">
              {LINKS.map((link, i) => (
                <motion.a
                  key={link.num}
                  href={link.target}
                  data-testid={`menu-link-${link.label.toLowerCase()}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.target);
                  }}
                  className="group flex items-baseline gap-5"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.09, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="font-tech text-[10px] tracking-[0.2em] text-white/40">
                    {link.num}
                  </span>
                  <span className="font-tech text-[clamp(2.4rem,7vw,5.2rem)] font-extralight uppercase leading-[1.08] tracking-[0.01em] text-bone transition-colors duration-300 group-hover:text-red-400">
                    {link.label}
                  </span>
                </motion.a>
              ))}
            </nav>
            <motion.div
              className="flex flex-col gap-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex flex-col gap-3">
                <span className="font-tech text-[10px] uppercase tracking-[0.2em] text-white/40">
                  Get in touch
                </span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  data-testid="menu-email-link"
                  className="group inline-flex items-center gap-2 font-tech text-lg font-extralight text-white/90 transition-colors duration-300 hover:text-red-400 sm:text-2xl"
                >
                  {PROFILE.email}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
              <div className="flex flex-col gap-4">
                <span className="font-tech text-[10px] uppercase tracking-[0.2em] text-white/40">
                  Elsewhere
                </span>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="menu-social-github"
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
                  data-testid="menu-social-linkedin"
                  className="group inline-flex items-center gap-3 font-tech text-sm font-extralight text-white/70 transition-colors duration-300 hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
