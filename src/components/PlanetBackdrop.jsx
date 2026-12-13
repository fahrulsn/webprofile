/* eslint-disable react/prop-types */
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import styled from "styled-components";

const BackdropWrap = styled.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 1;

  @media (max-width: 760px) {
    opacity: 0.82;
  }
`;

const PlanetStage = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  width: 100vw;
  height: max(196vh, calc(100vw * 1760 / 1440));
  will-change: transform;

  @media (max-width: 760px) {
    top: -20vh;
    width: calc(100vw + min(125vw, 520px));
    height: max(224vh, calc(100vw * 1760 / 1440));
  }

  svg {
    width: 100%;
    height: 100%;
    display: block;
  }
`;

const PALETTES = {
  dark: {
    bgFade: "#080d12",
    coronaTop: ["#f2c94c", "#d99b32", "#4a3a18"],
    coronaTopOpacities: [0.2, 0.09, 0.035],
    coronaBottom: ["#f2c94c", "#d99b32", "#1b4d47"],
    coronaBottomOpacities: [0.14, 0.06, 0.03],
    outerGlow: ["#f2c94c", "#f2c94c", "#d99f33", "#8a6522"],
    outerGlowOpacities: [0.18, 0.16, 0.065, 0.02],
    body: ["#04080b", "#060b10", "#081116", "#0d1a1b"],
    bodyOpacities: [0.99, 0.98, 0.97, 0.96],
    innerMist: ["#f2c94c", "#d99b32", "#05090d"],
    innerMistOpacities: [0.08, 0.03],
    rim: ["#ffe99f", "#f2c94c", "#d99b32", "#55c6b1"],
    rimOpacities: [0.98, 0.78, 0.34, 0.14],
  },
  light: {
    bgFade: "#f6f4ee",
    coronaTop: ["#e5a93b", "#d49322", "#e8dfc9"],
    coronaTopOpacities: [0.16, 0.08, 0.04],
    coronaBottom: ["#e5a93b", "#d49322", "#0e766d"],
    coronaBottomOpacities: [0.12, 0.055, 0.035],
    outerGlow: ["#d99a26", "#d99a26", "#c48414", "#dfd4bd"],
    outerGlowOpacities: [0.18, 0.14, 0.06, 0.025],
    body: ["#f4f0e7", "#ece6d8", "#e4ddcc", "#dfd6c3"],
    bodyOpacities: [0.96, 0.95, 0.95, 0.96],
    innerMist: ["#e5a93b", "#d49322", "#ece6d8"],
    innerMistOpacities: [0.09, 0.035],
    rim: ["#b57606", "#d49322", "#d9a541", "#0e766d"],
    rimOpacities: [0.74, 0.54, 0.28, 0.14],
  },
};

