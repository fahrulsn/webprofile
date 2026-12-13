/* eslint-disable react/prop-types */
import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import styled from "styled-components";
import { myData } from "../assets/data";
import { pickLang } from "../utils/i18n";
import ScrollChapterBridge from "./ScrollChapterBridge";

const Section = styled.section`
  position: relative;
  display: flex;
  flex-direction: column;
  scroll-margin-top: 86px;
  padding: clamp(56px, 7.5vh, 96px) 0 clamp(72px, 10vh, 128px);
`;

const SectionMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  color: var(--dim);
  font: 12px var(--mono);
`;

const LiveMarker = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font: 11px var(--mono);
  letter-spacing: 0.1em;
  color: var(--lime);

  i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--lime);
    box-shadow: 0 0 8px rgba(var(--gold-rgb), 0.75);
  }
`;

const StoryGrid = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: minmax(260px, 0.85fr) minmax(0, 1.45fr);
  gap: clamp(32px, 5vw, 84px);
  padding-top: clamp(40px, 6vh, 72px);
  align-items: start;

  @media (max-width: 920px) {
    grid-template-columns: 1fr;
    gap: 28px;
  }
`;

const StickyAnchor = styled.aside`
  position: sticky;
  top: 108px;
  display: flex;
  flex-direction: column;
  gap: 22px;

  @media (max-width: 920px) {
    position: static;
    gap: 16px;
  }
`;

const AnchorLead = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const AnchorKicker = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font: 11px var(--mono);
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted);

  &::before {
    content: "";
    width: 16px;
    height: 1px;
    background: rgba(var(--teal-rgb), 0.75);
  }
`;

const AnchorHeadline = styled.h3`
  font-family: var(--sans);
  font-weight: 600;
  font-size: clamp(26px, 3vw, 40px);
  line-height: 1.08;
  letter-spacing: -0.03em;
  color: var(--text-strong);

  em {
    display: inline-block;
    padding-right: 0.08em;
    font-family: var(--serif);
    font-style: italic;
    font-weight: 400;
    color: var(--lime);
  }
`;

const SpineRow = styled.div`
  display: grid;
  grid-template-columns: 2px minmax(0, 1fr);
  gap: 16px;
  padding: 6px 0;
`;

const SpineTrack = styled.div`
  position: relative;
  width: 2px;
  background: var(--stroke);
  overflow: hidden;
`;

const SpineFill = styled(motion.div)`
  position: absolute;
  inset: 0;
  transform-origin: top center;
  background: linear-gradient(180deg, var(--lime), var(--teal));
`;

const ChapterSteps = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const ChapterStep = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  font: 11px var(--mono);
  letter-spacing: 0.09em;
  color: ${({ $active }) => ($active ? "var(--lime)" : "var(--dim)")};
  transition: color 0.2s ease, transform 0.2s ease;
  transform: ${({ $active }) => ($active ? "translateX(4px)" : "none")};

  span.stage {
    color: ${({ $active }) => ($active ? "var(--text-strong)" : "var(--dim)")};
  }
`;

const AnchorFooter = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 20px;
  padding-top: 12px;
  border-top: 1px solid var(--stroke);
  font: 11px var(--mono);
  color: var(--muted);
`;

const InlineAction = styled.a`
  color: var(--lime);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  border-bottom: 1px solid rgba(var(--gold-rgb), 0.35);
  padding-bottom: 2px;
  transition: opacity 0.16s ease, border-color 0.16s ease;

  &:hover {
    opacity: 0.85;
    border-color: var(--lime);
  }
`;

const NarrativeStream = styled.div`
  display: flex;
  flex-direction: column;
  gap: clamp(44px, 6.5vh, 72px);
`;

const BeatArticle = styled(motion.article)`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-top: 28px;

  &:first-child {
    padding-top: 0;
  }
`;

const BeatRule = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  transform-origin: left center;
  background: linear-gradient(
    90deg,
    rgba(var(--gold-rgb), 0.36),
    var(--stroke) 55%,
    transparent
  );

  ${BeatArticle}:first-child & {
    display: none;
  }
`;

const BeatHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
  flex-wrap: wrap;
`;

const BeatCode = styled(motion.span)`
  font: 11px var(--mono);
  letter-spacing: 0.12em;
  color: var(--teal);
  text-transform: uppercase;
`;

const BeatYear = styled(motion.span)`
  font: 400 clamp(24px, 2.8vw, 36px) / 1 var(--serif);
  font-style: italic;
  color: ${({ $current }) => ($current ? "var(--lime)" : "var(--muted)")};
`;

