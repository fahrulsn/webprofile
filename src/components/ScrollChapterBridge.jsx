/* eslint-disable react/prop-types */
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import styled from "styled-components";
import { pickLang } from "../utils/i18n";

const OpenerHeader = styled.header`
  position: relative;
  width: 100%;
  display: flex;
  flex-direction: column;
`;

const TopRule = styled(motion.div)`
  width: 100%;
  height: 1px;
  transform-origin: left center;
  background: linear-gradient(
    90deg,
    rgba(var(--gold-rgb), 0.44),
    rgba(var(--teal-rgb), 0.26) 38%,
    var(--stroke) 74%,
    transparent
  );
`;

const BridgeBody = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: clamp(18px, 2.6vh, 28px);
  padding: clamp(32px, 4.5vh, 52px) 0 clamp(20px, 3vh, 34px);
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
    box-shadow: 0 0 8px rgba(var(--gold-rgb), 0.75);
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
  gap: clamp(20px, 3.6vw, 56px);
  align-items: end;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    gap: 14px;
  }
`;

const TypoStack = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: clamp(3px, 0.55vh, 8px);
  min-width: 0;
`;

const PrefixLine = styled(motion.span)`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-family: var(--sans);
  font-weight: 400;
  font-size: clamp(11px, 1vw, 14px);
  line-height: 1.25;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--muted);

  &::before {
    content: "";
    width: 18px;
    height: 1px;
    background: rgba(var(--teal-rgb), 0.7);
  }
`;

const AccentRow = styled(motion.div)`
  width: 100%;
  display: flex;
  align-items: center;
  gap: clamp(14px, 2vw, 24px);
`;

const AccentWord = styled.span`
  display: inline-block;
  padding-left: 0.06em;
  font-family: var(--serif);
  font-style: italic;
  font-weight: 400;
  font-size: clamp(34px, 4.2vw, 60px);
  line-height: 0.96;
  letter-spacing: -0.03em;
  color: var(--lime);
  text-shadow: var(--title-glow);
`;

const AccentRule = styled(motion.span)`
  flex: 1;
  max-width: clamp(80px, 14vw, 210px);
  height: 1px;
  margin-top: 0.18em;
  transform-origin: left center;
  background: linear-gradient(
    90deg,
    rgba(var(--gold-rgb), 0.75),
    rgba(var(--teal-rgb), 0.2) 60%,
    transparent
  );

  @media (max-width: 520px) {
    max-width: 72px;
  }
`;

const SuffixLine = styled(motion.span)`
  padding-left: clamp(0px, 2.4vw, 38px);
  font-family: var(--sans);
  font-weight: 600;
  font-size: clamp(22px, 2.7vw, 40px);
  line-height: 1.06;
  letter-spacing: -0.035em;
  color: var(--text-strong);

  @media (max-width: 860px) {
    padding-left: 0;
  }
`;

const AsideColumn = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  text-align: right;
  gap: 8px;

  @media (max-width: 860px) {
    align-items: flex-start;
    text-align: left;
  }
`;

const GhostChapter = styled.span`
  font-family: var(--serif);
  font-style: italic;
  font-weight: 400;
  font-size: clamp(44px, 4.8vw, 72px);
  line-height: 0.84;
  letter-spacing: -0.04em;
  color: transparent;
  -webkit-text-stroke: 1px var(--ghost-stroke);
  user-select: none;

  @media (max-width: 860px) {
    display: none;
  }
`;

const BridgeCaption = styled.p`
  max-width: 44ch;
  color: var(--muted);
  font-size: 13.5px;
  line-height: 1.6;

  @media (max-width: 860px) {
    max-width: 58ch;
  }
`;

const ConnectorRow = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 4px 0 14px;
`;

const SpineAnchor = styled.div`
  position: relative;
  width: 18px;
  height: clamp(36px, 4.5vh, 52px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  flex-shrink: 0;
`;

const SpineLine = styled(motion.span)`
  width: 1.5px;
  flex: 1;
  transform-origin: top center;
  background: linear-gradient(
    180deg,
    rgba(var(--gold-rgb), 0.72),
    rgba(var(--teal-rgb), 0.85)
  );
`;

const SpineNode = styled.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--lime);
  box-shadow: 0 0 8px rgba(var(--gold-rgb), 0.8);
`;

const ConnectorLabel = styled.span`
  font: 10.5px var(--mono);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--dim);
`;

const SectionHeading = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 18px;
  margin-bottom: clamp(24px, 3.2vh, 36px);
  flex-wrap: wrap;
`;

const HeadingLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const SectionIndex = styled.span`
  border-right: 1px solid var(--stroke-strong);
  color: var(--lime);
  font: 14px var(--mono);
  align-self: stretch;
  display: flex;
  align-items: center;
  padding-right: 12px;
`;

