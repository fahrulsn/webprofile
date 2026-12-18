/* eslint-disable react/prop-types */
import { useState } from "react";
import { motion } from "framer-motion";
import styled from "styled-components";
import { myData } from "../assets/data";
import { pickLang } from "../utils/i18n";
import { EASE_INK } from "../utils/motion";
import { useChapterReveal } from "../utils/useChapterReveal";
import ScrollChapterBridge from "./ScrollChapterBridge";

const Section = styled.section`
  position: relative;
  display: flex;
  flex-direction: column;
  scroll-margin-top: 86px;
  padding: clamp(88px, 14vh, 168px) 0 clamp(68px, 10vh, 120px);
`;

const SectionMeta = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: var(--dim);
  font: 11px var(--mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;
`;

const LiveMarker = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--cinnabar);

  i {
    width: 5px;
    height: 5px;
    background: var(--cinnabar);
    transform: rotate(45deg);
  }
`;

const ManuscriptBook = styled(motion.div)`
  position: relative;
  margin-top: clamp(32px, 5vh, 56px);
  display: grid;
  grid-template-columns: 54px minmax(0, 1.35fr) minmax(240px, 0.78fr);
  gap: clamp(24px, 3.6vw, 48px);
  border-top: 2px solid var(--text-strong);
  border-bottom: 2px solid var(--text-strong);
  box-shadow: inset 0 3px 0 var(--night), inset 0 4px 0 var(--stroke),
    0 3px 0 var(--night), 0 4px 0 var(--stroke);
  padding: clamp(28px, 4.2vh, 44px) 0;
  align-items: start;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    gap: 28px;
  }
`;

const SpineCol = styled.aside`
  position: sticky;
  top: 94px;
  border-right: 1px solid var(--stroke);
  padding-right: 16px;
  min-height: 280px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 960px) {
    position: static;
    min-height: auto;
    flex-direction: row;
    border-right: 0;
    border-bottom: 1px solid var(--stroke);
    padding: 0 0 12px;
  }
`;

const SpineNum = styled.span`
  font: 600 10.5px var(--mono);
  letter-spacing: 0.14em;
  color: var(--cinnabar);
`;

const SpineProgressTrack = styled.div`
  position: relative;
  width: 2px;
  height: 74px;
  background: var(--stroke);
  overflow: hidden;

  @media (max-width: 960px) {
    display: none;
  }
`;

const SpineProgressFill = styled(motion.div)`
  width: 100%;
  height: 100%;
  transform-origin: top center;
  background: var(--cinnabar);
`;

const SpineTitleVertical = styled.span`
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  font-family: var(--serif);
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--text-strong);

  @media (max-width: 960px) {
    writing-mode: horizontal-tb;
    transform: none;
    font-size: 14px;
    letter-spacing: 0.18em;
  }
`;

const NarrativeStream = styled.div`
  display: flex;
  flex-direction: column;
  gap: clamp(32px, 5vh, 52px);
`;

const BeatArticle = styled(motion.article)`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-top: 26px;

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
    rgba(var(--cinnabar-rgb), 0.5),
    var(--stroke) 60%,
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
  gap: 14px;
  flex-wrap: wrap;
`;

const BeatCode = styled.span`
  font: 10.5px var(--mono);
  letter-spacing: 0.14em;
  color: var(--muted);
  text-transform: uppercase;
`;

const BeatYear = styled(motion.span)`
  font: 500 clamp(22px, 2.5vw, 32px) / 1 var(--serif);
  font-style: italic;
  color: ${({ $current }) =>
    $current ? "var(--cinnabar)" : "var(--text-soft)"};
`;

const BeatCopy = styled.p`
  color: var(--text-soft);
  font-size: clamp(14.5px, 1.18vw, 16px);
  line-height: 1.82;
  max-width: 62ch;

  ${({ $dropCap }) =>
    $dropCap
      ? `
    &::first-letter {
      font-family: var(--serif);
      font-size: 3.1em;
      font-weight: 700;
      float: left;
      line-height: 0.84;
      padding: 6px 10px 4px;
      margin-right: 10px;
      margin-top: 4px;
      border: 1.5px solid var(--cinnabar);
      background: rgba(var(--cinnabar-rgb), 0.1);
      color: var(--text-strong);
    }
  `
      : ""}

  strong {
    color: var(--text-strong);
    font-weight: 600;
    border-bottom: 1px solid rgba(var(--cinnabar-rgb), 0.45);
  }
`;

const MarginaliaCol = styled.aside`
  position: sticky;
  top: 94px;
  border-left: 1px dashed var(--stroke-strong);
  padding-left: clamp(18px, 2.4vw, 28px);
  display: flex;
  flex-direction: column;
  gap: 18px;

  @media (max-width: 960px) {
    position: static;
    border-left: 0;
    border-top: 1px dashed var(--stroke-strong);
    padding-left: 0;
    padding-top: 22px;
  }
`;

const MarginaliaItem = styled(motion.div)`
  border-bottom: 1px solid var(--stroke);
  padding-bottom: 14px;
  display: flex;
  flex-direction: column;
  gap: 4px;

  &:last-child {
    border-bottom: 0;
    padding-bottom: 0;
  }
`;

const MargKicker = styled.span`
  font: 600 10px var(--mono);
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--cinnabar);
`;

const MargValue = styled.strong`
  font-family: var(--serif);
  font-size: 20px;
  font-weight: 600;
  line-height: 1.2;
  color: var(--text-strong);
`;

const MargNote = styled.span`
  font-size: 12.5px;
  color: var(--muted);
  line-height: 1.5;
`;

const StageList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 6px;
`;

const StageRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  font: 11px var(--mono);
  color: ${({ $active }) => ($active ? "var(--text-strong)" : "var(--dim)")};
  padding-left: ${({ $active }) => ($active ? "8px" : "0")};
  border-left: 2px solid
    ${({ $active }) => ($active ? "var(--cinnabar)" : "transparent")};
  transition: color 0.18s ease, padding-left 0.18s ease, border-color 0.18s ease;
`;

const ResumeAnchor = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 6px;
  font: 600 10.5px var(--mono);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--text-strong);
  border-bottom: 1px solid var(--cinnabar);
  padding-bottom: 3px;
  width: fit-content;

  &:hover {
    color: var(--cinnabar);
  }
