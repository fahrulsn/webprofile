/* eslint-disable react/prop-types */
import styled, { keyframes } from "styled-components";
import { myData } from "../assets/data";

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
  padding: clamp(48px, 6.5vh, 80px) 0;
  border-top: 1px solid var(--stroke);
  display: flex;
  flex-direction: column;
  gap: 22px;
  overflow: hidden;
`;

const MarqueeHead = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;

  span.count {
    font: italic 400 clamp(22px, 2.4vw, 30px) / 1 var(--serif);
    color: var(--lime);
    margin-right: 8px;
  }

  p {
    font-size: 13.5px;
    color: var(--muted);
  }

  small {
    font: 11px var(--mono);
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--dim);
  }
`;

const Tracks = styled.div`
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
  gap: 12px;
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
  gap: 8px;
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid var(--stroke);
  background: var(--nav-bg);
  font: 12px var(--mono);
  color: var(--text-strong);
  white-space: nowrap;
  transition: border-color 0.18s ease, color 0.18s ease,
    transform 0.18s ease;

  span.tag {
    font-size: 10px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--teal);
  }

  i {
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: var(--lime);
  }

  &:hover {
    border-color: rgba(var(--gold-rgb), 0.48);
    color: var(--lime);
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
  return (
    <MarqueeSection
      aria-label={
        lang === "id"
          ? "Ekosistem teknologi dan pengalaman kerja"
          : "Technology stack and work ecosystem"
      }
    >
      <MarqueeHead>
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

      <Tracks>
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
