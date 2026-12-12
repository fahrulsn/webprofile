import { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { myData } from "./assets/data";
import Navigation from "./components/nav";
import HeroDesk from "./components/hero";
import About from "./components/about";
import Experience from "./components/experience";
import Projects from "./components/projects";
import Footer from "./components/footer";
import ScrollChapterBridge from "./components/ScrollChapterBridge";
import ScrollStoryRail from "./components/ScrollStoryRail";

const AppShell = styled.div`
  position: relative;
  min-height: 100vh;
  overflow-x: clip;
  background: radial-gradient(
      ellipse at 82% -15%,
      rgba(32, 78, 77, 0.22),
      transparent 40%
    ),
    var(--night);
`;

const GridBg = styled.div`
  position: fixed;
  inset: 0;
  background-image: url("/img/ooorganize.svg");
  opacity: 0.035;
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
    rgba(85, 198, 177, 0.11),
    rgba(181, 237, 104, 0.035) 38%,
    transparent 72%
  );
  transition: opacity 0.3s ease;

  @media (max-width: 768px) {
    background: radial-gradient(
      480px circle at 15% 18%,
      rgba(85, 198, 177, 0.11),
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

function App() {
  const shellRef = useRef(null);
  const [activeSection, setActiveSection] = useState("top");

  const handlePointerMove = (ev) => {
    if (!shellRef.current || window.innerWidth <= 768) return;
    shellRef.current.style.setProperty("--x", `${ev.clientX}px`);
    shellRef.current.style.setProperty("--y", `${ev.clientY}px`);
  };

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

  useEffect(() => {
    const darkIcon = document.getElementById("dark-icon");
    const lightIcon = document.getElementById("light-icon");

    const toggleFavicon = (isDarkMode) => {
      if (!darkIcon || !lightIcon) return;
      if (isDarkMode) {
        darkIcon.setAttribute("href", "img/logo-dark.png");
        lightIcon.setAttribute("href", "");
      } else {
        lightIcon.setAttribute("href", "img/logo-light.png");
        darkIcon.setAttribute("href", "");
      }
    };

    const prefersDarkScheme = window.matchMedia("(prefers-color-scheme: dark)");
    toggleFavicon(prefersDarkScheme.matches);

    const mediaQueryListener = (e) => toggleFavicon(e.matches);
    prefersDarkScheme.addEventListener("change", mediaQueryListener);
    return () =>
      prefersDarkScheme.removeEventListener("change", mediaQueryListener);
  }, []);

  const bridges = myData.storyBridges;

  return (
    <AppShell ref={shellRef} onPointerMove={handlePointerMove}>
      <GridBg aria-hidden="true" />
      <RadialBackground aria-hidden="true" />
      <Navigation activeSection={activeSection} />
      <ScrollStoryRail chapters={CHAPTERS} activeSection={activeSection} />
      <Workspace>
        <HeroDesk />
        <ScrollChapterBridge bridge={bridges[0]} />
        <About />
        <ScrollChapterBridge bridge={bridges[1]} />
        <Experience />
        <ScrollChapterBridge bridge={bridges[2]} />
        <Projects />
        <ScrollChapterBridge bridge={bridges[3]} />
        <Footer />
      </Workspace>
    </AppShell>
  );
}

export default App;
