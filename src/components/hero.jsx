/* eslint-disable react/prop-types */
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import styled from "styled-components";
import { myData } from "../assets/data";
import { pickLang } from "../utils/i18n";
import { EASE_INK, SCROLL_SPRING, STAMP_SPRING } from "../utils/motion";
import { DryBrushStroke } from "./InkSplashMarks";

const HeroWrap = styled.section`
  position: relative;
  min-height: calc(100vh - 62px);
  min-height: calc(100svh - 62px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(34px, 5vh, 56px);
  padding: clamp(28px, 4.5vh, 52px) 0 clamp(28px, 4.5vh, 52px);

  @media (max-width: 700px) {
    min-height: auto;
    justify-content: flex-start;
    gap: 28px;
    padding: 24px 0 36px;
  }
`;

const CanvasTop = styled.div`
  position: relative;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: clamp(16px, 2.4vh, 24px);
`;

const MastheadMetaRow = styled(motion.div)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
`;

const PrologueLine = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font: 700 11px var(--mono);
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted);

  &::before {
    content: "";
    width: 28px;
    height: 2px;
    background: var(--cinnabar);
  }
`;

const MastheadEditionTag = styled.span`
  font: 700 10.5px var(--mono);
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--dim);

  @media (max-width: 640px) {
    display: none;
  }
`;

const DisplayHeadline = styled(motion.h1)`
  margin: 0;
  width: 100%;
  font-family: var(--serif);
  font-weight: 600;
  color: var(--text-strong);
  line-height: 0.94;
  display: flex;
  flex-direction: column;
  gap: clamp(8px, 1.3vh, 16px);
`;

const LeadRow = styled(motion.span)`
  display: flex;
  align-items: center;
  gap: clamp(16px, 2.6vw, 32px);
  width: 100%;
  will-change: transform;
`;

const LineLead = styled(motion.span)`
  font-size: clamp(26px, 4.8vw, 68px);
  font-weight: 500;
  letter-spacing: -0.02em;
  color: var(--text-soft);
  white-space: nowrap;
`;

const LeadHairline = styled(motion.span)`
  flex: 1;
  min-width: 24px;
  height: 1px;
  transform-origin: left center;
  background: var(--stroke-strong);
`;

const AnalogRubberStamp = styled(motion.span)`
  position: relative;
  z-index: 1;
  flex-shrink: 0;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 8px 11px;
  background: var(--panel);
  color: var(--cinnabar);
  border: 2px solid var(--cinnabar);
  outline: 1px solid rgba(var(--cinnabar-rgb), 0.42);
  outline-offset: 2px;
  font: 700 10.5px/1.2 var(--mono);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  box-shadow: var(--hard-shadow-sm);
  transform: rotate(-3.5deg);
  user-select: none;

  small {
    font-size: 8.5px;
    letter-spacing: 0.16em;
    color: var(--text-soft);
    border-top: 1px solid rgba(var(--cinnabar-rgb), 0.45);
    margin-top: 3px;
    padding-top: 2px;
  }

  @media (max-width: 520px) {
    padding: 5px 8px;
    font-size: 9.5px;

    small {
      font-size: 7.5px;
    }
  }
`;

const MiddleDisplayRow = styled(motion.span)`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0.08em clamp(16px, 2.8vw, 38px);
  width: 100%;
  will-change: transform;
`;

const AccentDisplay = styled(motion.span)`
  position: relative;
  display: inline-block;
  font-style: italic;
  font-weight: 700;
  font-size: clamp(48px, 10.8vw, 152px);
  letter-spacing: -0.03em;
  line-height: 0.88;
  padding-right: 0.04em;
  color: var(--text-strong);
`;

const SecondaryDisplay = styled(motion.span)`
  display: inline-block;
  font-weight: 600;
  font-size: clamp(44px, 9.4vw, 134px);
  letter-spacing: -0.025em;
  line-height: 0.92;
  color: var(--cinnabar);
`;

const TailDisplayRow = styled(motion.span)`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: clamp(18px, 3vw, 40px);
  width: 100%;
  will-change: transform;

  @media (max-width: 700px) {
    justify-content: flex-start;
  }
`;

const TailOrnament = styled.span`
  flex: 1;
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 48px;

  &::before {
    content: "";
    flex: 1;
    height: 1px;
    border-top: 1.5px dashed var(--stroke-strong);
  }

  span.tag {
    font: 700 10.5px var(--mono);
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--muted);
    white-space: nowrap;
  }

  @media (max-width: 700px) {
    display: none;
  }
`;

const LineTail = styled.span`
  display: inline-block;
  font-size: clamp(42px, 8.6vw, 126px);
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 0.92;
  color: var(--text-strong);
`;

const BrushUnderline = styled(motion.div)`
  width: 100%;
  color: var(--text-strong);
  margin-top: 4px;
  transform-origin: left center;
`;

