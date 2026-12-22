import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import styled from "styled-components";
import { myData } from "./assets/data";
import { CHAPTERS, getChapterById, getChapterIndex } from "./utils/chapters";
import { SCROLL_SPRING } from "./utils/motion";
import Navigation from "./components/nav";
import HeroDesk from "./components/hero";
import About from "./components/about";
import Experience from "./components/experience";
import TechMarquee from "./components/TechMarquee";
import Projects from "./components/projects";
import FaqSection from "./components/FaqSection";
import Footer from "./components/footer";
import ScrollStoryRail from "./components/ScrollStoryRail";
import PlanetBackdrop from "./components/PlanetBackdrop";
import ChapterFolio from "./components/ChapterFolio";
import ChapterTransitionCurtain from "./components/ChapterTransitionCurtain";
import InitialLoader from "./components/InitialLoader";

const AppShell = styled.div`
  position: relative;
  min-height: 100vh;
  overflow-x: clip;
  background: radial-gradient(
      ellipse at 50% 0%,
      var(--shell-glow),
      transparent 62%
    ),
    var(--night);
  transition: background-color 0.25s ease;
`;

const PaperGrain = styled.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 31;
  opacity: var(--grain-opacity);
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.75'/%3E%3C/svg%3E");
`;

const GridLayer = styled.div`
  position: fixed;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 0;
`;

const GridBg = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: calc(100vh + 1600px);
  background-image: url("/img/ooorganize.svg");
  background-repeat: repeat;
  opacity: var(--grid-opacity);
  filter: var(--grid-filter);
  will-change: transform;
`;

const RadialBackground = styled.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 30;
  background: radial-gradient(
    580px circle at var(--x, 72%) var(--y, 18%),
    var(--spotlight-teal),
    var(--spotlight-gold) 38%,
    transparent 72%
  );
  transition: opacity 0.3s ease;

  @media (max-width: 768px) {
    background: radial-gradient(
      480px circle at 15% 18%,
      var(--spotlight-teal),
      transparent 75%
    );
  }
`;

const Workspace = styled.main`
  position: relative;
  z-index: 2;
  width: min(1240px, 88vw);
  margin: 0 auto;
  padding: 0 clamp(0px, 2vw, 24px);
  display: flex;
  flex-direction: column;

  @media (min-width: 1120px) {
    width: min(1220px, calc(100vw - 188px));
  }

  @media (max-width: 1119px) {
    padding-bottom: calc(76px + env(safe-area-inset-bottom, 0px));
  }

  @media (max-width: 700px) {
    width: 92vw;
    padding: 0 0 calc(76px + env(safe-area-inset-bottom, 0px));
  }
`;

const LeftScrollRail = styled.aside`
  position: fixed;
  left: 0;
  top: 62px;
  bottom: 0;
  width: 68px;
  z-index: 24;
  border-right: 1px solid var(--stroke-strong);
  background: var(--nav-bg);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  padding: 24px 0 28px;
  pointer-events: none;

  &::after {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    right: 3px;
    width: 1px;
    background: var(--stroke);
  }

  @media (max-width: 1119px) {
    display: none;
  }
`;

const LeftRailMark = styled.a`
  pointer-events: auto;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  color: var(--cinnabar);
  font: 700 10px var(--mono);
  letter-spacing: 0.14em;
  transition: transform 0.18s ease, color 0.18s ease;

  span.cross {
    width: 24px;
    height: 24px;
    border: 1px solid var(--stroke-strong);
    display: grid;
    place-items: center;
    font-size: 13px;
    color: var(--text-strong);
    background: var(--panel);
  }

  &:hover {
    transform: scale(1.06);
  }
`;

const LeftRailProgressTrack = styled.div`
  position: relative;
  width: 2px;
  height: 96px;
  background: var(--stroke);
  overflow: hidden;
`;

const LeftRailProgressFill = styled(motion.div)`
  width: 100%;
  height: 100%;
  transform-origin: top center;
  background: var(--cinnabar);
