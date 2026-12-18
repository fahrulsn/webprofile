/* eslint-disable react/prop-types */
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import styled from "styled-components";
import { pickLang } from "../utils/i18n";
import { EASE_INK, STAMP_SPRING } from "../utils/motion";
import { DryBrushStroke } from "./InkSplashMarks";

const CurtainBackdrop = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 80;
  display: grid;
  place-items: center;
  padding: 24px;
  background: var(--night);
  border-top: 3px solid var(--cinnabar);
  border-bottom: 3px solid var(--cinnabar);
  box-shadow: inset 0 5px 0 var(--night), inset 0 6px 0 var(--stroke-strong),
    inset 0 -5px 0 var(--night), inset 0 -6px 0 var(--stroke-strong);
  pointer-events: ${({ $exiting }) => ($exiting ? "none" : "auto")};
  overflow: hidden;
`;

const CurtainGrid = styled.div`
  position: absolute;
  inset: 0;
  background-image: url("/img/ooorganize.svg");
  opacity: var(--grid-opacity);
  filter: var(--grid-filter);
  pointer-events: none;
`;

const CurtainPlate = styled(motion.div)`
  position: relative;
  z-index: 2;
  width: min(760px, 92vw);
  padding: clamp(28px, 5vw, 48px);
  border: 1.5px solid var(--stroke-strong);
  background: var(--panel);
  box-shadow: var(--hard-shadow);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 16px;
`;

const HandoffRow = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 4px 12px;
  border: 1px solid rgba(var(--cinnabar-rgb), 0.55);
  background: rgba(var(--cinnabar-rgb), 0.08);
  font: 700 10.5px var(--mono);
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--cinnabar);

  span.era {
    color: var(--muted);
    font-weight: 500;
  }
`;

const CurtainTitle = styled.h2`
  font-family: var(--serif);
  font-style: italic;
  font-weight: 700;
  font-size: clamp(32px, 5.2vw, 56px);
  line-height: 1.02;
  letter-spacing: -0.02em;
  color: var(--text-strong);
`;

const CurtainSubtitle = styled.p`
  font: 13px/1.6 var(--sans);
  color: var(--text-soft);
  max-width: 44ch;
`;

const BrushWrap = styled.div`
  width: min(320px, 78%);
  color: var(--text-strong);
`;

const SealStamp = styled(motion.div)`
  margin-top: 4px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 11px;
  border: 2px solid var(--cinnabar);
  outline: 1px solid rgba(var(--cinnabar-rgb), 0.4);
  outline-offset: 2px;
  font: 700 10px var(--mono);
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--cinnabar);
  background: var(--night);
  transform: rotate(-2deg);
`;

const ChapterTransitionCurtain = ({ transition, lang = "en" }) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) return null;

  const isBackward = (transition?.direction ?? 1) < 0;
  const enterClip = isBackward ? "inset(0 0 100% 0)" : "inset(100% 0 0 0)";
  const exitClip = isBackward ? "inset(100% 0 0 0)" : "inset(0 0 100% 0)";

  return (
    <AnimatePresence>
      {transition ? (
        <CurtainBackdrop
          key={transition.key}
          aria-live="polite"
          aria-label={
            lang === "id"
              ? `Berpindah ke ${pickLang(transition.to.title, lang)}`
              : `Transitioning to ${pickLang(transition.to.title, lang)}`
          }
          $exiting={transition.phase === "exiting"}
          initial={{ clipPath: enterClip, opacity: 0.96 }}
          animate={{ clipPath: "inset(0% 0 0% 0)", opacity: 1 }}
          exit={{ clipPath: exitClip, opacity: 0.94 }}
          transition={{ duration: 0.28, ease: EASE_INK }}
        >
          <CurtainGrid aria-hidden="true" />
          <CurtainPlate
            initial={{ opacity: 0, y: isBackward ? -16 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: isBackward ? 14 : -14 }}
            transition={{ duration: 0.22, ease: EASE_INK }}
          >
            <HandoffRow>
              <span>
                {transition.from.code} {isBackward ? "↑" : "→"}{" "}
                {transition.to.code}
              </span>
              <span aria-hidden="true">·</span>
              <span className="era">{pickLang(transition.to.era, lang)}</span>
            </HandoffRow>

            <CurtainTitle>{pickLang(transition.to.title, lang)}</CurtainTitle>
            <CurtainSubtitle>
              {pickLang(transition.to.subtitle, lang)}
            </CurtainSubtitle>

            <BrushWrap aria-hidden="true">
              <DryBrushStroke height={14} />
            </BrushWrap>

            <SealStamp
              initial={{ scale: 1.25, rotate: -9, opacity: 0 }}
              animate={{ scale: 1, rotate: -2, opacity: 1 }}
              transition={{ ...STAMP_SPRING, delay: 0.05 }}
            >
              <span>F·S</span>
              <span aria-hidden="true">·</span>
              <span>
                {lang === "id" ? "BUKA FOLIO" : "OPENING FOLIO"}
              </span>
            </SealStamp>
          </CurtainPlate>
        </CurtainBackdrop>
      ) : null}
    </AnimatePresence>
  );
};

export default ChapterTransitionCurtain;