const ColophonFooter = styled(motion.div)`
  border-top: 1.5px solid var(--stroke-strong);
  box-shadow: inset 0 3px 0 var(--night), inset 0 4px 0 var(--stroke);
  padding-top: clamp(22px, 3.2vh, 34px);
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1.15fr);
  gap: clamp(24px, 4vw, 56px);
  align-items: end;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    gap: 26px;
  }
`;

const BioCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const BioSummary = styled.p`
  border-left: 3px solid var(--cinnabar);
  padding-left: 16px;
  max-width: 48ch;
  font-size: clamp(14px, 1.15vw, 15.5px);
  line-height: 1.74;
  color: var(--text-soft);
`;

const ActionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 22px;
`;

const PrimarySealBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  background: var(--cinnabar);
  color: var(--accent-ink);
  border: 1.5px solid var(--text-strong);
  box-shadow: var(--hard-shadow);
  font: 700 11px var(--mono);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  transition: transform 0.16s ease, box-shadow 0.16s ease;

  &:hover {
    transform: translate(-1.5px, -1.5px);
  }

  &:active {
    transform: translate(2px, 2px);
    box-shadow: none;
  }
`;

const SecondaryUnderlineLink = styled.a`
  font: 700 11px var(--mono);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--text-strong);
  border-bottom: 1.5px solid var(--stroke-strong);
  padding-bottom: 3px;
  transition: border-color 0.18s ease, color 0.18s ease;

  &:hover {
    color: var(--cinnabar);
    border-color: var(--cinnabar);
  }
`;

const LedgerIndexGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`;

const LedgerItem = styled(motion.a)`
  border: 1px solid var(--stroke-strong);
  border-top: 3px solid var(--text-strong);
  background: var(--panel);
  padding: 12px 14px;
  box-shadow: var(--hard-shadow-sm);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 6px;
  transition: border-color 0.18s ease, transform 0.16s ease;

  span.num {
    font: 700 10px var(--mono);
    letter-spacing: 0.12em;
    color: var(--cinnabar);
    text-transform: uppercase;
  }

  strong {
    font-family: var(--serif);
    font-size: 18px;
    font-weight: 700;
    line-height: 1.15;
    color: var(--text-strong);
  }

  small {
    font: 10.5px var(--mono);
    color: var(--muted);
  }

  &:hover {
    border-color: var(--cinnabar);
    border-top-color: var(--cinnabar);
    transform: translate(-1.5px, -1.5px);
  }
