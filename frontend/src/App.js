import { useEffect, useRef, useState, Component } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Preloader from "./components/portfolio/Preloader";
import Grain from "./components/portfolio/Grain";
import Header from "./components/portfolio/Header";
import MenuOverlay from "./components/portfolio/MenuOverlay";
import Hero from "./components/portfolio/Hero";
import About from "./components/portfolio/About";
import Work from "./components/portfolio/Work";
import Contact from "./components/portfolio/Contact";

gsap.registerPlugin(ScrollTrigger);

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { err: false };
  }
  static getDerivedStateFromError() {
    return { err: true };
  }
  render() {
    if (this.state.err) {
      return (
        <div className="flex h-screen items-center justify-center bg-ink font-tech text-xs uppercase tracking-[0.2em] text-white/60">
          Something went wrong.
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    let rafId;
    const raf = (t) => {
      lenis.raf(t);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("load", onLoad);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = loaded ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [loaded]);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (!loaded || menuOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [loaded, menuOpen]);

  useEffect(() => {
    if (loaded) {
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  }, [loaded]);

  const navigate = (target) => {
  setMenuOpen(false);

  const lenis = lenisRef.current;
  const ease = (t) => 1 - Math.pow(1 - t, 3);

  if (lenis) {
    // Restart smooth scrolling before navigating
    lenis.start();

    requestAnimationFrame(() => {
      lenis.scrollTo(target === "#home" ? 0 : target, {
        duration: 1.6,
        easing: ease,
      });
    });
  } else {
    if (target === "#home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.querySelector(target)?.scrollIntoView({
        behavior: "smooth",
      });
    }
  }
};

  return (
    <ErrorBoundary>
      <div className="bg-ink text-bone antialiased">
        <Preloader onDone={() => setLoaded(true)} />
        <Grain />
        <Header onMenu={() => setMenuOpen(true)} onNavigate={navigate} />
        <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} onNavigate={navigate} />
        <main>
          <Hero loaded={loaded} />
          <About />
          <Work />
          <Contact onNavigate={navigate} />
        </main>
      </div>
    </ErrorBoundary>
  );
}
