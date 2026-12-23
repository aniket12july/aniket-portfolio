import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../../data/content";
import { BlurWords, SectionLabel } from "./motion";

gsap.registerPlugin(ScrollTrigger);

function Panel({ project, index, onActivate }) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <article
      data-testid={`project-panel-${num}`}
      onMouseEnter={onActivate}
      className="group relative h-screen w-screen shrink-0 overflow-hidden border-t border-white/[0.07] bg-ink"
    >
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          draggable="false"
          loading={index === 0 ? "eager" : "lazy"}
          className="h-full w-full scale-105 object-cover object-center opacity-[0.68] transition-[opacity,transform] duration-700 group-hover:scale-[1.09] group-hover:opacity-[0.76]"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/90" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/15" />
      <div className="absolute left-[5vw] right-[5vw] top-[5vh] z-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="h-px w-7 bg-red-500/60" />
          <span
            data-testid={`project-number-${num}`}
            className="font-tech text-[9px] tracking-[0.2em] text-red-400"
          >
            {num}
          </span>
        </div>
        <span className="font-tech text-[9px] uppercase tracking-[0.18em] text-white/40">
          {project.year}
        </span>
      </div>
      <div className="absolute bottom-[7vh] left-[5vw] right-[5vw] z-20">
        <div className="max-w-[900px]">
          <p className="mb-5 font-tech text-[9px] uppercase tracking-[0.22em] text-white/40">
            {project.category}
          </p>
          <h2
            data-testid={`project-title-${num}`}
            className="font-display text-[clamp(3.5rem,8vw,9rem)] font-black leading-[0.78] tracking-[-0.065em] text-[#f1f0ec]"
          >
            {project.title}
          </h2>
          <p className="mt-6 max-w-[470px] font-body text-[10px] font-light leading-[1.7] tracking-[0.015em] text-white/45 sm:text-xs">
            {project.description}
          </p>
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-[-3vw] right-[2vw] z-10 hidden font-display text-[20vw] font-black leading-none tracking-[-0.1em] text-white/[0.025] md:block">
        {num}
      </div>
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        data-testid={`project-open-mobile-${num}`}
        aria-label={`Open ${project.title}`}
        className="absolute bottom-[7vh] right-[5vw] z-30 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/30 font-tech text-[11px] text-white/70 backdrop-blur-md md:hidden"
      >
        <ArrowUpRight className="h-4 w-4" />
      </a>
    </article>
  );
}

export default function Work() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [active, setActive] = useState(PROJECTS[0]);
  const [hovering, setHovering] = useState(false);
  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);
  const pillX = useSpring(mx, { stiffness: 260, damping: 26 });
  const pillY = useSpring(my, { stiffness: 260, damping: 26 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const getDist = () => track.scrollWidth - window.innerWidth;
      gsap.to(track, {
        x: () => -getDist(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${getDist()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleMove = (e) => {
    const rect = sectionRef.current.getBoundingClientRect();
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };

  return (
    <section id="projects" data-testid="work-section" className="relative w-full overflow-hidden bg-ink">
      <section className="relative flex h-screen min-h-[100svh] w-full items-center justify-center overflow-hidden bg-ink px-5 text-white sm:px-8 md:px-12 lg:px-16 xl:px-20">
        <div className="absolute left-5 top-[7vh] z-20 sm:left-8 md:left-12 lg:left-16 xl:left-20">
          <SectionLabel num="02" text="Work" />
        </div>
        <div className="w-full max-w-[1180px] text-center">
          <BlurWords
            text="A few things I've built."
            italicFrom={1}
            className="mx-auto max-w-[1000px] font-tech text-[clamp(2.2rem,5vw,5rem)] font-extralight leading-[1.03] tracking-[-0.045em] text-white/90"
          />
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            className="mx-auto mt-8 max-w-[470px]"
          >
            <p className="font-body text-[clamp(0.72rem,0.9vw,0.9rem)] font-light leading-[1.65] tracking-[0.02em] text-white/42">
              Selected work across data analytics, applied AI, and machine learning — each project
              built to a measurable outcome.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-[6vh] left-1/2 z-20 -translate-x-1/2">
          <div className="flex items-center gap-3">
            <span className="h-px w-7 bg-white/15" />
            <span className="font-tech text-[8px] uppercase tracking-[0.23em] text-white/[0.22]">
              Selected work
            </span>
            <span className="h-px w-7 bg-white/15" />
          </div>
        </div>
      </section>

      <section
        ref={sectionRef}
        data-testid="work-panels"
        className="relative h-screen w-full overflow-hidden bg-ink"
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onMouseMove={handleMove}
      >
        <div ref={trackRef} className="flex h-screen w-max will-change-transform">
          {PROJECTS.map((project, i) => (
            <Panel key={project.title} project={project} index={i} onActivate={() => setActive(project)} />
          ))}
        </div>
        <motion.a
          href={active.link}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="work-open-cursor-pill"
          aria-label="Open project"
          className="absolute left-0 top-0 z-[100] hidden h-[34px] w-[74px] items-center justify-center rounded-full border border-white/[0.24] bg-ink/70 px-3 shadow-[0_8px_30px_rgba(0,0,0,0.18)] backdrop-blur-[8px] transition-[background-color,border-color] duration-300 hover:border-white/[0.55] hover:bg-[#f1f0ec] md:flex"
          style={{ x: pillX, y: pillY, translateX: "-50%", translateY: "-50%" }}
          animate={{ opacity: hovering ? 1 : 0, scale: hovering ? 1 : 0.5 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <span className="font-tech text-[7px] uppercase tracking-[0.18em] text-white/65">
            Open ↗
          </span>
        </motion.a>
      </section>
    </section>
  );
}
