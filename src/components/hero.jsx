import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import styled from "styled-components";
import { myData } from "../assets/data";
import { Reveal } from "../utils/Reveal";

const HeroWrap = styled.section`
  position: relative;
  min-height: calc(100vh - 71px);
  min-height: calc(100svh - 71px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: clamp(18px, 2.8vh, 32px);
  padding: clamp(22px, 3vh, 34px) 0 clamp(16px, 2.2vh, 24px);
`;

const PlanetBackdrop = styled.div`
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100vw;
  pointer-events: none;
  overflow: hidden;
  z-index: 0;

  svg {
    width: 100%;
    height: 100%;
    display: block;
  }

  @media (max-width: 760px) {
    opacity: 0.82;
  }
`;

const HeroStage = styled.div`
  position: relative;
  z-index: 1;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: clamp(20px, 3vh, 34px);
`;

const TopMetaBar = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--stroke);
`;

const Eyebrow = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: rgb(166, 180, 183);
  font: 11px var(--mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;

const EyebrowLine = styled.span`
  width: 22px;
  height: 1px;
  background: var(--lime);
  box-shadow: 0 0 8px rgba(181, 237, 104, 0.55);
`;

const TopRightMeta = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--dim);
  font: 11px var(--mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;

  span.dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--teal);
    box-shadow: 0 0 8px rgba(85, 198, 177, 0.55);
  }
`;

const DisplayZone = styled.div`
  flex: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-top: clamp(8px, 2vh, 24px);
`;

const DisplayTitle = styled.h1`
  max-width: 720px;
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: clamp(2px, 0.6vh, 8px);
`;

const WordConnect = styled.span`
  font-family: var(--sans);
  font-weight: 400;
  font-size: clamp(13px, 1.25vw, 18px);
  line-height: 1.2;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: rgb(184, 198, 200);
  margin-bottom: clamp(4px, 0.8vh, 10px);
`;

const WordSystems = styled.span`
  font-family: var(--serif);
  font-style: italic;
  font-weight: 400;
  font-size: clamp(50px, 6.2vw, 92px);
  line-height: 0.96;
  letter-spacing: -0.03em;
  color: var(--lime);
  text-shadow: 0 0 38px rgba(181, 237, 104, 0.16);

  span.comma {
    color: rgb(156, 170, 173);
    font-style: normal;
  }
`;

const TitleLineRow = styled.span`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0 clamp(12px, 1.4vw, 22px);
`;

const WordDesign = styled.span`
  font-family: var(--sans);
  font-weight: 600;
  font-size: clamp(46px, 5.7vw, 84px);
  line-height: 0.96;
  letter-spacing: -0.04em;
  color: rgb(232, 239, 235);
`;

const WordAnd = styled.span`
  font-family: var(--serif);
  font-style: italic;
  font-weight: 400;
  font-size: clamp(26px, 2.9vw, 44px);
  line-height: 1;
  color: rgb(146, 160, 164);
`;

const CodeLineRow = styled.span`
  display: flex;
  align-items: center;
  gap: clamp(16px, 2vw, 28px);
  width: 100%;
`;

const WordCode = styled.span`
  font-family: var(--sans);
  font-weight: 700;
  font-size: clamp(46px, 5.7vw, 84px);
  line-height: 0.96;
  letter-spacing: -0.04em;
  color: rgb(232, 239, 235);
  white-space: nowrap;

  span.dot {
    color: var(--lime);
  }
`;

const CodeFadeRule = styled.span`
  flex: 1;
  max-width: clamp(110px, 18vw, 260px);
  height: 1.5px;
  margin-top: 0.24em;
  background: linear-gradient(
    90deg,
    rgba(181, 237, 104, 0.85),
    rgba(181, 237, 104, 0.12) 65%,
    transparent
  );

  @media (max-width: 480px) {
    max-width: 90px;
  }
`;

const EditorialSubRow = styled.div`
  width: 100%;
  display: flex;
  justify-content: flex-end;
  padding-top: clamp(8px, 1.4vh, 16px);

  @media (max-width: 760px) {
    justify-content: flex-start;
  }
`;