const PlanetBackdrop = ({ theme = "dark" }) => {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const palette = theme === "light" ? PALETTES.light : PALETTES.dark;

  // Glide smoothly from the upper-left limb (Hero) past the equator to the lower limb (Footer).
  const stageY = useTransform(scrollYProgress, [0, 1], ["0%", "-46%"]);
  const limbOpacity = useTransform(
    scrollYProgress,
    [0, 0.16, 0.84, 1],
    [1, 0.5, 0.5, 0.88]
  );

  return (
    <BackdropWrap aria-hidden="true">
      <PlanetStage style={prefersReducedMotion ? undefined : { y: stageY }}>
        <svg
          viewBox="0 0 1440 1760"
          fill="none"
          preserveAspectRatio="xMaxYMin slice"
        >
          <defs>
            {/* Ambient solar corona around the upper-left Hero limb */}
            <radialGradient
              id="planetCoronaTop"
              cx="960"
              cy="460"
              r="620"
              gradientUnits="userSpaceOnUse"
            >
              <stop
                offset="0%"
                stopColor={palette.coronaTop[0]}
                stopOpacity={palette.coronaTopOpacities[0]}
              />
              <stop
                offset="38%"
                stopColor={palette.coronaTop[1]}
                stopOpacity={palette.coronaTopOpacities[1]}
              />
              <stop
                offset="72%"
                stopColor={palette.coronaTop[2]}
                stopOpacity={palette.coronaTopOpacities[2]}
              />
              <stop offset="100%" stopColor={palette.bgFade} stopOpacity="0" />
            </radialGradient>

            {/* Secondary warm corona near the lower-left Footer limb */}
            <radialGradient
              id="planetCoronaBottom"
              cx="960"
              cy="1380"
              r="580"
              gradientUnits="userSpaceOnUse"
            >
              <stop
                offset="0%"
                stopColor={palette.coronaBottom[0]}
                stopOpacity={palette.coronaBottomOpacities[0]}
              />
              <stop
                offset="42%"
                stopColor={palette.coronaBottom[1]}
                stopOpacity={palette.coronaBottomOpacities[1]}
              />
              <stop
                offset="74%"
                stopColor={palette.coronaBottom[2]}
                stopOpacity={palette.coronaBottomOpacities[2]}
              />
              <stop offset="100%" stopColor={palette.bgFade} stopOpacity="0" />
            </radialGradient>

            {/* Smooth continuous atmospheric rim halo around the entire sphere (zero SVG blur filters) */}
            <radialGradient
              id="planetOuterGlow"
              cx="1340"
              cy="900"
              r="842"
              gradientUnits="userSpaceOnUse"
            >
              <stop
                offset="90%"
                stopColor={palette.outerGlow[0]}
                stopOpacity={palette.outerGlowOpacities[0]}
              />
              <stop
                offset="92.8%"
                stopColor={palette.outerGlow[1]}
                stopOpacity={palette.outerGlowOpacities[1]}
              />
              <stop
                offset="95.2%"
                stopColor={palette.outerGlow[2]}
                stopOpacity={palette.outerGlowOpacities[2]}
              />
              <stop
                offset="97.8%"
                stopColor={palette.outerGlow[3]}
                stopOpacity={palette.outerGlowOpacities[3]}
              />
              <stop offset="100%" stopColor={palette.bgFade} stopOpacity="0" />
            </radialGradient>

            {/* Sphere occluding the background grid */}
            <radialGradient
              id="planetBody"
              cx="1340"
              cy="900"
              r="780"
              fx="980"
              fy="520"
              gradientUnits="userSpaceOnUse"
            >
              <stop
                offset="0%"
                stopColor={palette.body[0]}
                stopOpacity={palette.bodyOpacities[0]}
              />
              <stop
                offset="72%"
                stopColor={palette.body[1]}
                stopOpacity={palette.bodyOpacities[1]}
              />
              <stop
                offset="92%"
                stopColor={palette.body[2]}
                stopOpacity={palette.bodyOpacities[2]}
              />
              <stop
                offset="100%"
                stopColor={palette.body[3]}
                stopOpacity={palette.bodyOpacities[3]}
              />
            </radialGradient>

            {/* Inner atmospheric scattering crescent */}
            <radialGradient
              id="planetInnerMist"
              cx="840"
              cy="520"
              r="420"
              gradientUnits="userSpaceOnUse"
            >
              <stop
                offset="0%"
                stopColor={palette.innerMist[0]}
                stopOpacity={palette.innerMistOpacities[0]}
              />
              <stop
                offset="52%"
                stopColor={palette.innerMist[1]}
                stopOpacity={palette.innerMistOpacities[1]}
              />
              <stop
                offset="100%"
                stopColor={palette.innerMist[2]}
                stopOpacity="0"
              />
            </radialGradient>

            {/* Full left-facing crescent gradient (brightest along left limb, fading toward poles) */}
            <linearGradient
              id="planetRimGrad"
              x1="540"
              y1="520"
              x2="1360"
              y2="1040"
              gradientUnits="userSpaceOnUse"
            >
              <stop
                offset="0%"
                stopColor={palette.rim[0]}
                stopOpacity={palette.rimOpacities[0]}
              />
              <stop
                offset="28%"
                stopColor={palette.rim[1]}
                stopOpacity={palette.rimOpacities[1]}
              />
              <stop
                offset="58%"
                stopColor={palette.rim[2]}
                stopOpacity={palette.rimOpacities[2]}
              />
              <stop
                offset="84%"
                stopColor={palette.rim[3]}
                stopOpacity={palette.rimOpacities[3]}
              />
              <stop offset="100%" stopColor={palette.rim[3]} stopOpacity="0" />
            </linearGradient>

            <clipPath id="planetDiskClip">
              <circle cx="1340" cy="900" r="780" />
            </clipPath>
          </defs>

          {/* Ambient coronas behind the upper and lower limbs */}
          <rect width="1440" height="1760" fill="url(#planetCoronaTop)" />
          <rect width="1440" height="1760" fill="url(#planetCoronaBottom)" />

          {/* Continuous atmospheric halo */}
          <motion.g
            style={prefersReducedMotion ? undefined : { opacity: limbOpacity }}
          >
            <circle cx="1340" cy="900" r="842" fill="url(#planetOuterGlow)" />
          </motion.g>

          {/* Planet sphere occluding the background grid */}
          <circle cx="1340" cy="900" r="780" fill="url(#planetBody)" />

          {/* Subtle atmospheric scatter inside the lit edge */}
          <g clipPath="url(#planetDiskClip)">
            <circle cx="840" cy="520" r="520" fill="url(#planetInnerMist)" />
          </g>

          {/* Soft glowing horizon rim and crisp limb core */}
          <motion.g
            style={prefersReducedMotion ? undefined : { opacity: limbOpacity }}
          >
            <circle
              cx="1340"
              cy="900"
              r="780"
              stroke="url(#planetRimGrad)"
              strokeWidth="4.5"
              opacity="0.45"
            />
            <circle
              cx="1340"
              cy="900"
              r="780"
              stroke="url(#planetRimGrad)"
              strokeWidth="1.4"
              opacity="0.95"
            />
          </motion.g>
        </svg>
      </PlanetStage>
    </BackdropWrap>
  );
};

export default PlanetBackdrop;
