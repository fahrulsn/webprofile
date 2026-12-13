/* eslint-disable react/prop-types */
import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import styled, { keyframes } from "styled-components";
import { myData } from "../assets/data";
import { Reveal } from "../utils/Reveal";
import { pickLang } from "../utils/i18n";

const spinSlow = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const HeroWrap = styled.section`
  position: relative;
  min-height: calc(100vh - 74px);
  min-height: calc(100svh - 74px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: clamp(18px, 2.8vh, 32px);
  padding: clamp(22px, 3vh, 34px) 0 clamp(32px, 4.5vh, 56px);

  @media (max-width: 700px) {
    min-height: auto;
    gap: 14px;
    padding: 10px 0 24px;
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

  @media (max-width: 700px) {
    gap: 12px;
  }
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

  @media (max-width: 600px) {
    gap: 6px 12px;
    padding-bottom: 10px;
  }
`;

const Eyebrow = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--muted);
  font: 11px var(--mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;

  @media (max-width: 600px) {
    font-size: 10px;
    letter-spacing: 0.1em;
    gap: 8px;
  }
`;

const EyebrowLine = styled.span`
  width: 22px;
  height: 1px;
  background: var(--lime);
  box-shadow: 0 0 8px rgba(var(--gold-rgb), 0.55);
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
    box-shadow: 0 0 8px rgba(var(--teal-rgb), 0.55);
  }

  @media (max-width: 600px) {
    font-size: 10px;
    letter-spacing: 0.08em;
    gap: 7px;
  }
`;

const DisplayZone = styled.div`
  flex: 1;
  width: 100%;
  min-width: 0;
  display: grid;
  grid-template-columns: minmax(0, 1.28fr) minmax(300px, 0.82fr);
  align-items: center;
  gap: clamp(24px, 4vw, 56px);
  padding-top: clamp(8px, 2vh, 20px);

  @media (max-width: 1040px) {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  @media (max-width: 700px) {
    gap: 14px;
    padding-top: 2px;
  }
`;

const DisplayTitle = styled(motion.h1)`
  max-width: 860px;
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: clamp(4px, 0.7vh, 10px);
`;

const TitleLineMotion = styled(motion.span)`
  display: block;
  width: 100%;
`;

const WordConnect = styled(motion.span)`
  display: block;
  font-family: var(--sans);
  font-weight: 400;
  font-size: clamp(12.5px, 1.35vw, 20px);
  line-height: 1.2;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--text-soft);
  margin-bottom: clamp(4px, 0.8vh, 10px);
`;

const WordSystems = styled(motion.span)`
  display: inline-block;
  font-family: var(--serif);
  font-style: italic;
  font-weight: 400;
  font-size: clamp(48px, 13.5vw, 118px);
  line-height: 0.94;
  letter-spacing: -0.03em;
  color: var(--lime);
  text-shadow: var(--title-glow);

  span.comma {
    color: var(--muted);
    font-style: normal;
  }

  @media (min-width: 701px) {
    font-size: clamp(56px, 7.2vw, 118px);
  }
`;

const TitleLineRow = styled(motion.span)`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0 clamp(12px, 1.5vw, 24px);
`;

const WordDesign = styled.span`
  font-family: var(--sans);
  font-weight: 600;
  font-size: clamp(44px, 12.6vw, 110px);
  line-height: 0.94;
  letter-spacing: -0.04em;
  color: var(--text-strong);

  @media (min-width: 701px) {
    font-size: clamp(52px, 6.8vw, 110px);
  }
`;

const WordAnd = styled.span`
  font-family: var(--serif);
  font-style: italic;
  font-weight: 400;
  font-size: clamp(24px, 6.2vw, 52px);
  line-height: 1;
  color: var(--muted);

  @media (min-width: 701px) {
    font-size: clamp(28px, 3.4vw, 52px);
  }
`;

const CodeLineRow = styled(motion.span)`
  display: flex;
  align-items: center;
  gap: clamp(16px, 2.2vw, 32px);
  width: 100%;