const SpecGroup = styled.div`
  display: grid;
  grid-template-columns: auto auto;
  align-items: start;

  @media (max-width: 760px) {
    width: 100%;
    grid-template-columns: 1fr 1fr;
    gap: 18px 24px;
    padding-top: 16px;
    border-top: 1px solid var(--stroke);
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

const SubSpec = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  text-align: ${({ $align }) => $align || "left"};
  padding-right: ${({ $divided }) => ($divided ? "clamp(24px, 3vw, 44px)" : "0")};
  padding-left: ${({ $divided }) => ($divided ? "0" : "clamp(24px, 3vw, 44px)")};
  border-right: ${({ $divided }) =>
    $divided ? "1px solid var(--stroke)" : "none"};

  span.label {
    font: 11px var(--mono);
    letter-spacing: 0.1em;
    color: var(--dim);
    text-transform: uppercase;
  }

  strong {
    color: rgb(222, 230, 226);
    font-size: 15px;
    font-weight: 500;
    letter-spacing: -0.01em;
  }

  small {
    color: var(--muted);
    font: 12px var(--mono);
  }

  a.brief-link {
    display: inline-flex;
    align-items: center;
    justify-content: ${({ $align }) =>
      $align === "right" ? "flex-end" : "flex-start"};
    gap: 8px;
    color: var(--lime);
    font: 500 15px/1.35 var(--sans);
    transition: opacity 0.16s ease, transform 0.16s ease;
  }

  a.brief-link:hover {
    opacity: 0.86;
    transform: translateX(2px);
  }

  @media (max-width: 760px) {
    text-align: left;
    padding-left: 0;
    padding-right: 0;
    border-right: none;

    a.brief-link {
      justify-content: flex-start;
    }
  }
`;

const BottomDock = styled.div`
  position: relative;
  z-index: 1;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const ContextStrip = styled.div`
  display: grid;
  grid-template-columns: 1.75fr 1fr 1fr 1fr;
  min-height: 108px;
  border: 1px solid var(--stroke);
  border-radius: 6px;
  overflow: hidden;
  backdrop-filter: blur(8px);
  background: linear-gradient(
    110deg,
    rgba(14, 25, 29, 0.88),
    rgba(10, 18, 24, 0.9)
  );

  @media (max-width: 1020px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const ActiveDeskCell = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 19px;
  border-right: 1px solid var(--stroke);
  overflow: hidden;

  &::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 3px;
    height: 100%;
    background: var(--lime);
    box-shadow: 0 0 14px rgba(181, 237, 104, 0.45);
  }

  @media (max-width: 1020px) {
    border-bottom: 1px solid var(--stroke);
  }

  @media (max-width: 600px) {
    border-right: 0;
  }
`;

const DeskIcon = styled.div`
  width: 38px;
  height: 38px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  color: var(--lime);
  background: rgba(181, 237, 104, 0.06);
  border: 1px solid rgba(181, 237, 104, 0.24);
`;

const DeskMain = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;

  span:first-child {
    font: 11px var(--mono);
    letter-spacing: 0.08em;
    color: var(--muted);
    text-transform: uppercase;
  }

  strong {
    color: var(--lime);
    font: 600 15px var(--mono);
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }

  span:last-child {
    color: rgb(167, 180, 178);
    font-size: 12px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;

    @media (max-width: 600px) {
      white-space: normal;
      overflow: visible;
    }
  }
`;

const MetricCell = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  padding: 15px 18px;
  border-right: 1px solid var(--stroke);

  &:last-child {
    border-right: 0;
  }

  span.label {
    font: 11px var(--mono);
    letter-spacing: 0.08em;
    color: var(--dim);
    text-transform: uppercase;
  }

  strong {
    font: 17px var(--mono);
    color: ${({ $accent }) => ($accent ? "var(--lime)" : "var(--text)")};
  }

  small {
    color: rgb(126, 141, 147);
    font-size: 12px;
  }

  @media (max-width: 1020px) {
    &:nth-child(2) {
      border-right: 0;
      border-bottom: 1px solid var(--stroke);
    }
    &:nth-child(3) {
      border-bottom: 0;
    }
  }

  @media (max-width: 600px) {
    border-right: 0;
    border-bottom: 1px solid var(--stroke);
    &:last-child {
      border-bottom: 0;
    }
  }
`;

const HeroStoryBar = styled(motion.div)`
  padding-top: 2px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  font: 11px var(--mono);
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: var(--dim);
`;

const StoryStatus = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--muted);

  i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--teal);
  }
`;

const ScrollCue = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--lime);
  transition: opacity 0.18s ease, transform 0.18s ease;

  &:hover {
    transform: translateY(1px);
  }
`;

const CueArrow = styled.span`
  display: inline-grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border: 1px solid rgba(181, 237, 104, 0.35);
  background: rgba(181, 237, 104, 0.06);
