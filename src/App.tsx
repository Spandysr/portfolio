import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { portfolio } from "./data/portfolio";
import "./App.css";

const HERO_IMAGE_WIDTH = 1344;
const HERO_IMAGE_HEIGHT = 756;
const HERO_CENTER_X = 672;
const HERO_CENTER_Y = 378;
const THEME_STORAGE_KEY = "spandana-portfolio-theme";

type Theme = "light" | "dark";

const navItems = [
  { id: "about", label: "About" },
  { id: "projects", label: "Work" },
  { id: "contact", label: "Contact" },
] as const;

const SocialIcon = ({ kind }: { kind: "github" | "linkedin" | "email" }) => {
  if (kind === "github") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.16-3-.12-.29-.5-1.42.11-2.96 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.04-1.15 3.04-1.15.61 1.54.23 2.67.11 2.96.72.78 1.16 1.78 1.16 3 0 4.29-2.61 5.23-5.1 5.51.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"
        />
      </svg>
    );
  }

  if (kind === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M5.2 3.2a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2ZM3.4 9h3.7v11.6H3.4V9Zm5.9 0h3.5v1.6h.1c.5-.9 1.7-1.9 3.5-1.9 3.7 0 4.4 2.4 4.4 5.5v6.4h-3.7v-5.7c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1v5.8H9.3V9Z"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
        d="M3.5 5.5h17v13h-17zM4 6l8 6.3L20 6"
      />
    </svg>
  );
};

const SocialLink = ({
  label,
  href,
  kind,
}: {
  label: string;
  href: string;
  kind: "github" | "linkedin" | "email";
}) => (
  <a
    className="hero-social-link"
    href={href}
    aria-label={label}
    target={kind === "email" ? undefined : "_blank"}
    rel={kind === "email" ? undefined : "noopener noreferrer"}
  >
    <SocialIcon kind={kind} />
    <span>{label}</span>
  </a>
);

const createRevealPath = (x: number, y: number, radiusX: number, radiusY: number, time: number) => {
  const count = 12;
  const points = Array.from({ length: count }, (_, index) => {
    const angle = (index / count) * Math.PI * 2;
    const wobble =
      1 +
      0.14 * Math.sin(angle * 3 + time * 0.8) +
      0.085 * Math.cos(angle * 5 - time * 0.6) +
      0.045 * Math.sin(angle * 2 - time * 1.1);
    return {
      x: x + Math.cos(angle) * radiusX * wobble,
      y: y + Math.sin(angle) * radiusY * (wobble + 0.04 * Math.sin(angle * 4 + time)),
    };
  });

  const format = (value: number) => value.toFixed(2);
  let path = `M ${format(points[0].x)} ${format(points[0].y)}`;
  for (let index = 0; index < count; index += 1) {
    const previous = points[(index - 1 + count) % count];
    const current = points[index];
    const next = points[(index + 1) % count];
    const afterNext = points[(index + 2) % count];
    path += ` C ${format(current.x + (next.x - previous.x) / 6)} ${format(current.y + (next.y - previous.y) / 6)}`;
    path += ` ${format(next.x - (afterNext.x - current.x) / 6)} ${format(next.y - (afterNext.y - current.y) / 6)}`;
    path += ` ${format(next.x)} ${format(next.y)}`;
  }
  return `${path} Z`;
};

