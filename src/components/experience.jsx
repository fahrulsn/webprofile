/* eslint-disable react/prop-types */
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import styled from "styled-components";
import { myData } from "../assets/data";
import { pickLang } from "../utils/i18n";
import { EASE_INK, STAMP_SPRING } from "../utils/motion";
import { useChapterReveal } from "../utils/useChapterReveal";
import FilterPills from "./FilterPills";
import ScrollChapterBridge from "./ScrollChapterBridge";

const Section = styled.section`
  position: relative;
  display: flex;
  flex-direction: column;
  scroll-margin-top: 86px;
  padding: clamp(88px, 14vh, 168px) 0 clamp(68px, 10vh, 120px);
`;

const LedgerBar = styled(motion.div)`
  margin-top: clamp(28px, 4.5vh, 48px);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px 24px;
  padding: 12px 0;
  border-bottom: 1px solid var(--stroke);
  font: 11px var(--mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted);

  strong {
    color: var(--text-strong);
    font-weight: 600;
  }

  span.count {
    color: var(--cinnabar);
  }
`;

const InkSpineTimeline = styled.div`
  position: relative;
  margin-top: clamp(26px, 4vh, 42px);
  padding-left: clamp(24px, 3.6vw, 44px);
  display: flex;
  flex-direction: column;
  gap: clamp(20px, 3vh, 30px);
`;

const ExperienceListMotion = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: clamp(20px, 3vh, 30px);
`;

const SpineRailTrack = styled.div`
  position: absolute;
  left: 6px;
  top: 12px;
  bottom: 12px;
  width: 2px;
  background: var(--stroke);
`;

const SpineRailInk = styled(motion.div)`
  position: absolute;
  left: 6px;
  top: 12px;
  bottom: 12px;
  width: 2px;
  transform-origin: top center;
  background: linear-gradient(
    180deg,
    var(--cinnabar) 0%,
    var(--text-strong) 82%,
    var(--cinnabar) 100%
  );
`;

const PlaqueCard = styled(motion.article)`
  position: relative;
  border: 1.5px solid
    ${({ $active }) => ($active ? "var(--cinnabar)" : "var(--stroke-strong)")};
  background: var(--panel);
  box-shadow: var(--hard-shadow);
  padding: clamp(20px, 3vw, 30px) clamp(20px, 3vw, 32px);
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 14px 28px;
  align-items: start;
  transition: border-color 0.2s ease, transform 0.2s ease;

  /* Diamond Seal Node on the vertical ink spine */
  &::before {
    content: "";
    position: absolute;
    left: calc(-1 * clamp(24px, 3.6vw, 44px) + 1.5px);
    top: 26px;
    width: 10px;
    height: 10px;
    background: ${({ $active }) => ($active ? "var(--cinnabar)" : "var(--night)")};
    border: 2px solid var(--cinnabar);
    transform: rotate(45deg);
  }

  &:hover {
    border-color: var(--cinnabar);
  }

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
    gap: 10px;
  }
`;

const PlaqueBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
`;

const RoleMeta = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 14px;
  font: 10.5px var(--mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted);

  span.period {
    color: ${({ $active }) => ($active ? "var(--cinnabar)" : "var(--text-soft)")};
    font-weight: 600;
  }

  span.status {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: ${({ $active }) => ($active ? "var(--cinnabar)" : "var(--dim)")};
  }

  i {
    width: 5px;
    height: 5px;
    background: var(--cinnabar);
    transform: rotate(45deg);
  }
`;

const RoleTitleLockup = styled.h3`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 12px;
  line-height: 1.1;

  span.role {
    font-family: var(--serif);
    font-weight: 600;
    font-size: clamp(24px, 2.6vw, 34px);
    letter-spacing: -0.02em;
    color: var(--text-strong);
  }

  em.company {
    font-family: var(--serif);
    font-style: italic;
    font-weight: 500;
    font-size: clamp(19px, 2vw, 25px);
    color: ${({ $active }) => ($active ? "var(--cinnabar)" : "var(--text-soft)")};
  }
`;

const RoleDesc = styled.p`
  color: var(--text-soft);
  font-size: 14px;
  line-height: 1.72;
  max-width: 66ch;
`;

const SkillRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 4px;
`;

const SkillTag = styled.span`
  font: 700 10.5px var(--mono);
  letter-spacing: 0.06em;
  color: var(--text-soft);
  border: 1px solid var(--stroke-strong);
  background: var(--surface-subtle);
  box-shadow: var(--hard-shadow-sm);
  padding: 4px 9px;
`;

const RomanStamp = styled(motion.div)`
  font-family: var(--serif);
  font-size: clamp(28px, 3.2vw, 44px);
  font-style: italic;
  font-weight: 500;
  line-height: 1;
  color: var(--stroke-strong);
  user-select: none;
  padding-top: 4px;

  @media (max-width: 720px) {
    display: none;
  }
`;

const FILTERS = ["All", "Engineering", "Cloud & IT", "IT & Design"];
const ROMAN = ["I", "II", "III", "IV", "V", "VI"];