`;

const LeftRailVertical = styled.span`
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  font: 10px var(--mono);
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--dim);
  white-space: nowrap;
`;

const THEME_STORAGE_KEY = "webprofile-theme";
const LANG_STORAGE_KEY = "webprofile-lang";

const getInitialTheme = () => {
  if (typeof document !== "undefined") {
    const preset = document.documentElement.dataset.theme;
    if (preset === "light" || preset === "dark") {
      return preset;
    }
  }
  if (typeof window !== "undefined") {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "light" || saved === "dark") {
        return saved;
      }
    } catch {
      // Ignore storage access errors.
    }
    if (window.matchMedia?.("(prefers-color-scheme: light)").matches) {
      return "light";
    }
  }
  return "dark";
};

const getInitialLang = () => {
  if (typeof window !== "undefined") {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === "en" || saved === "id") return saved;
    } catch {
      // Ignore storage access errors.
    }
  }
  return "en";
};

const syncDocumentTheme = (nextTheme) => {
  document.documentElement.dataset.theme = nextTheme;
  const darkIcon = document.getElementById("dark-icon");
  const lightIcon = document.getElementById("light-icon");
  if (darkIcon && lightIcon) {
    if (nextTheme === "dark") {
      darkIcon.setAttribute("href", "img/logo-dark.png");
      lightIcon.setAttribute("href", "");
    } else {
      lightIcon.setAttribute("href", "img/logo-light.png");
      darkIcon.setAttribute("href", "");
    }
  }
};

function App() {
  const radialRef = useRef(null);
  const transitionTimersRef = useRef([]);
  const themeFallbackTimerRef = useRef(0);
  const activeThemeTransitionRef = useRef(null);
  const [activeSection, setActiveSection] = useState("top");
  const [theme, setTheme] = useState(getInitialTheme);
  const [lang, setLang] = useState(getInitialLang);
  const [chapterTransition, setChapterTransition] = useState(null);
  const prefersReducedMotion = useReducedMotion();
  const [heroReady, setHeroReady] = useState(() =>
    Boolean(prefersReducedMotion)
  );
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, SCROLL_SPRING);
  const gridY = useTransform(scrollYProgress, [0, 1], [0, -1600]);
  const crossRotate = useTransform(smoothProgress, [0, 1], [0, 360]);

  const clearTransitionTimers = useCallback(() => {
    transitionTimersRef.current.forEach((timerId) => window.clearTimeout(timerId));
    transitionTimersRef.current = [];
  }, []);

  useEffect(
    () => () => {
      clearTransitionTimers();
      if (themeFallbackTimerRef.current) {
        window.clearTimeout(themeFallbackTimerRef.current);
      }
      document.documentElement.classList.remove("theme-transitioning");
      document.documentElement.classList.remove("theme-vt-snapshot");
    },
    [clearTransitionTimers]
  );

  const navigateToChapter = useCallback(
    (targetId) => {
      const targetChapter = getChapterById(targetId);
      const resolveTargetTop = () => {
        if (targetChapter.id === "top") return 0;
        const el = document.getElementById(targetChapter.id);
        if (!el) return null;
        const anchorEl = el.querySelector("header") || el;
        return Math.max(
          0,
          Math.round(anchorEl.getBoundingClientRect().top + window.scrollY - 76)
        );
      };

      const targetTop = resolveTargetTop();
      if (targetTop === null) return;

      const scrollImmediate = (top) => {
        const root = document.documentElement;
        const prevBehavior = root.style.scrollBehavior;
        root.style.scrollBehavior = "auto";
        window.scrollTo(0, top);
        root.style.scrollBehavior = prevBehavior;
      };

      const syncHash = () => {
        const nextHash = `#${targetChapter.id}`;
        if (window.location.hash !== nextHash) {
          window.history.replaceState(null, "", nextHash);
        }
      };

      const reducedMotionActive =
        prefersReducedMotion ||
        Boolean(
          window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
        );

      if (reducedMotionActive || Math.abs(window.scrollY - targetTop) < 32) {
        clearTransitionTimers();
        setChapterTransition(null);
        scrollImmediate(targetTop);
        setActiveSection(targetChapter.id);
        syncHash();
        return;
      }

      clearTransitionTimers();
      const fromChapter = getChapterById(activeSection);
      const fromIdx = getChapterIndex(fromChapter.id);
      const toIdx = getChapterIndex(targetChapter.id);
      const direction = toIdx >= fromIdx ? 1 : -1;
      const key = `${targetChapter.id}-${Date.now()}`;

      setChapterTransition({
        key,
        from: fromChapter,
        to: targetChapter,
        direction,
        phase: "entering",
      });

      const scrollTimer = window.setTimeout(() => {
        const freshTop = resolveTargetTop();
        if (freshTop !== null) {
          scrollImmediate(freshTop);
        }
        setActiveSection(targetChapter.id);
        syncHash();
        setChapterTransition((prev) =>
          prev && prev.key === key ? { ...prev, phase: "exiting" } : prev
        );
      }, 280);

      const exitTimer = window.setTimeout(() => {
        setChapterTransition((prev) =>
          prev && prev.key === key ? null : prev
        );
      }, 420);

      transitionTimersRef.current = [scrollTimer, exitTimer];
    },
    [activeSection, clearTransitionTimers, prefersReducedMotion]
  );

  const handlePointerMove = (ev) => {
    if (!radialRef.current || window.innerWidth <= 768) return;
    radialRef.current.style.setProperty("--x", `${ev.clientX}px`);
    radialRef.current.style.setProperty("--y", `${ev.clientY}px`);
  };

  const toggleTheme = useCallback(
    (event) => {
      const next = theme === "dark" ? "light" : "dark";
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage write errors.
      }

      const reducedMotionActive =
        prefersReducedMotion ||
        Boolean(
          window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
        );

      if (reducedMotionActive) {
        syncDocumentTheme(next);
        setTheme(next);
        return;
      }

      const supportsViewTransition =
        typeof document.startViewTransition === "function";

      if (!supportsViewTransition) {
        document.documentElement.classList.add("theme-transitioning");
        if (themeFallbackTimerRef.current) {
          window.clearTimeout(themeFallbackTimerRef.current);
        }
        themeFallbackTimerRef.current = window.setTimeout(() => {
          document.documentElement.classList.remove("theme-transitioning");
          themeFallbackTimerRef.current = 0;
        }, 380);
        syncDocumentTheme(next);
        setTheme(next);
        return;
      }

      let x = window.innerWidth - 40;
      let y = 30;
      if (event && typeof event.clientX === "number" && (event.clientX !== 0 || event.clientY !== 0)) {
        x = event.clientX;
        y = event.clientY;
      } else if (event?.currentTarget?.getBoundingClientRect) {
        const rect = event.currentTarget.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      }

      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      activeThemeTransitionRef.current?.skipTransition?.();
      document.documentElement.classList.add("theme-vt-snapshot");

      const transition = document.startViewTransition(() => {
        flushSync(() => {
          syncDocumentTheme(next);
          setTheme(next);
        });
      });

      activeThemeTransitionRef.current = transition;

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 520,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        })
        .catch(() => {
          // Ignore aborted/skipped view transitions.
        });

      transition.finished.finally(() => {
        if (activeThemeTransitionRef.current === transition) {
          activeThemeTransitionRef.current = null;
          document.documentElement.classList.remove("theme-vt-snapshot");
        }
      });
    },
    [prefersReducedMotion, theme]
  );

  const handleChangeLang = (nextLang) => {
    setLang(nextLang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage write errors.
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    syncDocumentTheme(theme);
  }, [theme]);

  useEffect(() => {
    const mediaQuery = window.matchMedia?.("(prefers-color-scheme: light)");
    if (!mediaQuery) return undefined;

    const handleSystemThemeChange = (e) => {
      try {
        const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
        if (saved === "light" || saved === "dark") return;
      } catch {
        // Ignore storage read errors.
      }
      setTheme(e.matches ? "light" : "dark");
    };

    mediaQuery.addEventListener("change", handleSystemThemeChange);
    return () =>
      mediaQuery.removeEventListener("change", handleSystemThemeChange);
  }, []);

  useEffect(() => {
    let frameId = 0;

    const updateActiveChapter = () => {
      frameId = 0;
      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (reachedBottom) {
        setActiveSection("contact");
        return;
      }

      const threshold = window.innerHeight * 0.42;
      let current = CHAPTERS[0].id;
      for (const chapter of CHAPTERS) {
        const el = document.getElementById(chapter.id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = chapter.id;
        }
      }
      setActiveSection(current);
    };

    const handleScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(updateActiveChapter);
      }
    };

    updateActiveChapter();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const handleLoaderFinish = useCallback(() => {
    setHeroReady(true);
  }, []);

  const bridges = myData.storyBridges;

  return (
    <AppShell onPointerMove={handlePointerMove}>
      <InitialLoader lang={lang} onFinish={handleLoaderFinish} />
      <GridLayer aria-hidden="true">
        <GridBg style={prefersReducedMotion ? undefined : { y: gridY }} />
      </GridLayer>
      <PlanetBackdrop theme={theme} />
      <RadialBackground ref={radialRef} aria-hidden="true" />
      <PaperGrain aria-hidden="true" />
      <Navigation
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        lang={lang}
        onChangeLang={handleChangeLang}
        onNavigateChapter={navigateToChapter}
      />
      <LeftScrollRail aria-label="Scroll colophon margin">
        <LeftRailMark
          href="#top"
          aria-label="Back to top"
          onClick={(e) => {
            if (
              e.metaKey ||
              e.ctrlKey ||
              e.shiftKey ||
              e.altKey ||
              e.button !== 0
            ) {
              return;
            }
            e.preventDefault();
            navigateToChapter("top");
          }}
        >
          <motion.span
            className="cross"
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { rotate: crossRotate }}
          >
            +
          </motion.span>
          <span>VOL.I</span>
        </LeftRailMark>
        <LeftRailProgressTrack aria-hidden="true">
          <LeftRailProgressFill
            style={
              prefersReducedMotion
                ? { scaleY: 1 }
                : { scaleY: smoothProgress }
            }
          />
        </LeftRailProgressTrack>
        <LeftRailVertical>ARCHIVE EDITION · NO. 2026</LeftRailVertical>
        <LeftRailVertical>SURABAYA · UTC+7</LeftRailVertical>
      </LeftScrollRail>
      <ScrollStoryRail
        chapters={CHAPTERS}
        activeSection={activeSection}
        lang={lang}
        onNavigateChapter={navigateToChapter}
      />
      <Workspace>
        <ChapterFolio chapter={CHAPTERS[0]} hasExit>
          <HeroDesk
            lang={lang}
            ready={heroReady}
            onNavigateChapter={navigateToChapter}
          />
        </ChapterFolio>

        <ChapterFolio chapter={CHAPTERS[1]} prevChapter={CHAPTERS[0]}>
          <About lang={lang} bridge={bridges[0]} />
        </ChapterFolio>

        <ChapterFolio chapter={CHAPTERS[2]} prevChapter={CHAPTERS[1]}>
          <Experience lang={lang} bridge={bridges[1]} />
          <TechMarquee lang={lang} />
        </ChapterFolio>

        <ChapterFolio chapter={CHAPTERS[3]} prevChapter={CHAPTERS[2]}>
          <Projects lang={lang} bridge={bridges[2]} />
          <FaqSection lang={lang} />
        </ChapterFolio>

        <ChapterFolio
          chapter={CHAPTERS[4]}
          prevChapter={CHAPTERS[3]}
          hasExit={false}
        >
          <Footer lang={lang} bridge={bridges[3]} />
        </ChapterFolio>
      </Workspace>
      <ChapterTransitionCurtain transition={chapterTransition} lang={lang} />
    </AppShell>
  );
}

export default App;