`;

const CHAPTER_STAGES = {
  en: ["IT Foundations", "Cloud & Canvas", "Generalist Craft"],
  id: ["Fondasi TI", "Cloud & Kanvas", "Keahlian Generalis"],
};

const StoryBeat = ({
  code,
  item,
  index,
  isLast,
  onEnter,
  lang,
  revealed,
  prefersReducedMotion,
}) => {
  const yearLabel = code.split("//")[1]?.trim() || code;

  return (
    <BeatArticle
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      animate={
        prefersReducedMotion || revealed
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 24 }
      }
      transition={{
        duration: 0.52,
        delay: 0.1 + index * 0.1,
        ease: EASE_INK,
      }}
      viewport={{ amount: 0.45 }}
      onViewportEnter={() => onEnter(index)}
    >
      <BeatRule
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { scaleX: 0.04 }}
        animate={
          prefersReducedMotion || revealed ? { scaleX: 1 } : { scaleX: 0.04 }
        }
        transition={{
          duration: 0.55,
          delay: 0.14 + index * 0.1,
          ease: EASE_INK,
        }}
      />
      <BeatHeader>
        <BeatCode>{code}</BeatCode>
        <BeatYear $current={isLast}>{yearLabel}</BeatYear>
      </BeatHeader>
      <BeatCopy $dropCap={index === 0}>
        {pickLang(item.before, lang)}
        {item.highlight && <strong>{item.highlight}</strong>}
        {pickLang(item.after, lang)}
      </BeatCopy>
    </BeatArticle>
  );
};

const About = ({ lang = "en", bridge }) => {
  const [activeBeat, setActiveBeat] = useState(0);
  const { revealed, onReachCenter, onResetReveal, prefersReducedMotion } =
    useChapterReveal();
  const profile = myData.biodata[0];
  const { chapters, paragraphs } = myData.about;

  return (
    <Section id="about">
      <ScrollChapterBridge
        bridge={bridge || myData.storyBridges[0]}
        lang={lang}
        index="01"
        eyebrow={lang === "id" ? "KONTEKS UTAMA" : "CONTEXT FIRST"}
        title={
          lang === "id" ? "Latar Belakang & Perjalanan" : "Background & Journey"
        }
        revealed={revealed}
        onReachCenter={onReachCenter}
        onResetReveal={onResetReveal}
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

      <ManuscriptBook
        initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
        animate={
          prefersReducedMotion || revealed
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 26 }
        }
        transition={{ duration: 0.52, ease: EASE_INK }}
      >
        <SpineCol>
          <SpineNum>CH.01</SpineNum>
          <SpineProgressTrack aria-hidden="true">
            <SpineProgressFill
              initial={prefersReducedMotion ? false : { scaleY: 0 }}
              animate={
                prefersReducedMotion || revealed ? { scaleY: 1 } : { scaleY: 0 }
              }
              transition={{ duration: 0.85, delay: 0.14, ease: EASE_INK }}
            />
          </SpineProgressTrack>
          <SpineTitleVertical>
            {lang === "id" ? "LATAR BELAKANG" : "PROFILE FOLIO"}
          </SpineTitleVertical>
          <SpineNum>2018</SpineNum>
        </SpineCol>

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
              revealed={revealed}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </NarrativeStream>

        <MarginaliaCol aria-label="Profile marginalia">
          <MarginaliaItem
            initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
            animate={
              prefersReducedMotion || revealed
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: 16 }
            }
            transition={{ duration: 0.45, delay: 0.16, ease: EASE_INK }}
          >
            <MargKicker>
              {lang === "id" ? "PERAN AKTIF" : "CURRENT ROLE"}
            </MargKicker>
            <MargValue>{profile.currentRole}</MargValue>
            <MargNote>
              {profile.currentCompany} · {pickLang(profile.currentMode, lang)}
            </MargNote>
          </MarginaliaItem>

          <MarginaliaItem
            initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
            animate={
              prefersReducedMotion || revealed
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: 16 }
            }
            transition={{ duration: 0.45, delay: 0.24, ease: EASE_INK }}
          >
            <MargKicker>
              {lang === "id" ? "SERTIFIKASI" : "CERTIFICATION"}
            </MargKicker>
            <MargValue>Associate Cloud Engineer</MargValue>
            <MargNote>Google Cloud · Bangkit Academy Cohort</MargNote>
          </MarginaliaItem>

          <MarginaliaItem
            initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
            animate={
              prefersReducedMotion || revealed
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: 16 }
            }
            transition={{ duration: 0.45, delay: 0.32, ease: EASE_INK }}
          >
            <MargKicker>
              {lang === "id" ? "CATATAN BAB" : "CHAPTER NOTES"}
            </MargKicker>
            <StageList>
              {chapters.map((label, idx) => (
                <StageRow key={label} $active={activeBeat === idx}>
                  <span>{(CHAPTER_STAGES[lang] || CHAPTER_STAGES.en)[idx]}</span>
                  <span>{`0${idx + 1}`}</span>
                </StageRow>
              ))}
            </StageList>
          </MarginaliaItem>

          <MarginaliaItem
            initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
            animate={
              prefersReducedMotion || revealed
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: 16 }
            }
            transition={{ duration: 0.45, delay: 0.4, ease: EASE_INK }}
          >
            <MargKicker>{lang === "id" ? "LOKASI" : "BASE"}</MargKicker>
            <MargNote>{profile.location}</MargNote>
            <ResumeAnchor
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
            >
              Resume PDF ↗
            </ResumeAnchor>
          </MarginaliaItem>
        </MarginaliaCol>
      </ManuscriptBook>
    </Section>
  );
};

export default About;