`;

const WordCode = styled.span`
  font-family: var(--sans);
  font-weight: 700;
  font-size: clamp(44px, 12.6vw, 110px);
  line-height: 0.94;
  letter-spacing: -0.04em;
  color: var(--text-strong);
  white-space: nowrap;

  span.dot {
    color: var(--lime);
  }

  @media (min-width: 701px) {
    font-size: clamp(52px, 6.8vw, 110px);
  }
`;

const CodeFadeRule = styled(motion.span)`
  flex: 1;
  max-width: clamp(110px, 18vw, 280px);
  height: 1.5px;
  margin-top: 0.24em;
  transform-origin: left center;
  background: linear-gradient(
    90deg,
    rgba(var(--gold-rgb), 0.85),
    rgba(var(--gold-rgb), 0.12) 65%,
    transparent
  );

  @media (max-width: 480px) {
    max-width: 90px;
  }
`;

const InteractiveCol = styled.div`
  position: relative;
  min-width: 0;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 16px;
  perspective: 1000px;

  @media (max-width: 1040px) {
    align-items: stretch;
  }

  @media (max-width: 700px) {
    gap: 8px;
  }
`;

const MobileDeckBar = styled.div`
  display: none;

  @media (max-width: 700px) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }
`;

const MobileDeckHint = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font: 10px var(--mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--dim);

  i {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--teal);
    box-shadow: 0 0 7px rgba(var(--teal-rgb), 0.7);
  }
`;

const MobileDeckPills = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px;
  border-radius: 999px;
  border: 1px solid var(--stroke);
  background: var(--surface-strip);
`;

const MobileDeckPill = styled.button`
  border: 0;
  border-radius: 999px;
  padding: 4px 10px;
  font: 600 10px var(--mono);
  letter-spacing: 0.08em;
  cursor: pointer;
  color: ${({ $active }) => ($active ? "var(--accent-ink)" : "var(--dim)")};
  background: ${({ $active }) => ($active ? "var(--lime)" : "transparent")};
  transition: background-color 0.18s ease, color 0.18s ease;
`;

const StampBadge = styled.div`
  position: relative;
  width: 92px;
  height: 92px;
  display: grid;
  place-items: center;
  color: var(--muted);
  user-select: none;

  svg.ring {
    width: 100%;
    height: 100%;
    animation: ${spinSlow} 26s linear infinite;
  }

  span.center {
    position: absolute;
    font: 500 italic 17px/1 var(--serif);
    color: var(--lime);
  }

  @media (prefers-reduced-motion: reduce) {
    svg.ring {
      animation: none;
    }
  }

  @media (max-width: 1040px) {
    display: none;
  }
