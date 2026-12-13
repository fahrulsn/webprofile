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

const FilterRow = styled.div`
  display: inline-flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 4px;
  border-radius: 999px;
  background: var(--surface-subtle);
  border: 1px solid var(--stroke);
`;

const FilterTab = styled.button`
  position: relative;
  padding: 6px 12px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: ${({ $active }) => ($active ? "var(--lime)" : "var(--dim)")};
  font: 11px var(--mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  z-index: 1;
  transition: color 0.16s ease;

  span.lbl {
    position: relative;
    z-index: 2;
  }

  &:hover {
    color: ${({ $active }) => ($active ? "var(--lime)" : "var(--text-strong)")};
  }
`;

const FilterActiveBg = styled(motion.span)`
  position: absolute;
  inset: 0;
  border-radius: 999px;
  background: var(--nav-pill-bg);
  border: 1px solid var(--nav-pill-border);
  z-index: 1;
`;

const TimelineGrid = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: minmax(250px, 0.82fr) minmax(0, 1.48fr);
  gap: clamp(32px, 5vw, 84px);
  padding-top: clamp(40px, 6vh, 72px);
  align-items: start;

  @media (max-width: 920px) {
    grid-template-columns: 1fr;
    gap: 28px;
  }
`;

const StickyLedger = styled.aside`
  position: sticky;
  top: 108px;
  display: flex;
  flex-direction: column;
  gap: 18px;

  @media (max-width: 920px) {
    position: static;
    gap: 14px;
  }
`;

const LedgerKicker = styled.span`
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

const LedgerCounter = styled.div`
  display: flex;
  align-items: baseline;
  gap: 10px;
  font-family: var(--serif);
  font-style: italic;
  font-size: clamp(44px, 5vw, 68px);
  line-height: 0.92;
  color: var(--lime);

  span.total {
    font-family: var(--mono);
    font-style: normal;
    font-size: 13px;
    color: var(--dim);
  }
`;

const LedgerActive = styled.div`
  display: grid;
  grid-template-columns: 2px minmax(0, 1fr);
  gap: 16px;
  padding: 4px 0;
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

const ActiveMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  span.period {
    font: 11px var(--mono);
    letter-spacing: 0.1em;
    color: var(--teal);
    text-transform: uppercase;
  }

  strong {
    font-family: var(--sans);
    font-weight: 600;
    font-size: 18px;
    line-height: 1.25;
    letter-spacing: -0.02em;
    color: var(--text-strong);
  }

  em {
    font-family: var(--serif);
    font-style: italic;
    font-size: 16px;
    color: var(--text-soft);
  }
`;

const LedgerFoot = styled.div`
  padding-top: 12px;
  border-top: 1px solid var(--stroke);
  font: 11px var(--mono);
  letter-spacing: 0.08em;
  color: var(--dim);
`;

const TimelineStream = styled.div`
  display: flex;
  flex-direction: column;
  gap: clamp(42px, 6vh, 68px);
`;

const RoleArticle = styled(motion.article)`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 15px;
  padding-top: 30px;

  &:first-child {
    padding-top: 0;
  }
`;

const RoleRule = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  transform-origin: left center;
  background: linear-gradient(
    90deg,
    rgba(var(--gold-rgb), 0.35),
    var(--stroke) 55%,
    transparent
  );

  ${RoleArticle}:first-child & {
    display: none;
  }
`;

const RoleMeta = styled(motion.div)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px 20px;
  flex-wrap: wrap;
  font: 11px var(--mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;
`;

const MetaLeft = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  color: var(--muted);

  span.idx {
    color: var(--teal);
  }

  span.period {
    color: ${({ $active }) => ($active ? "var(--lime)" : "var(--text-soft)")};
  }
`;

const StatusText = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: ${({ $active }) => ($active ? "var(--lime)" : "var(--dim)")};

  i {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--lime);
    box-shadow: 0 0 8px rgba(var(--gold-rgb), 0.8);
  }
`;

const RoleTitleLockup = styled.h3`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 12px;
  line-height: 1.15;

  span.role {
    font-family: var(--sans);
    font-weight: 600;
    font-size: clamp(22px, 2.4vw, 32px);
    letter-spacing: -0.03em;
    color: var(--text-strong);
  }

  em.company {
    display: inline-block;
    padding-right: 0.08em;
    font-family: var(--serif);
    font-style: italic;
    font-weight: 400;
    font-size: clamp(20px, 2.1vw, 28px);
    color: ${({ $active }) => ($active ? "var(--lime)" : "var(--teal)")};
  }
`;

const RoleDesc = styled(motion.p)`
  color: var(--text-soft);
  font-size: 14px;
  line-height: 1.72;
  max-width: 64ch;
`;

const SkillStream = styled(motion.p)`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px 12px;
  font: 11.5px / 1.7 var(--mono);
  color: var(--dim);

  span.skill {
    color: var(--muted);
  }
`;

const FILTERS = ["All", "Engineering", "Cloud & IT", "IT & Design"];

