import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export const EASE = [0.16, 1, 0.3, 1];

export function MaskedLines({
  lines,
  className,
  delay = 0,
  play = true,
  inview = false,
  as: Tag = "h1",
  testid,
}) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.4 });
  const shouldPlay = inview ? seen : play;
  return (
    <Tag ref={ref} className={className} data-testid={testid}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className="block will-change-transform"
            initial={{ y: "110%" }}
            animate={shouldPlay ? { y: "0%" } : { y: "110%" }}
            transition={{ duration: 1.1, ease: EASE, delay: delay + i * 0.12 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function BlurWords({
  text,
  italicFrom = 0,
  className,
  delay = 0,
  stagger = 0.09,
}) {
  const words = text.split(" ");
  return (
    <p className={className}>
      {words.map((word, i) => {
        const italic = italicFrom > 0 && i >= words.length - italicFrom;
        return (
          <motion.span
            key={i}
            className={`inline-block will-change-transform ${italic ? "italic text-white" : ""}`}
            initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: delay + i * stagger }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        );
      })}
    </p>
  );
}

export function SectionLabel({ num, text, className = "" }) {
  return (
    <motion.div
      className={`flex items-center gap-3 ${className}`}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <span className="font-tech text-[9px] tracking-[0.18em] text-white/35">
        {num}
      </span>
      <span className="h-px w-7 bg-red-500/[0.65]" />
      <span className="font-tech text-[9px] uppercase tracking-[0.24em] text-white/50">
        {text}
      </span>
    </motion.div>
  );
}