`;

const HeroDesk = ({ lang = "en", ready = true, onNavigateChapter }) => {
  const profile = myData.biodata[0];
  const prefersReducedMotion = useReducedMotion();
  const isReady = Boolean(prefersReducedMotion || ready);
  const { scrollY } = useScroll();
  const smoothScrollY = useSpring(scrollY, SCROLL_SPRING);

  const titleY = useTransform(smoothScrollY, [0, 520], [0, -28]);
  const leadX = useTransform(smoothScrollY, [0, 520], [0, -26]);
  const midX = useTransform(smoothScrollY, [0, 520], [0, 32]);
  const tailX = useTransform(smoothScrollY, [0, 520], [0, -34]);
  const stampRotate = useTransform(smoothScrollY, [0, 520], [-3.5, 8]);
  const brushScale = useTransform(smoothScrollY, [0, 520], [1, 0.92]);
  const footerY = useTransform(smoothScrollY, [0, 520], [0, -14]);

  const prefixText = pickLang(profile.headlinePrefix, lang).trim();
  const rawSuffix = profile.headlineSuffix || "";
  const hasLeadingComma = rawSuffix.startsWith(", ");
  const accentText = hasLeadingComma
    ? `${profile.headlineAccent},`
    : profile.headlineAccent;
  const tailText = (hasLeadingComma ? rawSuffix.slice(2) : rawSuffix).trim();
  const commaIdx = tailText.indexOf(",");
  const designText = commaIdx !== -1 ? tailText.slice(0, commaIdx + 1) : "";
  const codeText =
    commaIdx !== -1 ? tailText.slice(commaIdx + 1).trim() : tailText;

  const handleChapterClick = (event, href) => {
    if (!onNavigateChapter || !href?.startsWith("#")) return;
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    onNavigateChapter(href.slice(1));
  };

  return (
    <HeroWrap id="top">
      <CanvasTop>
        <MastheadMetaRow
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.45, ease: EASE_INK }}
        >
          <PrologueLine>
            {lang === "id" ? "CH.00 · EDISI ARSIP" : "CH.00 · ARCHIVE EDITION"}
          </PrologueLine>
          <MastheadEditionTag>
            {lang === "id"
              ? "FOLIO 00 / 04 · SURABAYA, ID · IT GENERALIST"
              : "FOLIO 00 / 04 · SURABAYA, ID · IT GENERALIST"}
          </MastheadEditionTag>
        </MastheadMetaRow>

        <DisplayHeadline
          style={prefersReducedMotion ? undefined : { y: titleY }}
        >
          <LeadRow style={prefersReducedMotion ? undefined : { x: leadX }}>
            <LineLead
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.52, delay: 0.06, ease: EASE_INK }}
            >
              {prefixText}
            </LineLead>
            <LeadHairline
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              animate={isReady ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: EASE_INK }}
            />
            <AnalogRubberStamp
              aria-hidden="true"
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, scale: 1.32, rotate: -14 }
              }
              animate={
                isReady
                  ? { opacity: 1, scale: 1, rotate: -3.5 }
                  : { opacity: 0, scale: 1.32, rotate: -14 }
              }
              transition={{ ...STAMP_SPRING, delay: 0.28 }}
              style={
                prefersReducedMotion ? undefined : { rotate: stampRotate }
              }
            >
              <span>F·S</span>
              <small>EST. 2018</small>
            </AnalogRubberStamp>
          </LeadRow>

          <MiddleDisplayRow
            style={prefersReducedMotion ? undefined : { x: midX }}
          >
            <AccentDisplay
              initial={prefersReducedMotion ? false : { opacity: 0, y: 34 }}
              animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 34 }}
              transition={{ duration: 0.62, delay: 0.14, ease: EASE_INK }}
            >
              {accentText}
            </AccentDisplay>
            {designText && (
              <SecondaryDisplay
                initial={prefersReducedMotion ? false : { opacity: 0, y: 34 }}
                animate={
                  isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 34 }
                }
                transition={{ duration: 0.62, delay: 0.22, ease: EASE_INK }}
              >
                {designText}
              </SecondaryDisplay>
            )}
          </MiddleDisplayRow>

          <TailDisplayRow
            style={prefersReducedMotion ? undefined : { x: tailX }}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
            animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
            transition={{ duration: 0.6, delay: 0.28, ease: EASE_INK }}
          >
            <TailOrnament aria-hidden="true">
              <span className="tag">
                {lang === "id"
                  ? "REKAYASA · CLOUD · ANTARMUKA"
                  : "ENGINEERING · CLOUD · INTERFACE"}
              </span>
            </TailOrnament>
            <LineTail>{codeText}</LineTail>
          </TailDisplayRow>
        </DisplayHeadline>

        <BrushUnderline
          aria-hidden="true"
          initial={
            prefersReducedMotion
              ? false
              : { clipPath: "inset(0 100% 0 0)", opacity: 0.3 }
          }
          animate={
            isReady
              ? { clipPath: "inset(0 0% 0 0)", opacity: 1 }
              : { clipPath: "inset(0 100% 0 0)", opacity: 0.3 }
          }
          transition={{ duration: 0.72, delay: 0.36, ease: EASE_INK }}
          style={prefersReducedMotion ? undefined : { scaleX: brushScale }}
        >
          <DryBrushStroke height={20} />
        </BrushUnderline>
      </CanvasTop>

      <ColophonFooter
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.58, delay: 0.42, ease: EASE_INK }}
        style={prefersReducedMotion ? undefined : { y: footerY }}
      >
        <BioCol>
          <BioSummary>{pickLang(profile.desc, lang)}</BioSummary>
          <ActionRow>
            <PrimarySealBtn
              href="#about"
              onClick={(e) => handleChapterClick(e, "#about")}
            >
              <span>{lang === "id" ? "Buka Arsip Karya" : "Open Archive"}</span>
              <span aria-hidden="true">↓</span>
            </PrimarySealBtn>
            <SecondaryUnderlineLink
              href="#contact"
              onClick={(e) => handleChapterClick(e, "#contact")}
            >
              {lang === "id" ? "Kontak & Brief" : "Contact & Brief"}
            </SecondaryUnderlineLink>
            <SecondaryUnderlineLink
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
            >
              Resume PDF ↗
            </SecondaryUnderlineLink>
          </ActionRow>
        </BioCol>

        <LedgerIndexGrid
          aria-label={
            lang === "id" ? "Indeks karya inti" : "Core discipline index"
          }
        >
          {myData.heroDeck.map((card, idx) => (
            <LedgerItem
              key={card.id}
              href={card.href}
              onClick={(e) => handleChapterClick(e, card.href)}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{
                duration: 0.48,
                delay: 0.48 + idx * 0.07,
                ease: EASE_INK,
              }}
            >
              <span className="num">{card.code}</span>
              <strong>{pickLang(card.title, lang)}</strong>
              <small>{card.meta}</small>
            </LedgerItem>
          ))}
        </LedgerIndexGrid>
      </ColophonFooter>
    </HeroWrap>
  );
};

export default HeroDesk;