const ExperienceBeat = ({ exp, index, onFocus, lang }) => {
  const rowRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const isActive = exp.status === "ACTIVE";

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start 92%", "end 18%"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest > 0.14 && latest < 0.86) {
      onFocus(index);
    }
  });

  const opacity = useTransform(scrollYProgress, [0, 0.32, 0.74, 1], [0.16, 1, 1, 0.38]);
  const metaX = useTransform(scrollYProgress, [0, 0.38], [-24, 0]);
  const roleX = useTransform(scrollYProgress, [0, 0.42], [-20, 0]);
  const roleY = useTransform(scrollYProgress, [0, 0.42, 1], [32, 0, -14]);
  const companyX = useTransform(scrollYProgress, [0, 0.45, 1], [36, 0, -12]);
  const descY = useTransform(scrollYProgress, [0.06, 0.48, 1], [28, 0, -12]);
  const ruleScale = useTransform(scrollYProgress, [0, 0.42], [0.05, 1]);

  return (
    <RoleArticle
      ref={rowRef}
      style={prefersReducedMotion ? undefined : { opacity }}
    >
      <RoleRule
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { scaleX: ruleScale }}
      />

      <RoleMeta style={prefersReducedMotion ? undefined : { x: metaX }}>
        <MetaLeft $active={isActive}>
          <span className="idx">{String(index + 1).padStart(2, "0")}</span>
          <span aria-hidden="true">/</span>
          <span className="period">{exp.year}</span>
          <span aria-hidden="true">·</span>
          <span>{exp.location}</span>
        </MetaLeft>
        <StatusText $active={isActive}>
          {isActive && <i aria-hidden="true" />}
          {exp.status}
        </StatusText>
      </RoleMeta>

      <RoleTitleLockup $active={isActive}>
        <motion.span
          className="role"
          style={prefersReducedMotion ? undefined : { x: roleX, y: roleY }}
        >
          {exp.pos}
        </motion.span>
        <motion.em
          className="company"
          style={prefersReducedMotion ? undefined : { x: companyX }}
        >
          at {exp.comp}
        </motion.em>
      </RoleTitleLockup>

      <RoleDesc style={prefersReducedMotion ? undefined : { y: descY }}>
        {pickLang(exp.desc, lang)}
      </RoleDesc>

      <SkillStream
        aria-label="Skills applied"
        style={prefersReducedMotion ? undefined : { y: descY }}
      >
        {exp.skills.map((skill, sIdx) => (
          <span key={skill} className="skill">
            {skill}
            {sIdx < exp.skills.length - 1 ? " ·" : ""}
          </span>
        ))}
      </SkillStream>
    </RoleArticle>
  );
};

const Experience = ({ lang = "en", bridge }) => {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState("All");
  const [focusedIdx, setFocusedIdx] = useState(0);

  const items =
    filter === "All"
      ? myData.exper
      : myData.exper.filter((item) => item.category === filter);

  const safeIdx = Math.min(focusedIdx, Math.max(items.length - 1, 0));
  const activeExp = items[safeIdx] || items[0];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 35%"],
  });

  const spineScale = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  return (
    <Section id="experience" ref={sectionRef}>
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
        rightSlot={
          <FilterRow role="tablist" aria-label="Filter experience by domain">
            {FILTERS.map((tab) => {
              const active = filter === tab;
              return (
                <FilterTab
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  $active={active}
                  onClick={() => {
                    setFilter(tab);
                    setFocusedIdx(0);
                  }}
                >
                  {active ? (
                    <FilterActiveBg
                      layoutId="exp-filter-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 30 }
                      }
                    />
                  ) : null}
                  <span className="lbl">{tab}</span>
                </FilterTab>
              );
            })}
          </FilterRow>
        }
      />

      <TimelineGrid>
        <StickyLedger>
          <LedgerKicker>
            {lang === "id" ? "Urutan Kronologis" : "Chronological Scroll"}
          </LedgerKicker>
          <LedgerCounter>
            <motion.span
              key={safeIdx}
              initial={prefersReducedMotion ? false : { opacity: 0.35, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              {String(safeIdx + 1).padStart(2, "0")}
            </motion.span>
            <span className="total">
              / {String(items.length).padStart(2, "0")}
            </span>
          </LedgerCounter>

          {activeExp && (
            <LedgerActive>
              <SpineTrack aria-hidden="true">
                <SpineFill
                  style={prefersReducedMotion ? undefined : { scaleY: spineScale }}
                />
              </SpineTrack>

              <ActiveMeta>
                <span className="period">{activeExp.year}</span>
                <strong>{activeExp.pos}</strong>
                <em>{activeExp.comp}</em>
              </ActiveMeta>
            </LedgerActive>
          )}

          <LedgerFoot>
            {filter === "All"
              ? lang === "id"
                ? "Semua domain · Surabaya & Remote"
                : "All domains · Surabaya & Remote"
              : `${filter} · ${items.length} ${lang === "id" ? "entri" : "entries"}`}
          </LedgerFoot>
        </StickyLedger>

        <TimelineStream>
          {items.map((exp, index) => (
            <ExperienceBeat
              key={exp.comp + exp.year}
              exp={exp}
              index={index}
              onFocus={setFocusedIdx}
              lang={lang}
            />
          ))}
        </TimelineStream>
      </TimelineGrid>
    </Section>
  );
};

export default Experience;
