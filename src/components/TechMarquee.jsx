/* eslint-disable react/prop-types */
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import styled, { keyframes } from "styled-components";
import { myData } from "../assets/data";
import { EASE_INK, SCROLL_SPRING, VIEWPORT_ONCE } from "../utils/motion";

const scrollLeft = keyframes`
  from {
    transform: translate3d(0, 0, 0);
  }
  to {
    transform: translate3d(-50%, 0, 0);
  }
`;

const scrollRight = keyframes`
  from {
    transform: translate3d(-50%, 0, 0);
  }
  to {
    transform: translate3d(0, 0, 0);
  }
`;

const MarqueeSection = styled.section`
  position: relative;
  padding: clamp(44px, 6vh, 72px) 0;
  border-top: 1px solid var(--stroke);
  display: flex;
  flex-direction: column;
  gap: 20px;
  overflow: hidden;
`;

const MarqueeHead = styled(motion.div)`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;

  span.count {
    font: italic 600 clamp(24px, 2.5vw, 32px) / 1 var(--serif);
    color: var(--cinnabar);
    margin-right: 10px;
  }

  p {
    font-size: 13.5px;
    color: var(--muted);
  }

  small {
    font: 10.5px var(--mono);
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--dim);
  }
`;

const Tracks = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 10px;
  mask-image: linear-gradient(
    90deg,
    transparent,
    black 8%,
    black 92%,
    transparent
  );
  -webkit-mask-image: linear-gradient(
    90deg,
    transparent,
    black 8%,
    black 92%,
    transparent
  );
`;

const RowViewport = styled.div`
  overflow: hidden;
  width: 100%;

  &:hover .marquee-track {
    animation-play-state: paused;
  }
`;

const RowTrack = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  width: max-content;
  will-change: transform;
  animation: ${({ $reverse }) => ($reverse ? scrollRight : scrollLeft)}
    ${({ $duration }) => $duration || "32s"} linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    flex-wrap: wrap;
    width: 100%;
  }
`;

const Chip = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 7px 14px;
  border-radius: 0;
  border: 1px solid var(--stroke-strong);
  background: var(--panel);
  box-shadow: var(--hard-shadow-sm);
  font: 700 11.5px var(--mono);
  color: var(--text-strong);
  white-space: nowrap;
  transition: border-color 0.18s ease, color 0.18s ease, transform 0.18s ease;

  span.tag {
    font-size: 9.5px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--muted);
  }

  i {
    width: 5px;
    height: 5px;
    background: var(--cinnabar);
    transform: rotate(45deg);
  }

  &:hover {
    border-color: var(--cinnabar);
    transform: translateY(-1px);
  }
`;

const MarqueeRow = ({ items, href, reverse = false, duration = "32s" }) => {
  const repeated = [...items, ...items];
  return (
    <RowViewport>
      <RowTrack
        className="marquee-track"
        $reverse={reverse}
        $duration={duration}
      >
        {repeated.map((item, idx) => (
          <Chip
            key={`${item.label}-${idx}`}
            href={href}
            aria-hidden={idx >= items.length ? "true" : undefined}
            tabIndex={idx >= items.length ? -1 : undefined}
          >
            <i aria-hidden="true" />
            <span>{item.label}</span>
            <span className="tag">{item.tag}</span>
          </Chip>
        ))}
      </RowTrack>
    </RowViewport>
  );
};

const TechMarquee = ({ lang = "en" }) => {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, SCROLL_SPRING);
  const trackShiftX = useTransform(smoothProgress, [0, 1], [36, -36]);

  return (
    <MarqueeSection
      ref={sectionRef}
      aria-label={
        lang === "id"
          ? "Ekosistem teknologi dan pengalaman kerja"
          : "Technology stack and work ecosystem"
      }
    >
      <MarqueeHead
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.48, ease: EASE_INK }}
      >
        <p>
          <span className="count">15+</span>
          {lang === "id"
            ? "teknologi, platform, dan tim tempat saya membangun solusi nyata."
            : "tools, platforms, and teams I have shipped real systems with."}
        </p>
        <small>
          {lang === "id" ? "ARAHKAN KURSOR UNTUK JEDA" : "HOVER TO PAUSE"}
        </small>
      </MarqueeHead>

      <Tracks style={prefersReducedMotion ? undefined : { x: trackShiftX }}>
        <MarqueeRow
          items={myData.marquee.topRow}
          href="#projects"
          duration="30s"
        />
        <MarqueeRow
          items={myData.marquee.bottomRow}
          href="#experience"
          reverse
          duration="36s"
        />
      </Tracks>
    </MarqueeSection>
  );
};

export default TechMarquee;
