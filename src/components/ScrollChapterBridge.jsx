/* eslint-disable react/prop-types */
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import styled from "styled-components";

const BridgeWrap = styled.div`
  position: relative;
  width: 100%;
  padding: clamp(44px, 6vh, 68px) 0;
`;

const BridgeLink = styled(motion.a)`
  position: relative;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: clamp(18px, 2.6vh, 28px);
  padding: 6px 0;

  &:focus-visible {
    outline: 2px solid var(--lime);
    outline-offset: 10px;
  }
`;

const TopRule = styled(motion.div)`
  width: 100%;
  height: 1px;
  transform-origin: left center;
  background: linear-gradient(
    90deg,
    rgba(181, 237, 104, 0.42),
    rgba(85, 198, 177, 0.25) 38%,
    var(--stroke) 72%,
    transparent
  );
`;

const BridgeMeta = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px 20px;
  flex-wrap: wrap;
  font: 11px var(--mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;

const MetaLeft = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
`;

const ChapterKicker = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--lime);

  i {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--lime);
    box-shadow: 0 0 8px rgba(181, 237, 104, 0.75);
  }
`;

const MetaSlash = styled.span`
  color: var(--dim);
`;

const EraText = styled.span`
  color: var(--teal);
`;

const MetricText = styled.span`
  color: var(--dim);
`;

const BridgeGrid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(260px, 0.85fr);
  gap: clamp(24px, 4vw, 64px);
  align-items: end;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    gap: 18px;
  }
`;

const TypoStack = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: clamp(4px, 0.7vh, 10px);
  min-width: 0;
`;

const PrefixLine = styled(motion.span)`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-family: var(--sans);
  font-weight: 400;
  font-size: clamp(11px, 1.05vw, 15px);
  line-height: 1.25;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: rgb(168, 182, 185);

  &::before {
    content: "";
    width: 18px;
    height: 1px;
    background: rgba(85, 198, 177, 0.7);
  }
`;

const AccentRow = styled(motion.div)`
  width: 100%;
  display: flex;
  align-items: center;
  gap: clamp(14px, 2vw, 28px);
`;

const AccentWord = styled.span`
  display: inline-block;
  padding-left: 0.06em;
  font-family: var(--serif);
  font-style: italic;
  font-weight: 400;
  font-size: clamp(42px, 5.2vw, 76px);
  line-height: 0.96;
  letter-spacing: -0.03em;
  color: var(--lime);
  text-shadow: 0 0 34px rgba(181, 237, 104, 0.16);
  transition: text-shadow 0.2s ease, transform 0.2s ease;

  ${BridgeLink}:hover & {
    text-shadow: 0 0 42px rgba(181, 237, 104, 0.28);
  }
`;

const AccentRule = styled(motion.span)`
  flex: 1;
  max-width: clamp(90px, 16vw, 240px);
  height: 1px;
  margin-top: 0.2em;
  transform-origin: left center;
  background: linear-gradient(
    90deg,
    rgba(181, 237, 104, 0.75),
    rgba(85, 198, 177, 0.2) 60%,
    transparent
  );

  @media (max-width: 520px) {
    max-width: 84px;
  }
`;

const SuffixLine = styled(motion.span)`
  padding-left: clamp(0px, 3vw, 48px);
  font-family: var(--sans);
  font-weight: 600;
  font-size: clamp(26px, 3.3vw, 48px);
  line-height: 1.06;
  letter-spacing: -0.035em;
  color: rgb(228, 236, 233);
  transition: color 0.18s ease;

  ${BridgeLink}:hover & {
    color: rgb(244, 249, 247);
  }

  @media (max-width: 860px) {
    padding-left: 0;
  }
`;

const AsideColumn = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  text-align: right;
  gap: 12px;

  @media (max-width: 860px) {
    align-items: flex-start;
    text-align: left;
    gap: 10px;
  }