`;

const QuickChapters = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  a {
    color: var(--dim);
    transition: color 0.15s ease;
  }

  a:hover {
    color: var(--lime);
  }

  @media (max-width: 720px) {
    display: none;
  }
`;

const HeroDesk = () => {
  const profile = myData.biodata[0];
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const barOpacity = useTransform(scrollY, [0, 160], [1, 0.25]);
  const barY = useTransform(scrollY, [0, 160], [0, 8]);

  return (
    <HeroWrap id="top">
      <PlanetBackdrop aria-hidden="true">
        <svg
          viewBox="0 0 1440 886"
          fill="none"
          preserveAspectRatio="xMaxYMid slice"
        >
          <defs>
            {/* Outer atmospheric corona radiating into space around the lit upper-left limb */}
            <radialGradient
              id="planetCorona"
              cx="1040"
              cy="520"
              r="620"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#9ee86b" stopOpacity="0.24" />
              <stop offset="34%" stopColor="#55c6b1" stopOpacity="0.11" />
              <stop offset="68%" stopColor="#1b4d47" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#080d12" stopOpacity="0" />
            </radialGradient>

            {/* Planet body: deep obsidian sphere occluding the background grid */}
            <radialGradient
              id="planetBody"
              cx="1340"
              cy="920"
              r="780"
              fx="1020"
              fy="500"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#04080b" stopOpacity="0.99" />
              <stop offset="72%" stopColor="#060b10" stopOpacity="0.98" />
              <stop offset="92%" stopColor="#081116" stopOpacity="0.97" />
              <stop offset="100%" stopColor="#0c1c1e" stopOpacity="0.96" />
            </radialGradient>

            {/* Inner atmospheric scattering crescent localized near the 10:30 hotspot */}
            <radialGradient
              id="planetInnerMist"
              cx="880"
              cy="430"
              r="340"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#b5ed68" stopOpacity="0.09" />
              <stop offset="50%" stopColor="#55c6b1" stopOpacity="0.035" />
              <stop offset="100%" stopColor="#05090d" stopOpacity="0" />
            </radialGradient>

            {/* Crescent rim gradient peaking along 10-11 o'clock and fading cleanly before bottom */}
            <linearGradient
              id="planetRimGrad"
              x1="600"
              y1="780"
              x2="1440"
              y2="140"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#55c6b1" stopOpacity="0" />
              <stop offset="16%" stopColor="#6cd278" stopOpacity="0.34" />
              <stop offset="46%" stopColor="#d9ff96" stopOpacity="0.98" />
              <stop offset="68%" stopColor="#b5ed68" stopOpacity="0.62" />
              <stop offset="86%" stopColor="#55c6b1" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#55c6b1" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="planetBottomFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#080d12" stopOpacity="0" />
              <stop offset="74%" stopColor="#080d12" stopOpacity="0" />
              <stop offset="96%" stopColor="#080d12" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#080d12" stopOpacity="1" />
            </linearGradient>

            <clipPath id="planetDiskClip">
              <circle cx="1340" cy="920" r="780" />
            </clipPath>

            <filter
              id="planetOuterBloom"
              x="-25%"
              y="-25%"
              width="150%"
              height="150%"
            >
              <feGaussianBlur stdDeviation="34" />
            </filter>
            <filter
              id="planetRimBlur"
              x="-20%"
              y="-20%"
              width="140%"
              height="140%"
            >
              <feGaussianBlur stdDeviation="11" />
            </filter>
            <filter
              id="planetRimSharp"
              x="-20%"
              y="-20%"
              width="140%"
              height="140%"
            >
              <feGaussianBlur stdDeviation="2.2" />
            </filter>
          </defs>

          {/* Space ambient corona behind and around the upper-left limb */}
          <rect width="1440" height="886" fill="url(#planetCorona)" />

          {/* Wide soft atmospheric halo outside the sphere */}
          <circle
            cx="1340"
            cy="920"
            r="786"
            stroke="url(#planetRimGrad)"
            strokeWidth="44"
            opacity="0.36"
            filter="url(#planetOuterBloom)"
          />

          {/* Solid dark planet sphere occluding the background grid */}
          <circle cx="1340" cy="920" r="780" fill="url(#planetBody)" />

          {/* Subtle atmospheric scatter inside the lit upper-left edge of the sphere */}
          <g clipPath="url(#planetDiskClip)">
            <circle cx="890" cy="440" r="480" fill="url(#planetInnerMist)" />
          </g>

          {/* Soft glowing horizon rim */}
          <circle
            cx="1340"
            cy="920"
            r="780"
            stroke="url(#planetRimGrad)"
            strokeWidth="14"
            opacity="0.52"
            filter="url(#planetRimBlur)"
          />

          {/* Crisp luminous crescent edge */}
          <circle
            cx="1340"
            cy="920"
            r="780"
            stroke="url(#planetRimGrad)"
            strokeWidth="3.2"
            opacity="0.88"
            filter="url(#planetRimSharp)"
          />

          {/* Razor-sharp bright limb core */}
          <circle
            cx="1340"
            cy="920"
            r="780"
            stroke="url(#planetRimGrad)"
            strokeWidth="1.2"
            opacity="0.95"
          />

          {/* Seamless bottom fade into --night */}
          <rect width="1440" height="886" fill="url(#planetBottomFade)" />
        </svg>
      </PlanetBackdrop>

      <HeroStage>
        <Reveal>
          <TopMetaBar>
            <Eyebrow>
              <EyebrowLine aria-hidden="true" />
              <span>
                CH.00 // {profile.name} · {profile.role}
              </span>
            </Eyebrow>
            <TopRightMeta>
              <span className="dot" aria-hidden="true" />
              <span>{profile.location}</span>
            </TopRightMeta>
          </TopMetaBar>
        </Reveal>

        <DisplayZone>
          <Reveal delay={0.04}>
            <DisplayTitle>
              <WordConnect>
                {profile.headlinePrefix?.trim() || "Connecting"}
              </WordConnect>

              <WordSystems>
                Systems<span className="comma">,</span>
              </WordSystems>

              <TitleLineRow>
                <WordDesign>Design,</WordDesign>
                <WordAnd>and</WordAnd>
              </TitleLineRow>

              <CodeLineRow>
                <WordCode>
                  Code<span className="dot">.</span>
                </WordCode>
                <CodeFadeRule aria-hidden="true" />
              </CodeLineRow>
            </DisplayTitle>
          </Reveal>
        </DisplayZone>

        <Reveal delay={0.08}>
          <EditorialSubRow>
            <SpecGroup>
              <SubSpec $divided>
                <span className="label">CORE DISCIPLINES</span>
                <strong>IT Ops · Cloud · UI/UX · Web</strong>
                <small>Infrastructure to shipped interfaces</small>
              </SubSpec>

              <SubSpec $align="right">
                <span className="label">PORTFOLIO BRIEF</span>
                <a className="brief-link" href="#about">
                  <span>Read 01 About</span>
                  <span aria-hidden="true">→</span>
                </a>
                <small>4 chapters · 2018 – Present</small>
              </SubSpec>
            </SpecGroup>
          </EditorialSubRow>
        </Reveal>
      </HeroStage>

      <BottomDock>
        <Reveal delay={0.12}>
          <ContextStrip>
            <ActiveDeskCell>
              <DeskIcon aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20 6L9 17l-5-5"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="square"
                  />
                </svg>
              </DeskIcon>
              <DeskMain>
                <span>ACTIVE ASSIGNMENT · FULL-TIME</span>
                <strong>{profile.currentRole}</strong>
                <span>
                  {profile.currentCompany} · {profile.currentMode}
                </span>
              </DeskMain>
            </ActiveDeskCell>

            {myData.telemetry.map((item) => (
              <MetricCell key={item.label} $accent={item.accent}>
                <span className="label">{item.label}</span>
                <strong>{item.value}</strong>
                <small>{item.sub}</small>
              </MetricCell>
            ))}
          </ContextStrip>
        </Reveal>

        <HeroStoryBar
          style={
            prefersReducedMotion ? undefined : { opacity: barOpacity, y: barY }
          }
        >
          <StoryStatus>
            <i aria-hidden="true" />
            <span>CH.00 // PORTFOLIO OVERVIEW · 4 CHAPTERS</span>
          </StoryStatus>

          <ScrollCue href="#about">
            <span>SCROLL · CH.00 → CH.01</span>
            <CueArrow aria-hidden="true">↓</CueArrow>
          </ScrollCue>

          <QuickChapters aria-label="Jump to chapters">
            {myData.navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.index} {item.label}
              </a>
            ))}
          </QuickChapters>
        </HeroStoryBar>
      </BottomDock>
    </HeroWrap>
  );
};

export default HeroDesk;