const ExperienceBeat = ({
  exp,
  index,
  onFocus,
  lang,
  revealed,
  prefersReducedMotion,
}) => {
  const isActive = exp.status === "ACTIVE";

  return (
    <PlaqueCard
      layout={!prefersReducedMotion}
      $active={isActive}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24, x: 14 }}
      animate={
        prefersReducedMotion || revealed
          ? { opacity: 1, y: 0, x: 0 }
          : { opacity: 0, y: 24, x: 14 }
      }
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
      transition={{
        duration: 0.48,
        delay: 0.14 + index * 0.08,
        ease: EASE_INK,
      }}
      viewport={{ amount: 0.45 }}
      onViewportEnter={() => onFocus(index)}
      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
    >
      <PlaqueBody>
        <RoleMeta $active={isActive}>
          <span className="period">{exp.year}</span>
          <span aria-hidden="true">·</span>
          <span>{exp.location}</span>
          <span aria-hidden="true">·</span>
          <span className="status">
            {isActive && <i aria-hidden="true" />}
            {exp.status}
          </span>
        </RoleMeta>

        <RoleTitleLockup $active={isActive}>
          <span className="role">{exp.pos}</span>
          <em className="company">at {exp.comp}</em>
        </RoleTitleLockup>

        <RoleDesc>{pickLang(exp.desc, lang)}</RoleDesc>

        <SkillRow aria-label="Skills applied">
          {exp.skills.map((skill) => (
            <SkillTag key={skill}>{skill}</SkillTag>
          ))}
        </SkillRow>
      </PlaqueBody>

      <RomanStamp
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.24 }}
        animate={
          prefersReducedMotion || revealed
            ? { opacity: 1, scale: 1 }
            : { opacity: 0, scale: 1.24 }
        }
        transition={{ ...STAMP_SPRING, delay: 0.2 + index * 0.08 }}
      >
        {ROMAN[index] || index + 1}
      </RomanStamp>
    </PlaqueCard>
  );
};

const Experience = ({ lang = "en", bridge }) => {
  const [filter, setFilter] = useState("All");
  const [focusedIdx, setFocusedIdx] = useState(0);
  const { revealed, onReachCenter, onResetReveal, prefersReducedMotion } =
    useChapterReveal();

  const items =
    filter === "All"
      ? myData.exper
      : myData.exper.filter((item) => item.category === filter);

  const safeIdx = Math.min(focusedIdx, Math.max(items.length - 1, 0));
  const activeExp = items[safeIdx] || items[0];

  return (
    <Section id="experience">
      <ScrollChapterBridge
        bridge={bridge || myData.storyBridges[1]}
        lang={lang}
        index="02"
        eyebrow={
          lang === "id"
            ? "CATATAN KERJA · 2018 → SEKARANG"
            : "WORK LOG · 2018 → PRESENT"
        }
        title={lang === "id" ? "Riwayat Pengalaman" : "Experience Ledger"}
        revealed={revealed}
        onReachCenter={onReachCenter}
        onResetReveal={onResetReveal}
        rightSlot={
          <FilterPills
            options={FILTERS}
            value={filter}
            onChange={(tab) => {
              setFilter(tab);
              setFocusedIdx(0);
            }}
            layoutId="exp-filter-pill"
            ariaLabel="Filter experience by domain"
          />
        }
      />

      <LedgerBar
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        animate={
          prefersReducedMotion || revealed
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 16 }
        }
        transition={{ duration: 0.45, delay: 0.06, ease: EASE_INK }}
      >
        <span>
          <span className="count">{String(safeIdx + 1).padStart(2, "0")}</span> /{" "}
          {String(items.length).padStart(2, "0")} ·{" "}
          <strong>{activeExp?.pos}</strong> ({activeExp?.comp})
        </span>
        <span>
          {filter === "All"
            ? lang === "id"
              ? "Semua domain · Surabaya & Remote"
              : "All domains · Surabaya & Remote"
            : `${filter} · ${items.length} ${lang === "id" ? "entri" : "entries"}`}
        </span>
      </LedgerBar>

      <InkSpineTimeline>
        <SpineRailTrack aria-hidden="true" />
        <SpineRailInk
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { scaleY: 0 }}
          animate={
            prefersReducedMotion || revealed ? { scaleY: 1 } : { scaleY: 0 }
          }
          transition={{ duration: 0.85, delay: 0.12, ease: EASE_INK }}
        />
        <AnimatePresence mode="wait">
          <ExperienceListMotion
            key={filter}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -10 }
            }
            transition={{ duration: 0.24, ease: EASE_INK }}
          >
            {items.map((exp, index) => (
              <ExperienceBeat
                key={exp.comp + exp.year}
                exp={exp}
                index={index}
                onFocus={setFocusedIdx}
                lang={lang}
                revealed={revealed}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </ExperienceListMotion>
        </AnimatePresence>
      </InkSpineTimeline>
    </Section>
  );
};

export default Experience;
