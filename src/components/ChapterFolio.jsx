/* eslint-disable react/prop-types */
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import styled from "styled-components";
import { SCROLL_SPRING } from "../utils/motion";

const FolioOuter = styled(motion.div)`
  position: relative;
  display: flex;
  flex-direction: column;
`;

const ThresholdSeam = styled.div`
  position: relative;
  padding: clamp(20px, 3vh, 36px) 0 4px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const DottedTrack = styled.div`
  position: relative;
  width: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 13px;
  padding: 2px 0;
`;

const TrackDot = styled(motion.span)`
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--cinnabar);
  box-shadow: 0 0 0 1px rgba(var(--cinnabar-rgb), 0.3);
`;

const SeamDiamond = styled(motion.span)`
  position: absolute;
  top: 0;
  left: 50%;
  width: 9px;
  height: 9px;
  margin-left: -4.5px;
  border: 1.5px solid var(--cinnabar);
  background: var(--night);
  pointer-events: none;
`;

const DOT_INDICES = [0, 1, 2, 3, 4, 5];

const TrailDot = ({ index, total, progress, prefersReducedMotion }) => {
  const step = 1 / total;
  const start = Math.max(0, index * step - 0.05);
  const peak = Math.min(1, (index + 0.5) * step);
  const end = Math.min(1, (index + 1) * step + 0.06);
  const opacity = useTransform(progress, [start, peak, end], [0.24, 1, 0.62]);
  const scale = useTransform(progress, [start, peak, end], [0.82, 1.32, 0.95]);

  return (
    <TrackDot
      style={
        prefersReducedMotion
          ? { opacity: 0.62 }
          : { opacity, scale }
      }
    />
  );
};

const ThresholdSeamBlock = ({ prefersReducedMotion }) => {
  const seamRef = useRef(null);
  const { scrollYProgress: seamRaw } = useScroll({
    target: seamRef,
    offset: ["start 90%", "start 26%"],
  });
  const smoothSeam = useSpring(seamRaw, SCROLL_SPRING);
  const runnerY = useTransform(smoothSeam, [0, 1], [0, 90]);
  const runnerRotate = useTransform(smoothSeam, [0, 1], [45, 225]);
  const runnerScale = useTransform(smoothSeam, [0, 0.5, 1], [0.88, 1.16, 1]);

  return (
    <ThresholdSeam ref={seamRef} aria-hidden="true">
      <DottedTrack>
        {DOT_INDICES.map((idx) => (
          <TrailDot
            key={idx}
            index={idx}
            total={DOT_INDICES.length}
            progress={smoothSeam}
            prefersReducedMotion={prefersReducedMotion}
          />
        ))}
        <SeamDiamond
          style={
            prefersReducedMotion
              ? { transform: "translateY(45px) rotate(45deg)" }
              : { y: runnerY, rotate: runnerRotate, scale: runnerScale }
          }
        />
      </DottedTrack>
    </ThresholdSeam>
  );
};

const ChapterFolio = ({
  chapter,
  prevChapter,
  hasExit = true,
  children,
}) => {
  const folioRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress: exitRaw } = useScroll({
    target: folioRef,
    offset: ["end 24%", "end 0%"],
  });

  const smoothExit = useSpring(exitRaw, SCROLL_SPRING);
  const stageOpacity = useTransform(
    smoothExit,
    [0, 1],
    [1, hasExit ? 0.45 : 1]
  );

  return (
    <FolioOuter
      ref={folioRef}
      style={
        prefersReducedMotion || !hasExit ? undefined : { opacity: stageOpacity }
      }
    >
      {prevChapter && chapter ? (
        <ThresholdSeamBlock prefersReducedMotion={prefersReducedMotion} />
      ) : null}

      {children}
    </FolioOuter>
  );
};

export default ChapterFolio;