const Eyebrow = styled.div`
  color: var(--muted);
  font: 11px var(--mono);
  letter-spacing: 0.11em;
  text-transform: uppercase;
`;

const Title = styled.h2`
  color: var(--text-strong);
  margin-top: 3px;
  font: 400 22px var(--serif);
`;

const BottomHairline = styled(motion.div)`
  width: 100%;
  height: 1px;
  transform-origin: left center;
  background: linear-gradient(
    90deg,
    rgba(var(--gold-rgb), 0.4),
    rgba(var(--teal-rgb), 0.24) 40%,
    var(--stroke) 75%,
    transparent
  );
`;

const ScrollChapterBridge = ({
  bridge,
  lang = "en",
  index,
  eyebrow,
  title,
  rightSlot,
}) => {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "end 36%"],
  });

  const ruleScale = useTransform(scrollYProgress, [0.02, 0.55], [0.08, 1]);
  const accentRuleScale = useTransform(scrollYProgress, [0.12, 0.68], [0.15, 1]);
  const contentOpacity = useTransform(scrollYProgress, [0.02, 0.34], [0.28, 1]);
  const contentY = useTransform(scrollYProgress, [0.02, 0.45], [18, 0]);
  const prefixX = useTransform(scrollYProgress, [0.06, 0.48], [-12, 0]);
  const accentX = useTransform(scrollYProgress, [0.1, 0.54], [-18, 0]);
  const suffixX = useTransform(scrollYProgress, [0.14, 0.58], [14, 0]);
  const asideY = useTransform(scrollYProgress, [0.14, 0.58], [12, 0]);
  const spineScale = useTransform(scrollYProgress, [0.22, 0.78], [0.1, 1]);
  const bottomRuleScale = useTransform(scrollYProgress, [0.3, 0.9], [0.08, 1]);

  const targetLabel = pickLang(bridge.targetLabel, lang);
  const chapterNum = index || (targetLabel || "").split(" ")[0] || "";

  return (
    <OpenerHeader ref={ref} aria-label={`${bridge.chapter} — ${title}`}>
      <TopRule
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { scaleX: ruleScale }}
      />

      <BridgeBody
        style={
          prefersReducedMotion
            ? undefined
            : { opacity: contentOpacity, y: contentY }
        }
      >
        <BridgeMeta>
          <MetaLeft>
            <ChapterKicker>
              <i aria-hidden="true" />
              <span>{bridge.chapter}</span>
            </ChapterKicker>
            <MetaSlash aria-hidden="true">/</MetaSlash>
            <EraText>{pickLang(bridge.era, lang)}</EraText>
          </MetaLeft>
          <MetricText>{pickLang(bridge.metric, lang)}</MetricText>
        </BridgeMeta>

        <BridgeGrid>
          <TypoStack>
            <PrefixLine style={prefersReducedMotion ? undefined : { x: prefixX }}>
              {pickLang(bridge.titlePrefix, lang).trim()}
            </PrefixLine>

            <AccentRow style={prefersReducedMotion ? undefined : { x: accentX }}>
              <AccentWord>{pickLang(bridge.titleAccent, lang)}</AccentWord>
              <AccentRule
                aria-hidden="true"
                style={
                  prefersReducedMotion ? undefined : { scaleX: accentRuleScale }
                }
              />
            </AccentRow>

            <SuffixLine style={prefersReducedMotion ? undefined : { x: suffixX }}>
              {pickLang(bridge.titleSuffix, lang).trim()}
            </SuffixLine>
          </TypoStack>

          <AsideColumn style={prefersReducedMotion ? undefined : { y: asideY }}>
            {chapterNum ? (
              <GhostChapter aria-hidden="true">{chapterNum}</GhostChapter>
            ) : null}
            <BridgeCaption>{pickLang(bridge.caption, lang)}</BridgeCaption>
          </AsideColumn>
        </BridgeGrid>
      </BridgeBody>

      <ConnectorRow aria-hidden="true">
        <SpineAnchor>
          <SpineLine
            style={prefersReducedMotion ? undefined : { scaleY: spineScale }}
          />
          <SpineNode />
        </SpineAnchor>
        <ConnectorLabel>{targetLabel}</ConnectorLabel>
      </ConnectorRow>

      <SectionHeading>
        <HeadingLeft>
          <SectionIndex>{chapterNum}</SectionIndex>
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <Title>{title}</Title>
          </div>
        </HeadingLeft>
        {rightSlot}
      </SectionHeading>

      <BottomHairline
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { scaleX: bottomRuleScale }}
      />
    </OpenerHeader>
  );
};

export default ScrollChapterBridge;