`;

const GhostChapter = styled.span`
  font-family: var(--serif);
  font-style: italic;
  font-weight: 400;
  font-size: clamp(54px, 6vw, 88px);
  line-height: 0.84;
  letter-spacing: -0.04em;
  color: transparent;
  -webkit-text-stroke: 1px rgba(157, 178, 183, 0.2);
  user-select: none;
  transition: -webkit-text-stroke-color 0.2s ease;

  ${BridgeLink}:hover & {
    -webkit-text-stroke-color: rgba(181, 237, 104, 0.42);
  }

  @media (max-width: 860px) {
    display: none;
  }
`;

const BridgeCaption = styled.p`
  max-width: 44ch;
  color: rgb(156, 171, 175);
  font-size: 13.5px;
  line-height: 1.6;

  @media (max-width: 860px) {
    max-width: 58ch;
  }
`;

const NextCue = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--muted);
  font: 11px var(--mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  transition: color 0.18s ease, transform 0.18s ease;

  ${BridgeLink}:hover & {
    color: var(--lime);
    transform: translateY(2px);
  }
`;

const ScrollChapterBridge = ({ bridge }) => {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "end 12%"],
  });

  const ruleScale = useTransform(scrollYProgress, [0.05, 0.52], [0.08, 1]);
  const accentRuleScale = useTransform(scrollYProgress, [0.14, 0.62], [0.15, 1]);
  const contentOpacity = useTransform(
    scrollYProgress,
    [0.04, 0.28, 0.82, 1],
    [0.25, 1, 1, 0.45]
  );
  const contentY = useTransform(scrollYProgress, [0.04, 0.36, 0.92], [22, 0, -10]);
  const prefixX = useTransform(scrollYProgress, [0.08, 0.42], [-14, 0]);
  const accentX = useTransform(scrollYProgress, [0.12, 0.48], [-22, 0]);
  const suffixX = useTransform(scrollYProgress, [0.16, 0.54], [18, 0]);
  const asideY = useTransform(scrollYProgress, [0.16, 0.56], [16, 0]);

  const chapterNum = (bridge.targetLabel || "").split(" ")[0] || "";

  return (
    <BridgeWrap ref={ref} aria-label={`${bridge.chapter} transition`}>
      <BridgeLink
        href={bridge.targetHref}
        style={
          prefersReducedMotion
            ? undefined
            : { opacity: contentOpacity, y: contentY }
        }
      >
        <TopRule
          aria-hidden="true"
          style={prefersReducedMotion ? undefined : { scaleX: ruleScale }}
        />

        <BridgeMeta>
          <MetaLeft>
            <ChapterKicker>
              <i aria-hidden="true" />
              <span>{bridge.chapter}</span>
            </ChapterKicker>
            <MetaSlash aria-hidden="true">/</MetaSlash>
            <EraText>{bridge.era}</EraText>
          </MetaLeft>
          <MetricText>{bridge.metric}</MetricText>
        </BridgeMeta>

        <BridgeGrid>
          <TypoStack>
            <PrefixLine style={prefersReducedMotion ? undefined : { x: prefixX }}>
              {bridge.titlePrefix.trim()}
            </PrefixLine>

            <AccentRow style={prefersReducedMotion ? undefined : { x: accentX }}>
              <AccentWord>{bridge.titleAccent}</AccentWord>
              <AccentRule
                aria-hidden="true"
                style={
                  prefersReducedMotion ? undefined : { scaleX: accentRuleScale }
                }
              />
            </AccentRow>

            <SuffixLine style={prefersReducedMotion ? undefined : { x: suffixX }}>
              {bridge.titleSuffix.trim()}
            </SuffixLine>
          </TypoStack>

          <AsideColumn style={prefersReducedMotion ? undefined : { y: asideY }}>
            {chapterNum ? (
              <GhostChapter aria-hidden="true">{chapterNum}</GhostChapter>
            ) : null}
            <BridgeCaption>{bridge.caption}</BridgeCaption>
            <NextCue>Next · {bridge.targetLabel} ↓</NextCue>
          </AsideColumn>
        </BridgeGrid>
      </BridgeLink>
    </BridgeWrap>
  );
};

export default ScrollChapterBridge;
