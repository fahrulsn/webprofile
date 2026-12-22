/* eslint-disable react/prop-types */
import { useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import styled from "styled-components";
import { pickLang } from "../utils/i18n";
import { SCROLL_SPRING, STAMP_SPRING } from "../utils/motion";

const Rail = styled.aside`
  position: fixed;
  right: 0;
  top: 62px;
  bottom: 0;
  width: 68px;
  z-index: 25;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  padding: 22px 0 26px;
  border-left: 1px solid var(--stroke-strong);
  background: var(--nav-bg);

  &::before {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: 3px;
    width: 1px;
    background: var(--stroke);
  }

  @media (max-width: 1119px) {
    display: none;
  }
`;

const RailRibbonFill = styled(motion.div)`
  position: absolute;
  top: 0;
  bottom: 0;
  left: 3px;
  width: 2px;
  transform-origin: top center;
  background: var(--cinnabar);
  z-index: 2;
`;

const SpineLabel = styled.span`
  writing-mode: vertical-rl;
  font: 10px var(--mono);
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--dim);
  user-select: none;
`;

const RailLinks = styled.nav`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
`;

const RailItem = styled.a`
  position: relative;
  writing-mode: vertical-rl;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 6px;
  font: 10px var(--mono);
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: ${({ $active }) => ($active ? "var(--text-strong)" : "var(--dim)")};
  transition: color 0.18s ease, transform 0.18s ease;

  &:hover {
    color: var(--text-strong);
    transform: translateY(-2px);
  }
`;

const RailActiveHalo = styled(motion.span)`
  position: absolute;
  inset: 0;
  border: 1px solid rgba(var(--cinnabar-rgb), 0.58);
  background: rgba(var(--cinnabar-rgb), 0.1);
  pointer-events: none;
  z-index: -1;
`;

const Dot = styled.span`
  width: 5px;
  height: 5px;
  border-radius: 1px;
  transform: rotate(45deg);
  background: ${({ $active }) =>
    $active ? "var(--cinnabar)" : "var(--stroke-strong)"};
  box-shadow: ${({ $active }) =>
    $active ? "0 0 8px rgba(var(--cinnabar-rgb), 0.75)" : "none"};
  transition: background 0.18s ease, box-shadow 0.18s ease;
`;

const BottomBar = styled.nav`
  display: none;

  @media (max-width: 1119px) {
    display: block;
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 40;
    background: var(--nav-bg);
    border-top: 1.5px solid var(--stroke-strong);
    box-shadow: 0 -3px 0 var(--night), 0 -4px 0 var(--stroke);
    padding-bottom: env(safe-area-inset-bottom, 0px);
    transition: background-color 0.25s ease, border-color 0.25s ease;
  }
`;

const BottomRibbonFill = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  transform-origin: left center;
  background: linear-gradient(90deg, var(--cinnabar), var(--silver));
  pointer-events: none;
  z-index: 2;
`;

const BottomGrid = styled.div`
  width: min(760px, 100%);
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
`;

const BottomItem = styled.a`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  min-height: 54px;
  padding: 7px 4px 8px;
  color: ${({ $active }) => ($active ? "var(--text-strong)" : "var(--muted)")};
  text-decoration: none;
  transition: color 0.18s ease, background-color 0.18s ease;

  &:not(:last-child) {
    border-right: 1px solid var(--stroke);
  }

  &:hover {
    color: var(--text-strong);
  }

  &:focus-visible {
    outline: 2px solid var(--cinnabar);
    outline-offset: -2px;
  }
`;

const BottomActiveHighlight = styled(motion.span)`
  position: absolute;
  inset: 0;
  background: rgba(var(--cinnabar-rgb), 0.1);
  border-top: 2px solid var(--cinnabar);
  pointer-events: none;
  z-index: 0;
`;

const BottomIdxRow = styled.span`
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font: 700 10.5px var(--mono);
  letter-spacing: 0.12em;
  color: ${({ $active }) => ($active ? "var(--cinnabar)" : "var(--dim)")};
`;

const BottomLabel = styled.span`
  position: relative;
  z-index: 1;
  font: 600 9.5px var(--mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;

  @media (min-width: 640px) {
    font-size: 10px;
    letter-spacing: 0.12em;
  }
`;

const extractShortLabel = (railLabel, lang, fallbackIndex) => {
  const raw = pickLang(railLabel, lang) || fallbackIndex;
  const prefix = `${fallbackIndex} `;
  return raw.startsWith(prefix) ? raw.slice(prefix.length) : raw;
};

const ScrollStoryRail = ({
  chapters,
  activeSection,
  lang = "en",
  onNavigateChapter,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, SCROLL_SPRING);
  const [scrollPct, setScrollPct] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setScrollPct(Math.round(latest * 100));
  });

  const handleLinkClick = (event, id) => {
    if (!onNavigateChapter) return;
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    onNavigateChapter(id);
  };

  return (
    <>
      <Rail aria-label="Vertical scroll navigation">
        <RailRibbonFill
          aria-hidden="true"
          style={
            prefersReducedMotion ? { scaleY: 1 } : { scaleY: smoothProgress }
          }
        />
        <SpineLabel>INDEX · FOLIO</SpineLabel>

        <RailLinks aria-label="Section spine">
          {chapters.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <RailItem
                key={item.id}
                href={`#${item.id}`}
                $active={isActive}
                aria-current={isActive ? "location" : undefined}
                onClick={(e) => handleLinkClick(e, item.id)}
              >
                {isActive ? (
                  <RailActiveHalo
                    layoutId={
                      prefersReducedMotion
                        ? undefined
                        : "story-rail-active-halo"
                    }
                    transition={STAMP_SPRING}
                    aria-hidden="true"
                  />
                ) : null}
                <Dot $active={isActive} aria-hidden="true" />
                <span>{pickLang(item.railLabel, lang) || item.index}</span>
              </RailItem>
            );
          })}
        </RailLinks>

        <SpineLabel>{String(scrollPct).padStart(2, "0")}% ↓</SpineLabel>
      </Rail>

      <BottomBar
        aria-label={
          lang === "id" ? "Navigasi indeks bab" : "Chapter index navigation"
        }
      >
        <BottomRibbonFill
          aria-hidden="true"
          style={
            prefersReducedMotion ? { scaleX: 1 } : { scaleX: smoothProgress }
          }
        />
        <BottomGrid>
          {chapters.map((item) => {
            const isActive = activeSection === item.id;
            const shortLabel = extractShortLabel(
              item.railLabel,
              lang,
              item.index
            );
            return (
              <BottomItem
                key={item.id}
                href={`#${item.id}`}
                $active={isActive}
                aria-current={isActive ? "location" : undefined}
                onClick={(e) => handleLinkClick(e, item.id)}
              >
                {isActive ? (
                  <BottomActiveHighlight
                    layoutId={
                      prefersReducedMotion
                        ? undefined
                        : "bottom-nav-active-highlight"
                    }
                    transition={STAMP_SPRING}
                    aria-hidden="true"
                  />
                ) : null}
                <BottomIdxRow $active={isActive}>
                  <Dot $active={isActive} aria-hidden="true" />
                  <span>{item.index}</span>
                </BottomIdxRow>
                <BottomLabel>{shortLabel}</BottomLabel>
              </BottomItem>
            );
          })}
        </BottomGrid>
      </BottomBar>
    </>
  );
};

export default ScrollStoryRail;