const OrbitLayer = ({
  side,
  motionEnabled,
}: {
  side: "back" | "front";
  motionEnabled: boolean;
}) => {
  const clipId = `hero-orbit-${side}-clip`;
  const clipY = side === "back" ? 0 : HERO_CENTER_Y;
  const clipHeight = side === "back" ? HERO_CENTER_Y : HERO_IMAGE_HEIGHT - HERO_CENTER_Y;

  return (
    <svg
      className={`hero-orbit-layer hero-orbit-${side}`}
      viewBox={`0 0 ${HERO_IMAGE_WIDTH} ${HERO_IMAGE_HEIGHT}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y={clipY} width={HERO_IMAGE_WIDTH} height={clipHeight} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <g className="hero-orbit-ring orbit-ring-one" transform={`rotate(-25 ${HERO_CENTER_X} ${HERO_CENTER_Y})`}>
          <ellipse cx={HERO_CENTER_X} cy={HERO_CENTER_Y} rx="345" ry="180" />
          <circle className="orbit-dot orbit-dot-one" cx={HERO_CENTER_X - 345} cy={HERO_CENTER_Y} r="4">
            {motionEnabled && (
              <animateMotion
                dur="17s"
                repeatCount="indefinite"
                path="M 0 0 a 345 180 0 1 1 690 0 a 345 180 0 1 1 -690 0"
              />
            )}
          </circle>
        </g>
        <g className="hero-orbit-ring orbit-ring-two" transform={`rotate(25 ${HERO_CENTER_X} ${HERO_CENTER_Y})`}>
          <ellipse cx={HERO_CENTER_X} cy={HERO_CENTER_Y} rx="345" ry="180" />
          <circle className="orbit-dot orbit-dot-two" cx={HERO_CENTER_X + 345} cy={HERO_CENTER_Y} r="4">
            {motionEnabled && (
              <animateMotion
                dur="23s"
                repeatCount="indefinite"
                path="M 0 0 a 345 180 0 1 0 -690 0 a 345 180 0 1 0 690 0"
              />
            )}
          </circle>
        </g>
      </g>
    </svg>
  );
};

const HeroReveal = ({
  keyboardReveal,
  motionEnabled,
}: {
  keyboardReveal: boolean;
  motionEnabled: boolean;
}) => {
  const portraitRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<SVGSVGElement>(null);
  const maskPathRef = useRef<SVGPathElement>(null);
  const featherRef = useRef<SVGFEGaussianBlurElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const frameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const targetRef = useRef({ x: HERO_CENTER_X, y: 245 });
  const currentRef = useRef({ x: HERO_CENTER_X, y: 245 });
  const pointerActiveRef = useRef(false);
  const pointerTypeRef = useRef<"mouse" | "pen" | "touch">("mouse");
  const keyboardRevealRef = useRef(keyboardReveal);
  const opacityRef = useRef(0);
  const [cursorVisible, setCursorVisible] = useState(false);

  const drawFrame = useCallback((now: number) => {
    frameRef.current = null;
    const portrait = portraitRef.current;
    const overlay = overlayRef.current;
    const maskPath = maskPathRef.current;
    const feather = featherRef.current;
    if (!portrait || !overlay || !maskPath || !feather) return;

    const bounds = portrait.getBoundingClientRect();
    const scale = bounds.width / HERO_IMAGE_WIDTH;
    if (!scale) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const elapsed = Math.min((now - (lastTimeRef.current ?? now - 16)) / 1000, 0.05);
    lastTimeRef.current = now;
    const follow = reducedMotion ? 1 : 1 - Math.exp(-elapsed * 14);
    currentRef.current.x += (targetRef.current.x - currentRef.current.x) * follow;
    currentRef.current.y += (targetRef.current.y - currentRef.current.y) * follow;

    const wantsReveal = pointerActiveRef.current || keyboardRevealRef.current;
    const targetOpacity = wantsReveal ? 1 : 0;
    const fade = reducedMotion ? 1 : 1 - Math.exp(-elapsed * 9);
    opacityRef.current += (targetOpacity - opacityRef.current) * fade;

    const diameter = Math.min(400, Math.max(250, bounds.width * 0.3));
    const radiusX = (diameter * 0.5) / scale;
    const radiusY = (diameter * 0.39) / scale;
    maskPath.setAttribute(
      "d",
      createRevealPath(
        currentRef.current.x,
        currentRef.current.y,
        radiusX,
        radiusY,
        reducedMotion ? 0 : now / 1000
      )
    );
    feather.setAttribute("stdDeviation", String(12 / scale));
    overlay.style.opacity = String(opacityRef.current);
    if (cursorRef.current) {
      cursorRef.current.style.transform =
        `translate3d(${currentRef.current.x * scale}px, ${currentRef.current.y * scale}px, 0) translate(-50%, -50%)`;
    }

    if (!reducedMotion && (wantsReveal || opacityRef.current > 0.005)) {
      frameRef.current = window.requestAnimationFrame(drawFrame);
    }
  }, []);

  useEffect(() => {
    keyboardRevealRef.current = keyboardReveal;
    if (keyboardReveal) {
      targetRef.current = { x: HERO_CENTER_X, y: 245 };
      setCursorVisible(false);
    }
    if (frameRef.current === null) frameRef.current = window.requestAnimationFrame(drawFrame);
  }, [keyboardReveal, drawFrame]);

  useEffect(() => () => {
    if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    frameRef.current = null;
    lastTimeRef.current = null;
  }, []);

  const updateTarget = (clientX: number, clientY: number) => {
    const bounds = portraitRef.current?.getBoundingClientRect();
    if (!bounds || !bounds.width || !bounds.height) return;
    targetRef.current = {
      x: Math.max(0, Math.min(HERO_IMAGE_WIDTH, ((clientX - bounds.left) / bounds.width) * HERO_IMAGE_WIDTH)),
      y: Math.max(0, Math.min(HERO_IMAGE_HEIGHT, ((clientY - bounds.top) / bounds.height) * HERO_IMAGE_HEIGHT)),
    };
    pointerActiveRef.current = true;
    if (!cursorVisible) setCursorVisible(true);
    if (frameRef.current === null) frameRef.current = window.requestAnimationFrame(drawFrame);
  };

  const stopPointerReveal = () => {
    pointerActiveRef.current = false;
    if (keyboardRevealRef.current) targetRef.current = { x: HERO_CENTER_X, y: 245 };
    setCursorVisible(false);
    if (frameRef.current === null) frameRef.current = window.requestAnimationFrame(drawFrame);
  };

  return (
    <div className="hero-visual">
      <div className="hero-image-frame">
        <OrbitLayer side="back" motionEnabled={motionEnabled} />
        <div
          className="hero-portrait"
          ref={portraitRef}
          onPointerDown={(event) => {
            pointerTypeRef.current = event.pointerType === "touch" ? "touch" : event.pointerType === "pen" ? "pen" : "mouse";
            if (pointerTypeRef.current === "touch") updateTarget(event.clientX, event.clientY);
          }}
          onPointerMove={(event) => {
            pointerTypeRef.current = event.pointerType === "touch" ? "touch" : event.pointerType === "pen" ? "pen" : "mouse";
            updateTarget(event.clientX, event.clientY);
          }}
          onPointerLeave={() => {
            if (pointerTypeRef.current !== "touch") stopPointerReveal();
          }}
          onPointerUp={() => {
            if (pointerTypeRef.current === "touch") stopPointerReveal();
          }}
          onPointerCancel={stopPointerReveal}
        >
          <img className="hero-image-base" src="/hero-clean.webp" alt="Portrait of Spandana S R" draggable="false" />
          <svg
            className="hero-image-overlay"
            ref={overlayRef}
            viewBox={`0 0 ${HERO_IMAGE_WIDTH} ${HERO_IMAGE_HEIGHT}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <filter id="hero-mask-feather" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur ref={featherRef} stdDeviation="12" />
              </filter>
              <mask id="hero-ai-mask" maskUnits="userSpaceOnUse" x="0" y="0" width={HERO_IMAGE_WIDTH} height={HERO_IMAGE_HEIGHT}>
                <rect width={HERO_IMAGE_WIDTH} height={HERO_IMAGE_HEIGHT} fill="black" />
                <path ref={maskPathRef} fill="white" filter="url(#hero-mask-feather)" />
              </mask>
            </defs>
            <image
              href="/hero-ai.webp"
              width={HERO_IMAGE_WIDTH}
              height={HERO_IMAGE_HEIGHT}
              preserveAspectRatio="none"
              mask="url(#hero-ai-mask)"
            />
          </svg>
          <span className={`hero-reveal-cursor${cursorVisible ? " is-visible" : ""}`} ref={cursorRef} aria-hidden="true">
            Reveal
          </span>
        </div>
        <OrbitLayer side="front" motionEnabled={motionEnabled} />
      </div>
    </div>
  );
};

const MagneticLink = ({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: ReactNode;
}) => (
  <a
    className={className}
    href={href}
    onPointerMove={(event) => {
      if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const bounds = event.currentTarget.getBoundingClientRect();
      const x = ((event.clientX - bounds.left - bounds.width / 2) / bounds.width) * 7;
      const y = ((event.clientY - bounds.top - bounds.height / 2) / bounds.height) * 5;
      event.currentTarget.style.setProperty("--magnet-x", `${x}px`);
      event.currentTarget.style.setProperty("--magnet-y", `${y}px`);
    }}
    onPointerLeave={(event) => {
      event.currentTarget.style.setProperty("--magnet-x", "0px");
      event.currentTarget.style.setProperty("--magnet-y", "0px");
    }}
  >
    {children}
  </a>
);

const useViewportReveal = () => {
  const effectRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const element = effectRef.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) {
      setIsActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { effectRef, isActive };
};

const CybersecurityShield = () => {
  const { effectRef, isActive } = useViewportReveal();

  return (
    <div
      className={`cyber-shield-effect${isActive ? " is-active" : ""}`}
      ref={effectRef}
      aria-hidden="true"
    >
      <svg viewBox="0 0 300 190" role="presentation">
        <defs>
          <linearGradient id="shield-fill" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#FF3F6C" stopOpacity=".18" />
            <stop offset="1" stopColor="#FF3F6C" stopOpacity=".04" />
          </linearGradient>
        </defs>
        <path
          className="cyber-shield-fill"
          d="M150 24 220 49v47c0 44-27 70-70 89-43-19-70-45-70-89V49l70-25Z"
          fill="url(#shield-fill)"
        />
        <path
          className="cyber-shield-outline"
          d="M150 24 220 49v47c0 44-27 70-70 89-43-19-70-45-70-89V49l70-25Z"
          fill="none"
          stroke="#FF3F6C"
          strokeWidth="2"
        />
        <circle className="cyber-particle cyber-particle-left particle-one" cx="15" cy="60" r="3" />
        <circle className="cyber-particle cyber-particle-left particle-two" cx="20" cy="95" r="2.5" />
        <circle className="cyber-particle cyber-particle-left particle-three" cx="13" cy="131" r="2" />
        <circle className="cyber-particle cyber-particle-right particle-one" cx="285" cy="66" r="2.5" />
        <circle className="cyber-particle cyber-particle-right particle-two" cx="280" cy="103" r="3" />
        <circle className="cyber-particle cyber-particle-right particle-three" cx="287" cy="135" r="2" />
      </svg>
    </div>
  );
};

const RagKnowledgeNetwork = () => {
  const { effectRef, isActive } = useViewportReveal();

  return (
    <div
      className={`rag-network-effect${isActive ? " is-active" : ""}`}
      ref={effectRef}
      aria-hidden="true"
    >
      <svg viewBox="0 0 300 190" role="presentation">
        <defs>
          <radialGradient id="rag-node-glow">
            <stop offset="0" stopColor="#FF3F6C" />
            <stop offset=".35" stopColor="#FF3F6C" stopOpacity=".75" />
            <stop offset="1" stopColor="#FF3F6C" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path className="rag-connection rag-connection-one" d="M75 48C102 48 120 68 140 86" />
        <path className="rag-connection rag-connection-two" d="M225 48c-27 0-45 20-65 38" />
        <path className="rag-connection rag-connection-three" d="M75 143c27 0 45-20 65-38" />
        <path className="rag-connection rag-connection-four" d="M225 143c-27 0-45-20-65-38" />
        <g className="rag-document rag-document-one">
          <path d="m43 43 16-9 16 9v23l-16 9-16-9V43Z" />
          <path d="m43 43 16 9 16-9M59 52v23" />
          <path d="m50 59 9 5 9-5" />
        </g>
        <g className="rag-document rag-document-two">
          <path d="m225 43 16-9 16 9v23l-16 9-16-9V43Z" />
          <path d="m225 43 16 9 16-9M241 52v23" />
          <path d="m232 59 9 5 9-5" />
        </g>
        <g className="rag-document rag-document-three">
          <path d="m43 126 16-9 16 9v23l-16 9-16-9v-23Z" />
          <path d="m43 126 16 9 16-9m-16 9v23" />
          <path d="m50 142 9 5 9-5" />
        </g>
        <g className="rag-document rag-document-four">
          <path d="m225 126 16-9 16 9v23l-16 9-16-9v-23Z" />
          <path d="m225 126 16 9 16-9m-16 9v23" />
          <path d="m232 142 9 5 9-5" />
        </g>
        <circle className="rag-node-halo" cx="150" cy="95" r="31" fill="url(#rag-node-glow)" />
        <circle className="rag-node-core" cx="150" cy="95" r="8" />
      </svg>
    </div>
  );
};

const ContactMessageEffect = () => {
  const { effectRef, isActive } = useViewportReveal();

  return (
    <div
      className={`contact-plane-effect${isActive ? " is-active" : ""}`}
      ref={effectRef}
      aria-hidden="true"
    >
      <svg viewBox="0 0 260 140" role="presentation">
        <path
          className="contact-flight-path"
          d="M24 108C83 52 114 127 168 73S188 38 207 32"
        />
        <circle className="contact-catch-ring" cx="226" cy="40" r="20" />
        <circle className="contact-catch-core" cx="226" cy="40" r="4" />
        <g className="contact-paper-plane">
          <path d="M0 0 34 8 7 24 12 13 0 0Z" />
          <path d="m12 13 22-5-17 16" />
        </g>
      </svg>
    </div>
  );
};

const readStoredTheme = (): Theme | null => {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : null;
  } catch (error) {
    console.warn("Unable to read the saved theme preference.", error);
    return null;
  }
};

