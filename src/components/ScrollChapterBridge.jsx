/* eslint-disable react/prop-types */
import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import styled from "styled-components";
import { pickLang } from "../utils/i18n";
import { EASE_INK, SCROLL_SPRING } from "../utils/motion";
import { DryBrushStroke } from "./InkSplashMarks";

const OpenerHeader = styled.header`
  position: relative;
  width: 100%;
  padding: clamp(20px, 4vh, 44px) 0 clamp(26px, 4.5vh, 48px);
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: clamp(24px, 3.6vh, 36px);
`;

const HandscrollDivider = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 16px;
`;

const BrushRuleWrap = styled(motion.div)`
  flex: 1;
  min-width: 48px;
  transform-origin: left center;
  color: var(--text-strong);
  display: flex;
  align-items: center;
`;

const SealChapterBox = styled(motion.div)`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 14px;
  border: 2px solid var(--cinnabar);
  outline: 1px solid rgba(var(--cinnabar-rgb), 0.36);
  outline-offset: 2px;
  background: var(--panel);
  box-shadow: var(--hard-shadow-sm);
  transform-origin: left center;
  transform: rotate(-1.2deg);
  font: 700 10.5px var(--mono);
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--cinnabar);
  white-space: nowrap;

  span.era {
    color: var(--text-soft);
    font-weight: 400;
  }

  @media (max-width: 520px) {
    font-size: 9.5px;
    padding: 4px 10px;
    letter-spacing: 0.1em;
  }
`;

const BridgeSpread = styled.div`
  position: relative;
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(260px, 0.85fr);
  gap: clamp(20px, 3.6vw, 56px);
  align-items: end;
  padding-bottom: clamp(22px, 3.4vh, 34px);

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    gap: 16px;
    align-items: start;
  }
`;

const BridgeDoubleRule = styled(motion.div)`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  transform-origin: left center;
  background: var(--stroke-strong);
  box-shadow: 0 3px 0 var(--night), 0 4px 0 var(--stroke);
  pointer-events: none;
`;

const TitleBlock = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  transform-origin: left bottom;
  gap: 10px;
  min-width: 0;
`;

const EyebrowTag = styled(motion.div)`
  display: inline-flex;
  align-items: center;
  justify-content: flex-start;
  gap: 10px;
  font: 700 10.5px var(--mono);
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted);

  span.num {
    color: var(--cinnabar);
  }
`;

const BigTitle = styled(motion.h2)`
  font-family: var(--serif);
  font-weight: 700;
  font-size: clamp(36px, 4.8vw, 64px);
  line-height: 0.98;
  letter-spacing: -0.02em;
  color: var(--text-strong);
  max-width: 18ch;

  em {
    font-style: italic;
    font-weight: 700;
    color: var(--cinnabar);
    padding: 0 0.06em;
  }
`;

const RightNotes = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 14px;
  text-align: right;

  @media (max-width: 860px) {
    align-items: flex-start;
    text-align: left;
  }
`;

const Caption = styled.p`
  font-size: 14px;
  line-height: 1.7;
  color: var(--text-soft);
  max-width: 44ch;

  @media (max-width: 860px) {
    max-width: 58ch;
  }
