/* eslint-disable react/prop-types */
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import styled from "styled-components";

const BackdropWrap = styled.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 1;

  @media (max-width: 760px) {
    opacity: 0.78;
  }
`;

const LandscapeStage = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  width: 100vw;
  height: max(195vh, calc(100vw * 1560 / 1440));
  will-change: transform;

  svg {
    width: 100%;
    height: 100%;
    display: block;
  }
`;

const PALETTES = {
  dark: {
    frame: "#b9b5ad",
    accent: "#ca2e26",
  },
  light: {
    frame: "#2a2722",
    accent: "#b9241d",
  },
};

const LEFT_RULER_TICKS = Array.from({ length: 24 }, (_, idx) => 170 + idx * 52);

const PlanetBackdrop = ({ theme = "dark" }) => {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const palette = theme === "light" ? PALETTES.light : PALETTES.dark;

  const stageY = useTransform(scrollYProgress, [0, 1], ["0%", "-46%"]);
  const rulerY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const dialRotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const dialRotateReverse = useTransform(scrollYProgress, [0, 1], [0, -360]);

  return (
    <BackdropWrap aria-hidden="true">
      <LandscapeStage style={prefersReducedMotion ? undefined : { y: stageY }}>
        <svg
          viewBox="0 0 1440 1560"
          fill="none"
          preserveAspectRatio="xMidYMin slice"
        >
          {/* Vintage Analog Print Registration Crosshairs & Rotating Calibration Rings */}
          <g stroke={palette.frame} strokeOpacity="0.34" strokeWidth="1">
            <motion.g
              style={
                prefersReducedMotion
                  ? undefined
                  : { rotate: dialRotate, transformOrigin: "110px 118px" }
              }
            >
              <path d="M98 118h24M110 106v24" />
              <circle cx="110" cy="118" r="5" />
              <circle
                cx="110"
                cy="118"
                r="14"
                strokeDasharray="3 4"
                strokeOpacity="0.45"
              />
            </motion.g>

            <motion.g
              style={
                prefersReducedMotion
                  ? undefined
                  : { rotate: dialRotateReverse, transformOrigin: "1330px 118px" }
              }
            >
              <path d="M1318 118h24M1330 106v24" />
              <circle cx="1330" cy="118" r="5" />
              <circle
                cx="1330"
                cy="118"
                r="14"
                strokeDasharray="3 4"
                strokeOpacity="0.45"
              />
            </motion.g>

            <path d="M98 780h18M1324 780h18" />

            <motion.g
              style={
                prefersReducedMotion
                  ? undefined
                  : { rotate: dialRotateReverse, transformOrigin: "110px 1420px" }
              }
            >
              <path d="M98 1420h24M110 1408v24" />
              <circle cx="110" cy="1420" r="5" />
            </motion.g>

            <motion.g
              style={
                prefersReducedMotion
                  ? undefined
                  : { rotate: dialRotate, transformOrigin: "1330px 1420px" }
              }
            >
              <path d="M1318 1420h24M1330 1408v24" />
              <circle cx="1330" cy="1420" r="5" />
            </motion.g>
          </g>

          {/* Moving Archival Tick Ruler & Margin Hairlines */}
          <motion.g style={prefersReducedMotion ? undefined : { y: rulerY }}>
            <path
              d="M110 150V1520"
              stroke={palette.frame}
              strokeOpacity="0.22"
              strokeWidth="1"
              strokeDasharray="6 10"
            />
            <path
              d="M1330 150V1520"
              stroke={palette.frame}
              strokeOpacity="0.18"
              strokeWidth="1"
              strokeDasharray="4 12"
            />
            {LEFT_RULER_TICKS.map((tickY, idx) => {
              const isMajor = idx % 4 === 0;
              return (
                <g key={tickY}>
                  <line
                    x1={isMajor ? 102 : 106}
                    y1={tickY}
                    x2={110}
                    y2={tickY}
                    stroke={isMajor ? palette.accent : palette.frame}
                    strokeOpacity={isMajor ? 0.42 : 0.18}
                    strokeWidth="1"
                  />
                  <line
                    x1={1330}
                    y1={tickY}
                    x2={isMajor ? 1338 : 1334}
                    y2={tickY}
                    stroke={isMajor ? palette.accent : palette.frame}
                    strokeOpacity={isMajor ? 0.42 : 0.16}
                    strokeWidth="1"
                  />
                </g>
              );
            })}
          </motion.g>

          <circle
            cx="1330"
            cy="118"
            r="1.8"
            fill={palette.accent}
            fillOpacity="0.55"
          />
          <circle
            cx="110"
            cy="1420"
            r="1.8"
            fill={palette.accent}
            fillOpacity="0.55"
          />
        </svg>
      </LandscapeStage>
    </BackdropWrap>
  );
};

export default PlanetBackdrop;
