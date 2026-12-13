import { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { myData } from "./assets/data";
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

const AppShell = styled.div`
  position: relative;
  min-height: 100vh;
  overflow-x: clip;
  background: radial-gradient(
      ellipse at 82% -15%,
      var(--shell-glow),
      transparent 42%
    ),
    var(--night);
  transition: background-color 0.25s ease;
`;

const GridBg = styled.div`
  position: fixed;
  inset: 0;
  background-image: url("/img/ooorganize.svg");
  opacity: var(--grid-opacity);
  filter: var(--grid-filter);
  pointer-events: none;
  z-index: 0;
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
  width: min(1440px, 91.6vw);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
`;

const CHAPTERS = [
  { id: "top", index: "00" },
  { id: "about", index: "01" },
  { id: "experience", index: "02" },
  { id: "projects", index: "03" },
  { id: "contact", index: "04" },
];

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

function App() {
  const radialRef = useRef(null);
  const [activeSection, setActiveSection] = useState("top");
  const [theme, setTheme] = useState(getInitialTheme);
  const [lang, setLang] = useState(getInitialLang);

  const handlePointerMove = (ev) => {
    if (!radialRef.current || window.innerWidth <= 768) return;
    radialRef.current.style.setProperty("--x", `${ev.clientX}px`);
    radialRef.current.style.setProperty("--y", `${ev.clientY}px`);
  };

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage write errors.
      }
      return next;
    });
  };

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
    document.documentElement.dataset.theme = theme;
    const darkIcon = document.getElementById("dark-icon");
    const lightIcon = document.getElementById("light-icon");
    if (darkIcon && lightIcon) {
      if (theme === "dark") {
        darkIcon.setAttribute("href", "img/logo-dark.png");
        lightIcon.setAttribute("href", "");
      } else {
        lightIcon.setAttribute("href", "img/logo-light.png");
        darkIcon.setAttribute("href", "");
      }
    }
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

  const bridges = myData.storyBridges;

  return (
    <AppShell onPointerMove={handlePointerMove}>
      <GridBg aria-hidden="true" />
      <PlanetBackdrop theme={theme} />
      <RadialBackground ref={radialRef} aria-hidden="true" />
      <Navigation
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        lang={lang}
        onChangeLang={handleChangeLang}
      />
      <ScrollStoryRail chapters={CHAPTERS} activeSection={activeSection} />
      <Workspace>
        <HeroDesk lang={lang} />
        <About lang={lang} bridge={bridges[0]} />
        <Experience lang={lang} bridge={bridges[1]} />
        <TechMarquee lang={lang} />
        <Projects lang={lang} bridge={bridges[2]} />
        <FaqSection lang={lang} />
        <Footer lang={lang} bridge={bridges[3]} />
      </Workspace>
    </AppShell>
  );
}

export default App;