const BeatCopy = styled(motion.p)`
  color: var(--text-soft);
  font-size: clamp(14.5px, 1.25vw, 16.5px);
  line-height: 1.78;
  max-width: 64ch;

  strong {
    color: var(--lime);
    font-weight: 500;
  }
`;

const CapabilityBlock = styled(motion.div)`
  position: relative;
  margin-top: clamp(24px, 3.5vh, 40px);
  padding-top: clamp(36px, 5vh, 56px);
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const CapRule = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  transform-origin: left center;
  background: linear-gradient(
    90deg,
    rgba(var(--gold-rgb), 0.42),
    var(--stroke-strong) 55%,
    transparent
  );
`;

const CapHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;

  h4 {
    font: 400 clamp(20px, 2.2vw, 26px) var(--serif);
    color: var(--text-strong);
  }

  span {
    font: 11px var(--mono);
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--dim);
  }
`;

const DomainGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px 40px;

  @media (max-width: 620px) {
    grid-template-columns: 1fr;
    gap: 14px;
  }
`;

const DomainItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--stroke);

  span.domain {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font: 11px var(--mono);
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: ${({ $active }) => ($active ? "var(--lime)" : "var(--dim)")};
  }

  span.domain i {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--lime);
    box-shadow: 0 0 7px rgba(var(--gold-rgb), 0.8);
  }

  strong {
    font-family: ${({ $active }) => ($active ? "var(--serif)" : "var(--sans)")};
    font-style: ${({ $active }) => ($active ? "italic" : "normal")};
    font-weight: ${({ $active }) => ($active ? 400 : 500)};
    font-size: ${({ $active }) => ($active ? "20px" : "15.5px")};
    color: ${({ $active }) =>
      $active ? "var(--text-strong)" : "var(--text-soft)"};
  }
`;

const StackStream = styled(motion.p)`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 8px 16px;
  font: 12px / 1.8 var(--mono);
  color: var(--muted);
`;

const StackToken = styled.span`
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  color: ${({ $hot }) => ($hot ? "var(--lime)" : "var(--text-soft)")};

  small {
    font-size: 10px;
    color: ${({ $hot }) => ($hot ? "var(--teal)" : "var(--dim)")};
    text-transform: uppercase;
  }
