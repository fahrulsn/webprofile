import { useEffect, useRef } from "react";
import styled from "styled-components";
import Navigation from "./components/nav";
import HeroDesk from "./components/hero";
import About from "./components/about";
import Experience from "./components/experience";
import Projects from "./components/projects";
import Footer from "./components/footer";

const AppShell = styled.div`
  position: relative;
  min-height: 100vh;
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
  padding: 36px 0 42px;

  @media (max-width: 768px) {
    padding: 24px 0 32px;
  }
`;

function App() {
  const shellRef = useRef(null);

  const handlePointerMove = (ev) => {
    if (!shellRef.current || window.innerWidth <= 768) return;
    shellRef.current.style.setProperty("--x", `${ev.clientX}px`);
    shellRef.current.style.setProperty("--y", `${ev.clientY}px`);
  };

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

  return (
    <AppShell ref={shellRef} onPointerMove={handlePointerMove}>
      <GridBg aria-hidden="true" />
      <RadialBackground aria-hidden="true" />
      <Navigation />
      <Workspace>
        <HeroDesk />
        <About />
        <Experience />
        <Projects />
        <Footer />
      </Workspace>
    </AppShell>
  );
}

export default App;