`;

const ScrollChapterBridge = ({
  bridge,
  lang = "en",
  index,
  eyebrow,
  title,
  rightSlot,
  revealed,
  onReachCenter,
  onResetReveal,
}) => {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [localRevealed, setLocalRevealed] = useState(
    Boolean(prefersReducedMotion || revealed)
  );
  const isRevealed = Boolean(prefersReducedMotion || revealed || localRevealed);

  const checkCenterArrival = useCallback(() => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const triggerTop = Math.min(
      116,
      Math.max(88, Math.round(window.innerHeight * 0.095))
    );
    const reachedBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 48;

    if (rect.top <= triggerTop || reachedBottom) {
      setLocalRevealed(true);
      onReachCenter?.();
    } else if (rect.top > window.innerHeight * 0.96) {
      setLocalRevealed(false);
      onResetReveal?.();
    }
  }, [onReachCenter, onResetReveal]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setLocalRevealed(true);
      onReachCenter?.();
      return undefined;
    }

    let frameId = 0;
    const scheduleCheck = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(() => {
          frameId = 0;
          checkCenterArrival();
        });
      }
    };

    checkCenterArrival();
    window.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck, { passive: true });
    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
    };
  }, [checkCenterArrival, prefersReducedMotion, onReachCenter]);

  const { scrollYProgress: enterRaw } = useScroll({
    target: ref,
    offset: ["start 94%", "start 32%"],
  });
  const { scrollYProgress: driftRaw } = useScroll({
    target: ref,
    offset: ["start 92%", "end 8%"],
  });

  const smoothEnter = useSpring(enterRaw, SCROLL_SPRING);
  const smoothDrift = useSpring(driftRaw, SCROLL_SPRING);

  const ruleScale = useTransform(smoothEnter, [0, 1], [0.04, 1]);
  const sealScale = useTransform(smoothEnter, [0, 1], [1.18, 1]);
  const sealOpacity = useTransform(smoothEnter, [0, 0.55], [0.22, 1]);
  const sealRotate = useTransform(smoothDrift, [0, 1], [-3.2, 1.4]);

  const eyebrowOpacity = useTransform(smoothEnter, [0, 0.65], [0.18, 1]);
  const eyebrowY = useTransform(smoothEnter, [0, 1], [16, 0]);

  const titleScale = useTransform(smoothEnter, [0, 1], [0.88, 1]);
  const titleEnterY = useTransform(smoothEnter, [0, 1], [52, 0]);
  const titleDriftY = useTransform(smoothDrift, [0, 1], [0, -8]);
  const titleY = useTransform(
    [titleEnterY, titleDriftY],
    ([enterVal, driftVal]) => enterVal + driftVal
  );
  const titleOpacity = useTransform(smoothEnter, [0, 0.55], [0.18, 1]);
  const titleClip = useTransform(
    smoothEnter,
    [0, 0.88],
    ["inset(0 0 88% 0)", "inset(0 0 0% 0)"]
  );

  if (!bridge) return null;

  return (
    <OpenerHeader ref={ref}>
      <HandscrollDivider>
        <SealChapterBox
          style={
            prefersReducedMotion
              ? undefined
              : {
                  scale: sealScale,
                  opacity: sealOpacity,
                  rotate: sealRotate,
                }
          }
        >
          <span>{bridge.chapter}</span>
          <span aria-hidden="true">·</span>
          <span className="era">{pickLang(bridge.era, lang)}</span>
        </SealChapterBox>
        <BrushRuleWrap
          aria-hidden="true"
          style={prefersReducedMotion ? undefined : { scaleX: ruleScale }}
        >
          <DryBrushStroke height={18} />
        </BrushRuleWrap>
      </HandscrollDivider>

      <BridgeSpread>
        <TitleBlock
          style={prefersReducedMotion ? undefined : { scale: titleScale }}
        >
          <EyebrowTag
            style={
              prefersReducedMotion
                ? undefined
                : { opacity: eyebrowOpacity, y: eyebrowY }
            }
          >
            <span className="num">[{index}]</span>
            <span aria-hidden="true">/</span>
            <span>{eyebrow || title}</span>
          </EyebrowTag>
          <BigTitle
            style={
              prefersReducedMotion
                ? undefined
                : { y: titleY, opacity: titleOpacity, clipPath: titleClip }
            }
          >
            {pickLang(bridge.titlePrefix, lang)}
            <em>{pickLang(bridge.titleAccent, lang)}</em>
            {pickLang(bridge.titleSuffix, lang)}
          </BigTitle>
        </TitleBlock>

        <RightNotes
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={
            prefersReducedMotion || isRevealed
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 18 }
          }
          transition={{ duration: 0.46, ease: EASE_INK }}
        >
          <Caption>{pickLang(bridge.caption, lang)}</Caption>
          {rightSlot}
        </RightNotes>
        <BridgeDoubleRule
          aria-hidden="true"
          style={prefersReducedMotion ? undefined : { scaleX: ruleScale }}
        />
      </BridgeSpread>
    </OpenerHeader>
  );
};

export default ScrollChapterBridge;