const applyDocumentTheme = (theme: Theme) => {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute(
    "content",
    theme === "dark" ? "#0E0D10" : "#F9F8F5"
  );
};

const App = () => {
  const [activeSection, setActiveSection] = useState("");
  const [keyboardReveal, setKeyboardReveal] = useState(false);
  const [theme, setTheme] = useState<Theme>(() => document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    applyDocumentTheme(theme);
  }, [theme]);

  useEffect(() => {
    const colorScheme = window.matchMedia("(prefers-color-scheme: dark)");
    const syncSystemTheme = (event: MediaQueryListEvent) => {
      if (readStoredTheme() === null) setTheme(event.matches ? "dark" : "light");
    };
    colorScheme.addEventListener("change", syncSystemTheme);
    return () => colorScheme.removeEventListener("change", syncSystemTheme);
  }, []);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotionPreference = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    motionPreference.addEventListener("change", syncMotionPreference);
    return () => motionPreference.removeEventListener("change", syncMotionPreference);
  }, []);

  useEffect(() => {
    const sections = ["about", "experience", "projects", "skills", "contact"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const active = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (active) {
          setActiveSection(["experience", "skills"].includes(active.target.id) ? "projects" : active.target.id);
        }
      },
      { rootMargin: "-34% 0px -56% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const github = portfolio.contact.github;
  const linkedin = portfolio.contact.linkedin;
  const email = `mailto:${portfolio.contact.email}`;
  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch (error) {
      console.warn("Unable to save the theme preference.", error);
    }
  };
  const handleHeroPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const relativeX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const relativeY = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--orbit-parallax-x", `${relativeX * 9}px`);
    event.currentTarget.style.setProperty("--orbit-parallax-y", `${relativeY * 7}px`);
    event.currentTarget.style.setProperty("--photo-parallax-x", `${relativeX * 3}px`);
    event.currentTarget.style.setProperty("--photo-parallax-y", `${relativeY * 2}px`);
  };
  const resetHeroParallax = (event: ReactPointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--orbit-parallax-x", "0px");
    event.currentTarget.style.setProperty("--orbit-parallax-y", "0px");
    event.currentTarget.style.setProperty("--photo-parallax-x", "0px");
    event.currentTarget.style.setProperty("--photo-parallax-y", "0px");
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Spandana S R, home">
          SSR<span>.</span>
        </a>
        <a className="header-email" href={email}>
          {portfolio.contact.email}
        </a>
        <nav aria-label="Main navigation">
          {navItems.map(({ id, label }) => (
            <a
              href={`#${id}`}
              key={id}
              aria-current={activeSection === id ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="header-controls">
          <button
            className={`reveal-mode-toggle${keyboardReveal ? " is-active" : ""}`}
            type="button"
            aria-label="Reveal AI mode"
            aria-pressed={keyboardReveal}
            onClick={() => setKeyboardReveal((enabled) => !enabled)}
          >
            <span className="reveal-toggle-indicator" aria-hidden="true" />
            <span>Reveal AI</span>
          </button>
          <button
            className="theme-toggle"
            type="button"
            aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
            aria-pressed={theme === "dark"}
            onClick={toggleTheme}
          >
            {theme === "light" ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.2 15.2A8.6 8.6 0 0 1 8.8 3.8 8.8 8.8 0 1 0 20.2 15.2Z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </svg>
            )}
          </button>
        </div>
      </header>

      <main id="main">
        <section
          className={`hero${reducedMotion ? " motion-reduced" : ""}`}
          id="top"
          aria-labelledby="hero-title"
          onPointerMove={handleHeroPointerMove}
          onPointerLeave={resetHeroParallax}
        >
          <div className="hero-background-words" aria-hidden="true">
            <span className="hero-word-build">BUILD</span>
            <span className="hero-word-secure">SECURE</span>
            <span className="hero-word-create">CREATE</span>
          </div>

          <div className="hero-content">
            <div className="hero-left">
              <div className="hero-intro">
                <p className="hero-greeting">Hello! I&apos;m</p>
                <h1 id="hero-title">
                  SPANDANA
                  <br />
                  <span>SR</span>
                </h1>
              </div>
              <MagneticLink className="button hero-work" href="#projects">
                View my work <span aria-hidden="true">↘</span>
              </MagneticLink>
            </div>
            <HeroReveal keyboardReveal={keyboardReveal} motionEnabled={!reducedMotion} />
            <div className="hero-role">
              <p>An</p>
              <h2>AI ENGINEER</h2>
              <span>AI/ML &amp; GenAI Developer | Cybersecurity</span>
            </div>
            <MagneticLink className="button hero-work hero-work-mobile" href="#projects">
              View my work <span aria-hidden="true">↘</span>
            </MagneticLink>
            <div className="hero-bottom-links">
              <nav className="hero-social-links" aria-label="Social links">
                <SocialLink label="GitHub" href={github} kind="github" />
                <SocialLink label="LinkedIn" href={linkedin} kind="linkedin" />
                <SocialLink label="Email" href={email} kind="email" />
              </nav>
              <a className="hero-resume" href={portfolio.resume} download>
                Resume <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="section page-width about-section" id="about" aria-labelledby="about-title">
          <div className="about-copy">
            <p className="eyebrow">About</p>
            <h2 id="about-title">Building useful AI with a security-first mindset.</h2>
            <p className="about-intro">{portfolio.intro}</p>
            <p className="about-location">{portfolio.contact.location}</p>
          </div>
          <div className="about-education">
            <p className="eyebrow">Education</p>
            {portfolio.education.map((item) => (
              <article className="education-item" key={item.program}>
                <p className="timeline-date">{item.expected}</p>
                <h3>{item.program}</h3>
                <p className="timeline-org">{item.institution}</p>
                {item.detail && <p className="education-detail">{item.detail}</p>}
              </article>
            ))}
          </div>
        </section>

        <section className="section section-muted" id="experience" aria-labelledby="experience-title">
          <div className="page-width">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Experience</p>
                <h2 id="experience-title">Learning by <span>building.</span></h2>
              </div>
            </div>
            {portfolio.experience.map((item) => (
              <article className="timeline-item experience-item" key={item.role}>
                <p className="timeline-date">{item.period}</p>
                <h3>{item.role}</h3>
                <p className="timeline-org">{item.organization}</p>
                <ul>
                  {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section page-width" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2 id="projects-title">Projects that <span>solve problems.</span></h2>
            </div>
            <p className="section-aside">AI systems, developer tools, and thoughtful applications.</p>
          </div>

          <div className="featured-projects">
            {portfolio.projects.featured.map((project, index) => (
              <article className="project-card featured-card" key={project.name}>
                <div className="project-card-top">
                  <span className="project-number">0{index + 1}</span>
                  <span className="project-kind">{project.category}</span>
                </div>
                {index === 0 && <CybersecurityShield />}
                {index === 1 && <RagKnowledgeNetwork />}
                <h3>{project.name}</h3>
                <p className="project-summary">{project.summary}</p>
                <ul className="project-highlights">
                  {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
                <div className="tag-list" aria-label="Technologies">
                  {project.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}
                </div>
                {"repository" in project && project.repository && (
                  <a className="text-link" href={project.repository} target="_blank" rel="noopener noreferrer">
                    View code <span aria-hidden="true">↗</span>
                  </a>
                )}
              </article>
            ))}
          </div>

          <div className="more-projects-heading">
            <h3>More projects</h3>
            <p>Additional work across finance, learning, and traceability.</p>
          </div>
          <div className="more-projects-grid">
            {portfolio.projects.more.map((project, index) => (
              <article className="project-card compact-card" key={project.name}>
                <div className="project-card-top">
                  <span className="project-number">0{index + 5}</span>
                  <span className="project-kind">{project.category}</span>
                </div>
                <h4>{project.name}</h4>
                <p className="project-summary">{project.summary}</p>
                <div className="tag-list" aria-label="Technologies">
                  {project.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}
                </div>
                {"repository" in project && project.repository && (
                  <a className="text-link" href={project.repository} target="_blank" rel="noopener noreferrer">
                    View code <span aria-hidden="true">↗</span>
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="section section-muted" id="skills" aria-labelledby="skills-title">
          <div className="page-width">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Skills</p>
                <h2 id="skills-title">Curious by nature. <span>Practical by design.</span></h2>
              </div>
              <p className="section-aside">A focused toolkit for building useful AI and software.</p>
            </div>
            <div className="skills-grid">
              {portfolio.skills.map((group) => (
                <article className="skill-group" key={group.name}>
                  <h3>{group.name}</h3>
                  <div className="tag-list">
                    {group.items.map((skill) => <span className="tag" key={skill}>{skill}</span>)}
                  </div>
                </article>
              ))}
            </div>
            <div className="certifications">
              <h3>Certifications</h3>
              {portfolio.certifications.map((group) => (
                <p key={group.name}><strong>{group.name}:</strong> {group.items.join(", ")}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="page-width contact-inner">
            <div>
              <p className="eyebrow">Have a role or project in mind?</p>
              <h2 id="contact-title">Let’s build something <span>meaningful.</span></h2>
              <p className="contact-location">{portfolio.contact.location}</p>
            </div>
            <ContactMessageEffect />
            <div className="contact-actions">
              <a className="button button-primary" href={email}>Email me <span aria-hidden="true">↗</span></a>
              <a className="button button-secondary" href={portfolio.resume} download>Download resume <span aria-hidden="true">↓</span></a>
              <div className="social-links">
                <a href={github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                <a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
                <a href={email}>Email ↗</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer page-width">
        <a className="wordmark" href="#top">SSR<span>.</span></a>
        <p>© {new Date().getFullYear()} Spandana S R</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
};

export default App;
