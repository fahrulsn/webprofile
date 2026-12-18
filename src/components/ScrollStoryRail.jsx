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
                    prefersReducedMotion ? undefined : "story-rail-active-halo"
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
  );
};

export default ScrollStoryRail;