`;

const CHAPTER_STAGES = {
  en: ["IT Foundations", "Cloud & Canvas", "Generalist Craft"],
  id: ["Fondasi TI", "Cloud & Kanvas", "Keahlian Generalis"],
};

const StoryBeat = ({ code, item, index, isLast, onEnter, lang }) => {
  const beatRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: beatRef,
    offset: ["start 92%", "end 18%"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest > 0.14 && latest < 0.86) {
      onEnter(index);
    }
  });

  const opacity = useTransform(scrollYProgress, [0, 0.34, 0.74, 1], [0.16, 1, 1, 0.38]);
  const copyY = useTransform(scrollYProgress, [0, 0.42, 1], [36, 0, -14]);
  const codeX = useTransform(scrollYProgress, [0, 0.4], [-24, 0]);
  const yearX = useTransform(scrollYProgress, [0, 0.42, 1], [44, 0, -18]);
  const yearScale = useTransform(scrollYProgress, [0, 0.42, 1], [0.88, 1.04, 0.96]);
  const ruleScale = useTransform(scrollYProgress, [0, 0.42], [0.06, 1]);

  const yearLabel = code.split("//")[1]?.trim() || code;

  return (
    <BeatArticle
      ref={beatRef}
      style={prefersReducedMotion ? undefined : { opacity }}
    >
      <BeatRule
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { scaleX: ruleScale }}
      />
      <BeatHeader>
        <BeatCode style={prefersReducedMotion ? undefined : { x: codeX }}>
          {code}
        </BeatCode>
        <BeatYear
          $current={isLast}
          style={prefersReducedMotion ? undefined : { x: yearX, scale: yearScale }}
        >
          {yearLabel}
        </BeatYear>
      </BeatHeader>
      <BeatCopy style={prefersReducedMotion ? undefined : { y: copyY }}>
        {pickLang(item.before, lang)}
        {item.highlight && <strong>{item.highlight}</strong>}
        {pickLang(item.after, lang)}
      </BeatCopy>
    </BeatArticle>
  );
};

const About = ({ lang = "en", bridge }) => {
  const sectionRef = useRef(null);
  const capRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeBeat, setActiveBeat] = useState(0);

  const profile = myData.biodata[0];
  const { chapters, paragraphs, capabilities, coreChips } = myData.about;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 35%"],
  });

  const { scrollYProgress: capProgress } = useScroll({
    target: capRef,
    offset: ["start 92%", "end 45%"],
  });

  const spineScale = useTransform(scrollYProgress, [0, 1], [0.08, 1]);
  const capRuleScale = useTransform(capProgress, [0, 0.5], [0.06, 1]);
  const capOpacity = useTransform(capProgress, [0, 0.42], [0.18, 1]);
  const domainsY = useTransform(capProgress, [0, 0.55], [32, 0]);
  const stackY = useTransform(capProgress, [0.1, 0.7], [24, 0]);

  return (
    <Section id="about" ref={sectionRef}>
      <ScrollChapterBridge
        bridge={bridge || myData.storyBridges[0]}
        lang={lang}
        index="01"
        eyebrow={lang === "id" ? "KONTEKS UTAMA" : "CONTEXT FIRST"}
        title={
          lang === "id"
            ? "Latar Belakang & Kapabilitas"
            : "Background & Capabilities"
        }
        rightSlot={
          <SectionMeta>
            <span>
              {lang === "id"
                ? "3 bab · 2018–Sekarang"
                : "3 chapters · 2018–Present"}
            </span>
            <LiveMarker>
              <i aria-hidden="true" />
              {lang === "id" ? "PROFIL TERVERIFIKASI" : "VERIFIED PROFILE"}
            </LiveMarker>
          </SectionMeta>
        }
      />

      <StoryGrid>
        <StickyAnchor>
          <AnchorLead>
            <AnchorKicker>
              {lang === "id" ? "Jejak Perjalanan" : "Trajectory Log"}
            </AnchorKicker>
            <AnchorHeadline>
              {lang === "id" ? (
                <>
                  Dari <em>Operasi TI</em> ke Rekayasa Perangkat Lunak
                </>
              ) : (
                <>
                  From <em>IT Operations</em> to Software Engineering
                </>
              )}
            </AnchorHeadline>
          </AnchorLead>

          <SpineRow>
            <SpineTrack aria-hidden="true">
              <SpineFill
                style={prefersReducedMotion ? undefined : { scaleY: spineScale }}
              />
            </SpineTrack>

            <ChapterSteps aria-label="About story progression">
              {chapters.map((label, idx) => (
                <ChapterStep key={label} $active={activeBeat === idx}>
                  <span>{label}</span>
                  <span className="stage">
                    {(CHAPTER_STAGES[lang] || CHAPTER_STAGES.en)[idx]}
                  </span>
                </ChapterStep>
              ))}
            </ChapterSteps>
          </SpineRow>

          <AnchorFooter>
            <span>{profile.location}</span>
            <InlineAction
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
            >
              Resume PDF ↗
            </InlineAction>
          </AnchorFooter>
        </StickyAnchor>

        <div>
          <NarrativeStream>
            {paragraphs.map((item, idx) => (
              <StoryBeat
                key={chapters[idx]}
                code={chapters[idx]}
                item={item}
                index={idx}
                isLast={idx === paragraphs.length - 1}
                onEnter={setActiveBeat}
                lang={lang}
              />
            ))}
          </NarrativeStream>

          <CapabilityBlock
            ref={capRef}
            style={prefersReducedMotion ? undefined : { opacity: capOpacity }}
          >
            <CapRule
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { scaleX: capRuleScale }}
            />
            <CapHeader>
              <h4>
                {lang === "id" ? "Indeks Kapabilitas" : "Capability Index"}
              </h4>
              <span>
                {lang === "id"
                  ? "4 Domain · Aktif: Android & VB.NET"
                  : "4 Domains · Active: Android & VB.NET"}
              </span>
            </CapHeader>

            <DomainGrid style={prefersReducedMotion ? undefined : { y: domainsY }}>
              {capabilities.map((cap) => (
                <DomainItem key={cap.domain} $active={cap.active}>
                  <span className="domain">
                    {cap.active && <i aria-hidden="true" />}
                    {cap.domain}
                  </span>
                  <strong>{cap.focus}</strong>
                </DomainItem>
              ))}
            </DomainGrid>

            <StackStream
              aria-label="Core technical stack"
              style={prefersReducedMotion ? undefined : { y: stackY }}
            >
              {coreChips.map((chip, idx) => (
                <StackToken key={chip.name} $hot={chip.hot}>
                  <span>{chip.name}</span>
                  <small>{chip.level}</small>
                  {idx < coreChips.length - 1 ? <small aria-hidden="true">·</small> : null}
                </StackToken>
              ))}
            </StackStream>
          </CapabilityBlock>
        </div>
      </StoryGrid>
    </Section>
  );
};

export default About;