`;

const DeckWrap = styled(motion.div)`
  width: 100%;
  max-width: 420px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transform-style: preserve-3d;

  @media (max-width: 1040px) {
    max-width: 100%;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
  }

  @media (max-width: 700px) {
    display: flex;
    flex-direction: row;
    gap: 10px;
    overflow-x: auto;
    scroll-snap-type: x proximity;
    scroll-padding-left: 2px;
    -webkit-overflow-scrolling: touch;
    padding: 2px 2px 4px;
    transform-style: flat;
    transform: none !important;
    scrollbar-width: none;
    -ms-overflow-style: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

const DeckCard = styled(motion.a)`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 15px 17px;
  border-radius: 12px;
  border: 1px solid
    ${({ $active }) =>
      $active ? "rgba(var(--gold-rgb), 0.48)" : "var(--nav-border)"};
  background: var(--nav-bg);
  backdrop-filter: blur(12px) saturate(140%);
  -webkit-backdrop-filter: blur(12px) saturate(140%);
  box-shadow: ${({ $active }) =>
    $active
      ? "0 16px 34px rgba(var(--gold-rgb), 0.14), var(--nav-shadow)"
      : "var(--nav-shadow)"};
  transform: ${({ $tilt, $active }) =>
    `rotate(${$active ? 0 : $tilt}deg)`};
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.2s ease, box-shadow 0.24s ease;
  z-index: ${({ $active }) => ($active ? 3 : 1)};

  &:hover {
    transform: rotate(0deg) translateY(-3px);
    border-color: rgba(var(--gold-rgb), 0.52);
  }

  @media (max-width: 1040px) {
    transform: none;
    &:hover {
      transform: translateY(-2px);
    }
  }

  @media (max-width: 700px) {
    flex: 0 0 83%;
    min-width: 0;
    scroll-snap-align: start;
    padding: 13px 15px;
    gap: 5px;
    border-color: ${({ $mobileActive }) =>
      $mobileActive ? "rgba(var(--gold-rgb), 0.52)" : "var(--nav-border)"};
    background: ${({ $mobileActive }) =>
      $mobileActive
        ? "linear-gradient(135deg, rgba(var(--gold-rgb), 0.08), transparent 58%), var(--nav-bg)"
        : "var(--nav-bg)"};
    box-shadow: ${({ $mobileActive }) =>
      $mobileActive
        ? "0 10px 24px rgba(var(--gold-rgb), 0.12), var(--nav-shadow)"
        : "var(--nav-shadow)"};
  }
`;

const CardTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font: 10.5px var(--mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;

  span.code {
    color: var(--teal);
    white-space: nowrap;
  }

  span.meta {
    color: var(--lime);
    white-space: nowrap;
  }

  @media (max-width: 700px) {
    font-size: 9.5px;
    letter-spacing: 0.06em;
    gap: 6px;
  }
`;

const CardTitleRow = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;

  strong {
    font: 600 16px/1.25 var(--sans);
    letter-spacing: -0.02em;
    color: var(--text-strong);
  }

  span.arrow {
    font: 12px var(--mono);
    color: var(--muted);
    transition: transform 0.18s ease, color 0.18s ease;
  }

  ${DeckCard}:hover & span.arrow {
    color: var(--lime);
    transform: translate(2px, -2px);
  }
`;

const CardNote = styled.p`
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--muted);

  @media (max-width: 700px) {
    font-size: 12px;
    line-height: 1.45;
  }
`;

const EditorialSubRow = styled(motion.div)`
  width: 100%;
  display: flex;
  justify-content: flex-end;
  padding-top: clamp(8px, 1.4vh, 16px);

  @media (max-width: 760px) {
    justify-content: flex-start;
    padding-top: 2px;
  }
`;

const SpecGroup = styled.div`
  display: grid;
  grid-template-columns: auto auto;
  align-items: start;

  @media (max-width: 760px) {
    width: 100%;
    grid-template-columns: 1.25fr 0.95fr;
    gap: 14px;
    padding-top: 14px;
    border-top: 1px solid var(--stroke);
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
    color: var(--text-strong);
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
    padding-right: ${({ $divided }) => ($divided ? "12px" : "0")};
    border-right: ${({ $divided }) =>
      $divided ? "1px solid var(--stroke)" : "none"};

    span.label {
      font-size: 10px;
    }

    strong,
    a.brief-link {
      font-size: 13.5px;
      justify-content: flex-start;
    }

    small {
      font-size: 11px;
      line-height: 1.4;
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

const ContextStrip = styled(motion.div)`
  display: grid;
  grid-template-columns: 1.75fr 1fr 1fr 1fr;
  min-height: 108px;
  border: 1px solid var(--stroke);
  border-radius: 10px;
  overflow: hidden;
  background: var(--surface-strip);

  @media (max-width: 1020px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 600px) {
    min-height: 0;
    grid-template-columns: repeat(2, minmax(0, 1fr));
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
    box-shadow: 0 0 14px rgba(var(--gold-rgb), 0.45);
  }

  @media (max-width: 1020px) {
    border-bottom: 1px solid var(--stroke);
  }

  @media (max-width: 600px) {
    grid-column: 1 / -1;
    border-right: 0;
    padding: 13px 15px;
    gap: 12px;
  }
`;

const DeskIcon = styled.div`
  width: 38px;
  height: 38px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: 8px;
  color: var(--lime);
  background: rgba(var(--gold-rgb), 0.08);
  border: 1px solid rgba(var(--gold-rgb), 0.24);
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
    color: var(--text-soft);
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
    color: var(--dim);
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
    padding: 12px 14px;
    gap: 4px;

    span.label {
      font-size: 10px;
    }

    strong {
      font-size: 14.5px;
    }

    small {
      font-size: 11px;
      line-height: 1.35;
    }

    &:nth-child(2) {
      border-right: 1px solid var(--stroke);
      border-bottom: 1px solid var(--stroke);
    }

    &:nth-child(3) {
      border-right: 0;
      border-bottom: 1px solid var(--stroke);
    }

    &:last-child {
      grid-column: 1 / -1;
      border-right: 0;
      border-bottom: 0;
      display: grid;
      grid-template-columns: 1fr auto;
      grid-template-areas:
        "label value"
        "sub value";
      align-items: center;
      gap: 2px 10px;
      padding: 11px 15px;

      span.label {
        grid-area: label;
      }

      small {
        grid-area: sub;
      }

      strong {
        grid-area: value;
        font-size: 13.5px;
        text-align: right;
      }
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
  border-radius: 6px;
  border: 1px solid rgba(var(--gold-rgb), 0.35);
  background: rgba(var(--gold-rgb), 0.06);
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

const HeroDesk = ({ lang = "en" }) => {
  const heroRef = useRef(null);
  const deckRef = useRef(null);
  const scrollTargetRef = useRef(null);
  const scrollTimerRef = useRef(null);
  const [focusedCard, setFocusedCard] = useState("cloud");
  const [mobileActiveIdx, setMobileActiveIdx] = useState(0);
  const profile = myData.biodata[0];
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Subtle 3D tilt for the hero interactive card deck.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 180,
    damping: 24,
  });
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [5, -5]), {
    stiffness: 180,
    damping: 24,
  });

  const handleDeckPointer = (ev) => {
    if (prefersReducedMotion || window.innerWidth <= 1040) return;
    const rect = ev.currentTarget.getBoundingClientRect();
    pointerX.set((ev.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((ev.clientY - rect.top) / rect.height - 0.5);
  };

  const resetDeckPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleMobileDeckScroll = () => {
    if (scrollTargetRef.current !== null) return;
    const deckEl = deckRef.current;
    if (!deckEl || window.innerWidth > 700) return;
    const children = Array.from(deckEl.children);
    if (!children.length) return;
    const deckLeft = deckEl.getBoundingClientRect().left;
    let closestIdx = 0;
    let minDiff = Infinity;
    children.forEach((child, idx) => {
      const diff = Math.abs(child.getBoundingClientRect().left - deckLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });
    if (closestIdx !== mobileActiveIdx) {
      setMobileActiveIdx(closestIdx);
    }
  };

  const handleSelectMobileCard = (idx) => {
    setMobileActiveIdx(idx);
    setFocusedCard(myData.heroDeck[idx].id);
    scrollTargetRef.current = idx;
    window.clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = window.setTimeout(() => {
      scrollTargetRef.current = null;
    }, 520);
    window.requestAnimationFrame(() => {
      const deckEl = deckRef.current;
      const targetCard = deckEl?.children?.[idx];
      if (!deckEl || !targetCard) return;
      const targetLeft =
        targetCard.getBoundingClientRect().left -
        deckEl.getBoundingClientRect().left +
        deckEl.scrollLeft;
      deckEl.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    });
  };

  const barOpacity = useTransform(scrollY, [0, 160], [1, 0.25]);
  const barY = useTransform(scrollY, [0, 160], [0, 8]);
  const titleY = useTransform(scrollYProgress, [0, 0.85], [0, -24]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);
  const systemsX = useTransform(scrollYProgress, [0, 0.85], [0, -24]);
  const designX = useTransform(scrollYProgress, [0, 0.85], [0, 18]);
  const codeX = useTransform(scrollYProgress, [0, 0.85], [0, -16]);
  const subY = useTransform(scrollYProgress, [0, 0.85], [0, -14]);
  const subOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.3]);
  const stripY = useTransform(scrollYProgress, [0, 0.9], [0, -10]);
  const stripOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.4]);

  const enterLine = (delay) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.56, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <HeroWrap id="top" ref={heroRef}>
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
          <DisplayTitle
            style={
              prefersReducedMotion
                ? undefined
                : { y: titleY, opacity: titleOpacity }
            }
          >
            <TitleLineMotion {...enterLine(0.04)}>
              <WordConnect>
                {pickLang(profile.headlinePrefix, lang).trim()}
              </WordConnect>
            </TitleLineMotion>

            <TitleLineMotion {...enterLine(0.11)}>
              <WordSystems
                style={prefersReducedMotion ? undefined : { x: systemsX }}
              >
                {lang === "id" ? "Sistem" : "Systems"}
                <span className="comma">,</span>
              </WordSystems>
            </TitleLineMotion>

            <TitleLineMotion {...enterLine(0.18)}>
              <TitleLineRow
                style={prefersReducedMotion ? undefined : { x: designX }}
              >
                <WordDesign>{lang === "id" ? "Desain," : "Design,"}</WordDesign>
                <WordAnd>{lang === "id" ? "dan" : "and"}</WordAnd>
              </TitleLineRow>
            </TitleLineMotion>

            <TitleLineMotion {...enterLine(0.25)}>
              <CodeLineRow
                style={prefersReducedMotion ? undefined : { x: codeX }}
              >
                <WordCode>
                  {lang === "id" ? "Kode" : "Code"}
                  <span className="dot">.</span>
                </WordCode>
                <CodeFadeRule
                  aria-hidden="true"
                  initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { scaleX: 1, opacity: 1 }
                  }
                  transition={{
                    duration: 0.65,
                    delay: 0.34,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              </CodeLineRow>
            </TitleLineMotion>
          </DisplayTitle>

          <InteractiveCol
            onPointerMove={handleDeckPointer}
            onPointerLeave={resetDeckPointer}
          >
            <StampBadge aria-hidden="true">
              <svg className="ring" viewBox="0 0 120 120">
                <defs>
                  <path
                    id="heroStampCircle"
                    d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                  />
                </defs>
                <circle
                  cx="60"
                  cy="60"
                  r="56"
                  fill="none"
                  stroke="var(--stroke)"
                  strokeDasharray="2 4"
                />
                <text
                  fill="currentColor"
                  fontSize="8.5"
                  fontFamily="IBM Plex Mono, monospace"
                  letterSpacing="2.4"
                >
                  <textPath href="#heroStampCircle">
                    SURABAYA · EAST JAVA · IT GENERALIST ·
                  </textPath>
                </text>
              </svg>
              <span className="center">FS</span>
            </StampBadge>

            <MobileDeckBar>
              <MobileDeckHint>
                <i aria-hidden="true" />
                <span>
                  {lang === "id"
                    ? "01–03 // GESER KARTU"
                    : "01–03 // SWIPE HIGHLIGHTS"}
                </span>
              </MobileDeckHint>
              <MobileDeckPills
                role="group"
                aria-label={
                  lang === "id"
                    ? "Pilih kartu sorotan"
                    : "Select highlight card"
                }
              >
                {myData.heroDeck.map((card, idx) => (
                  <MobileDeckPill
                    key={card.id}
                    type="button"
                    $active={mobileActiveIdx === idx}
                    aria-pressed={mobileActiveIdx === idx}
                    onClick={() => handleSelectMobileCard(idx)}
                  >
                    {`0${idx + 1}`}
                  </MobileDeckPill>
                ))}
              </MobileDeckPills>
            </MobileDeckBar>

            <DeckWrap
              ref={deckRef}
              onScroll={handleMobileDeckScroll}
              aria-label={
                lang === "id" ? "Sorotan disiplin inti" : "Core discipline highlights"
              }
              style={
                prefersReducedMotion
                  ? undefined
                  : { rotateX, rotateY }
              }
            >
              {myData.heroDeck.map((card, idx) => {
                const isActive = focusedCard === card.id;
                return (
                  <DeckCard
                    key={card.id}
                    href={card.href}
                    $tilt={card.tilt}
                    $active={isActive}
                    $mobileActive={mobileActiveIdx === idx}
                    onMouseEnter={() => setFocusedCard(card.id)}
                    onFocus={() => setFocusedCard(card.id)}
                  >
                    <CardTop>
                      <span className="code">{card.code}</span>
                      <span className="meta">{card.meta}</span>
                    </CardTop>
                    <CardTitleRow>
                      <strong>{pickLang(card.title, lang)}</strong>
                      <span className="arrow" aria-hidden="true">
                        ↗
                      </span>
                    </CardTitleRow>
                    <CardNote>{pickLang(card.note, lang)}</CardNote>
                  </DeckCard>
                );
              })}
            </DeckWrap>
          </InteractiveCol>
        </DisplayZone>

        <Reveal delay={0.08}>
          <EditorialSubRow
            style={
              prefersReducedMotion
                ? undefined
                : { y: subY, opacity: subOpacity }
            }
          >
            <SpecGroup>
              <SubSpec $divided>
                <span className="label">
                  {lang === "id" ? "DISIPLIN INTI" : "CORE DISCIPLINES"}
                </span>
                <strong>IT Ops · Cloud · UI/UX · Web</strong>
                <small>
                  {lang === "id"
                    ? "Dari infrastruktur hingga antarmuka rilis"
                    : "Infrastructure to shipped interfaces"}
                </small>
              </SubSpec>

              <SubSpec $align="right">
                <span className="label">
                  {lang === "id" ? "RINGKASAN PORTOFOLIO" : "PORTFOLIO BRIEF"}
                </span>
                <a className="brief-link" href="#about">
                  <span>
                    {lang === "id" ? "Baca 01 Tentang" : "Read 01 About"}
                  </span>
                  <span aria-hidden="true">→</span>
                </a>
                <small>
                  {lang === "id"
                    ? "4 bab · 2018 – Sekarang"
                    : "4 chapters · 2018 – Present"}
                </small>
              </SubSpec>
            </SpecGroup>
          </EditorialSubRow>
        </Reveal>
      </HeroStage>

      <BottomDock>
        <Reveal delay={0.12}>
          <ContextStrip
            style={
              prefersReducedMotion
                ? undefined
                : { y: stripY, opacity: stripOpacity }
            }
          >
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
                <span>
                  {lang === "id"
                    ? "PERAN AKTIF · PENUH WAKTU"
                    : "ACTIVE ASSIGNMENT · FULL-TIME"}
                </span>
                <strong>{profile.currentRole}</strong>
                <span>
                  {profile.currentCompany} · {pickLang(profile.currentMode, lang)}
                </span>
              </DeskMain>
            </ActiveDeskCell>

            {myData.telemetry.map((item) => (
              <MetricCell key={pickLang(item.label, "en")} $accent={item.accent}>
                <span className="label">{pickLang(item.label, lang)}</span>
                <strong>{pickLang(item.value, lang)}</strong>
                <small>{pickLang(item.sub, lang)}</small>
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
            <span>
              {lang === "id"
                ? "CH.00 // RINGKASAN PORTOFOLIO · 4 BAB"
                : "CH.00 // PORTFOLIO OVERVIEW · 4 CHAPTERS"}
            </span>
          </StoryStatus>

          <ScrollCue href="#about">
            <span>SCROLL · CH.00 → CH.01</span>
            <CueArrow aria-hidden="true">↓</CueArrow>
          </ScrollCue>

          <QuickChapters aria-label="Jump to chapters">
            {myData.navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.index} {pickLang(item.label, lang)}
              </a>
            ))}
          </QuickChapters>
        </HeroStoryBar>
      </BottomDock>
    </HeroWrap>
  );
};

export default HeroDesk;
