import { motion } from "framer-motion";

export default function Header({ onMenu, onNavigate }) {
  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-[60] flex items-center justify-between px-[6vw] py-6 max-md:px-5"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
    >
      <a
        href="#home"
        data-testid="header-logo-link"
        aria-label="Home"
        onClick={(e) => {
          e.preventDefault();
          onNavigate("#home");
        }}
        className="block transition-opacity duration-300 hover:opacity-75"
      >
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="9" fill="#F1F0EC" />
          <path d="M9.5 23.5L22.5 8.5" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </a>
      <button
        data-testid="menu-open-button"
        onClick={onMenu}
        className="group flex items-center gap-3 font-tech text-[11px] uppercase tracking-[0.22em] text-white/85 transition-colors duration-300 hover:text-white"
      >
        <span>Menu</span>
        <span className="flex flex-col gap-[5px]">
          <span className="h-px w-6 origin-right bg-current transition-transform duration-300 group-hover:scale-x-75" />
          <span className="h-px w-6 bg-current" />
        </span>
      </button>
    </motion.header>
  );
}
