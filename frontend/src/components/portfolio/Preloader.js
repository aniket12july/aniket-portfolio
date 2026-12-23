import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Preloader({ onDone }) {
  const [n, setN] = useState(0);
  const [exit, setExit] = useState(false);

  useEffect(() => {
    const t0 = performance.now();
    const dur = 1700;
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setExit(true);
          onDone();
        }, 250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      data-testid="preloader"
      className="fixed inset-0 z-[90] flex items-end justify-end bg-ink"
      animate={exit ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <span
        data-testid="preloader-counter"
        className="p-[4vw] font-tech text-[clamp(3.5rem,8vw,7rem)] font-extralight tracking-[-0.03em] text-white/70"
      >
        {n}%
      </span>
    </motion.div>
  );
}
