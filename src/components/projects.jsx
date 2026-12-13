/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import styled from "styled-components";
import { myData } from "../assets/data";
import IconGithub from "../assets/icons/github";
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

const StoryList = styled.div`
  display: flex;
  flex-direction: column;
  gap: clamp(56px, 8.5vh, 104px);
  padding-top: clamp(40px, 6vh, 72px);
`;

const ProjectSpread = styled(motion.article)`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1.15fr);
  gap: clamp(28px, 4.5vw, 68px);
  align-items: center;
  padding-top: clamp(36px, 5.5vh, 60px);

  &:first-child {
    padding-top: 0;
  }

  @media (max-width: 920px) {
    grid-template-columns: 1fr;
    gap: 22px;
  }
`;

const SpreadRule = styled(motion.div)`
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

  ${ProjectSpread}:first-child & {
    display: none;
  }
`;

const NarrativeCol = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 16px;
  order: ${({ $reverse }) => ($reverse ? 2 : 1)};

  @media (max-width: 920px) {
    order: 1;
  }
`;

const ProjectMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px 18px;
  flex-wrap: wrap;
  font: 11px var(--mono);
  letter-spacing: 0.11em;
  text-transform: uppercase;
`;

const MetaLeft = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--teal);

  b {
    color: var(--lime);
    font-weight: 500;
  }
`;

const StatusNote = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--dim);

  i {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--lime);
    box-shadow: 0 0 8px rgba(var(--gold-rgb), 0.75);
  }
`;

const ProjectTitle = styled.h3`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0 12px;
  line-height: 0.98;

  span.lead {
    font-family: var(--sans);
    font-weight: 600;
    font-size: clamp(34px, 4.4vw, 56px);
    letter-spacing: -0.04em;
    color: var(--text-strong);
  }

  em.accent {
    display: inline-block;
    padding-left: 0.05em;
    padding-right: 0.08em;
    font-family: var(--serif);
    font-style: italic;
    font-weight: 400;
    font-size: clamp(38px, 4.8vw, 64px);
    letter-spacing: -0.03em;
    color: var(--lime);
    text-shadow: var(--title-glow);
  }
`;

const ProjectDesc = styled.p`
  color: var(--text-soft);
  font-size: 14.5px;
  line-height: 1.72;
  max-width: 56ch;
`;

const TechLine = styled.p`
  display: flex;
  flex-wrap: wrap;
  gap: 6px 12px;
  font: 11.5px / 1.7 var(--mono);
  color: var(--teal);
`;

const LinkRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 22px;
  padding-top: 6px;
`;

const InspectBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid rgba(var(--gold-rgb), 0.42);
  background: rgba(var(--gold-rgb), 0.08);
  font: 500 11.5px var(--mono);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--lime);
  cursor: pointer;
  transition: background-color 0.16s ease, border-color 0.16s ease,
    transform 0.16s ease;

  &:hover {
    background: rgba(var(--gold-rgb), 0.16);
    border-color: var(--lime);
    transform: translateY(-1px);
  }
`;

const TextLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding-bottom: 3px;
  border-bottom: 1px solid var(--stroke-strong);
  font: 11.5px var(--mono);
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: var(--text-strong);
  transition: color 0.16s ease, border-color 0.16s ease, transform 0.16s ease;

  &:hover {
    color: var(--lime);
    border-bottom-color: var(--lime);
    transform: translateY(-1px);
  }
`;

const MediaStage = styled(motion.button)`
  position: relative;
  display: block;
  width: 100%;
  border: 1px solid var(--stroke);
  padding: 0;
  background: transparent;
  overflow: hidden;
  aspect-ratio: 16 / 9;
  border-radius: 10px;
  cursor: pointer;
  order: ${({ $reverse }) => ($reverse ? 1 : 2)};
  transition: border-color 0.25s ease, box-shadow 0.25s ease;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: linear-gradient(
      180deg,
      var(--media-scrim-top) 50%,
      var(--media-scrim-bottom) 100%
    );
  }

  &:hover {
    border-color: rgba(var(--gold-rgb), 0.48);
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.22);
  }

  @media (max-width: 920px) {
    order: 2;
  }
`;

const MediaParallax = styled(motion.img)`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: left center;
  display: block;
  filter: saturate(0.92) contrast(1.03);
  transition: filter 0.35s ease, transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);

  ${MediaStage}:hover & {
    filter: saturate(1.06) contrast(1.06);
    transform: scale(1.03);
  }
`;

const MediaBadge = styled.span`
  position: absolute;
  right: 14px;
  bottom: 14px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 999px;
  background: var(--nav-bg);
  border: 1px solid var(--nav-border);
  backdrop-filter: blur(10px);
  font: 11px var(--mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-strong);
  transition: border-color 0.2s ease, color 0.2s ease;

  ${MediaStage}:hover & {
    border-color: rgba(var(--gold-rgb), 0.55);
    color: var(--lime);
  }
`;

const ModalBackdrop = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 80;
  background: rgba(6, 10, 14, 0.72);
  backdrop-filter: blur(10px);
  display: grid;
  place-items: center;
  padding: clamp(16px, 3vw, 36px);
  overflow-y: auto;
`;

const ModalCard = styled(motion.div)`
  width: min(880px, 100%);
  border-radius: 18px;
  border: 1px solid var(--nav-border);
  background: var(--panel);
  box-shadow: 0 28px 70px rgba(0, 0, 0, 0.48);
  overflow: hidden;
  display: flex;
  flex-direction: column;
`;

const ModalTopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 14px 20px;
  border-bottom: 1px solid var(--stroke);
  font: 11.5px var(--mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--teal);
`;

const ModalCloseBtn = styled.button`
  width: 34px;
  height: 34px;
  border-radius: 999px;
  border: 1px solid var(--stroke-strong);
  background: var(--surface-subtle);
  color: var(--text-strong);
  display: grid;
  place-items: center;
  font: 16px/1 var(--mono);
  cursor: pointer;

  &:hover {
    border-color: var(--lime);
    color: var(--lime);
  }
`;

const ModalImage = styled.img`
  width: 100%;
  max-height: 400px;
  object-fit: cover;
  object-position: left center;
  display: block;
  border-bottom: 1px solid var(--stroke);
`;

const ModalBody = styled.div`
  padding: clamp(20px, 3vw, 30px);
  display: flex;
  flex-direction: column;
  gap: 16px;

  h3 {
    font: 400 clamp(28px, 3.2vw, 38px) / 1.05 var(--serif);
    font-style: italic;
    color: var(--lime);
  }

  p.desc {
    color: var(--text-soft);
    font-size: 14.5px;
    line-height: 1.72;
  }
`;

const HighlightList = styled.ul`
  list-style: none;
  display: grid;
  gap: 8px;
  padding: 14px 16px;
  border-radius: 10px;
  border: 1px solid var(--stroke);
  background: var(--surface-subtle);

  li {
    display: flex;
    align-items: baseline;
    gap: 10px;
    font-size: 13.5px;
    color: var(--text);

    &::before {
      content: "→";
      font-family: var(--mono);
      color: var(--lime);
    }
  }
`;

const ModalFooter = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding-top: 6px;
`;

const PillPrimary = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 18px;
  border-radius: 999px;
  background: var(--lime);
  color: var(--accent-ink);
  font: 600 12px var(--mono);
  transition: transform 0.16s ease, filter 0.16s ease;

  &:hover {
    filter: brightness(1.06);
    transform: translateY(-1px);
  }
`;

const PROJECT_FILTERS = ["All", "NLP / AI", "Android & Cloud"];

const splitTitle = (title) => {
  const parts = title.trim().split(/\s+/);
  if (parts.length <= 1) {
    return { lead: "", accent: title };
  }
  const accent = parts.pop();
  return { lead: parts.join(" "), accent };
};

const ProjectStory = ({ project, index, lang, onInspect }) => {
  const spreadRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const isReverse = index % 2 === 1;

  const { scrollYProgress } = useScroll({
    target: spreadRef,
    offset: ["start 94%", "end 12%"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.26, 0.78, 1], [0.16, 1, 1, 0.38]);
  const copyY = useTransform(scrollYProgress, [0, 0.46, 1], [44, 0, -24]);
  const leadX = useTransform(scrollYProgress, [0, 0.45, 1], [-24, 0, -8]);
  const accentX = useTransform(scrollYProgress, [0, 0.48, 1], [32, 0, -10]);
  const mediaY = useTransform(scrollYProgress, [0, 1], [56, -44]);
  const imgScale = useTransform(scrollYProgress, [0, 0.55, 1], [1.1, 1, 1.03]);
  const ruleScale = useTransform(scrollYProgress, [0, 0.42], [0.05, 1]);

  const { lead, accent } = splitTitle(project.title);

  return (
    <ProjectSpread
      ref={spreadRef}
      style={prefersReducedMotion ? undefined : { opacity }}
    >
      <SpreadRule
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { scaleX: ruleScale }}
      />

      <NarrativeCol
        $reverse={isReverse}
        style={prefersReducedMotion ? undefined : { y: copyY }}
      >
        <ProjectMeta>
          <MetaLeft>
            <b>{String(index + 1).padStart(2, "0")}</b>
            <span aria-hidden="true">/</span>
            <span>{project.category}</span>
          </MetaLeft>
          <StatusNote>
            <i aria-hidden="true" />
            DEPLOYED · {project.techs.length} MODULES
          </StatusNote>
        </ProjectMeta>

        <ProjectTitle>
          {lead ? (
            <motion.span
              className="lead"
              style={prefersReducedMotion ? undefined : { x: leadX }}
            >
              {lead}
            </motion.span>
          ) : null}
          <motion.em
            className="accent"
            style={prefersReducedMotion ? undefined : { x: accentX }}
          >
            {accent}
          </motion.em>
        </ProjectTitle>

        <ProjectDesc>{pickLang(project.desc, lang)}</ProjectDesc>

        <TechLine aria-label="Technologies used">
          {project.techs.map((tech, tIdx) => (
            <span key={tech}>
              {tech}
              {tIdx < project.techs.length - 1 ? " ·" : ""}
            </span>
          ))}
        </TechLine>

        <LinkRow>
          <InspectBtn type="button" onClick={() => onInspect(project)}>
            <span>{lang === "id" ? "Detail Proyek" : "Inspect Build"}</span>
            <span aria-hidden="true">+</span>
          </InspectBtn>
          <TextLink href={project.link} target="_blank" rel="noreferrer">
            <span>{lang === "id" ? "Buka Live" : "Visit Live"}</span>
            <span aria-hidden="true">↗</span>
          </TextLink>
          <TextLink
            href={project.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.title} GitHub repository`}
          >
            <IconGithub height="13px" width="13px" />
            <span>{lang === "id" ? "Kode Sumber" : "Source Code"} ↗</span>
          </TextLink>
        </LinkRow>
      </NarrativeCol>

      <MediaStage
        type="button"
        $reverse={isReverse}
        onClick={() => onInspect(project)}
        aria-label={`Inspect ${project.title} details`}
        style={prefersReducedMotion ? undefined : { y: mediaY }}
      >
        <MediaParallax
          src={project.img}
          alt={`${project.title} interface preview`}
          loading="lazy"
          style={prefersReducedMotion ? undefined : { scale: imgScale }}
        />
        <MediaBadge>
          {lang === "id" ? "Lihat Detail +" : "Quick View +"}
        </MediaBadge>
      </MediaStage>
    </ProjectSpread>
  );
};

const Projects = ({ lang = "en", bridge }) => {
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const items =
    filter === "All"
      ? myData.projects
      : myData.projects.filter((item) => item.filterKey === filter);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  return (
    <Section id="projects">
      <ScrollChapterBridge
        bridge={bridge || myData.storyBridges[2]}
        lang={lang}
        index="03"
        eyebrow={lang === "id" ? "KARYA TERPASANG" : "SHIPPED PAYLOADS"}
        title={lang === "id" ? "Proyek Pilihan" : "Selected Projects"}
        rightSlot={
          <FilterRow role="tablist" aria-label="Filter projects by category">
            {PROJECT_FILTERS.map((tab) => {
              const active = filter === tab;
              return (
                <FilterTab
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  $active={active}
                  onClick={() => setFilter(tab)}
                >
                  {active ? (
                    <FilterActiveBg
                      layoutId="project-filter-pill"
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

      <StoryList>
        {items.map((project, index) => (
          <ProjectStory
            key={project.title}
            project={project}
            index={index}
            lang={lang}
            onInspect={setSelectedProject}
          />
        ))}
      </StoryList>

      {typeof document !== "undefined"
        ? createPortal(
            <AnimatePresence>
              {selectedProject ? (
                <ModalBackdrop
                  role="dialog"
                  aria-modal="true"
                  aria-label={`${selectedProject.title} project details`}
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelectedProject(null)}
                >
                  <ModalCard
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0, y: 18, scale: 0.97 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 10, scale: 0.98 }
                    }
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ModalTopBar>
                      <span>{selectedProject.category}</span>
                      <ModalCloseBtn
                        type="button"
                        aria-label="Close project details"
                        onClick={() => setSelectedProject(null)}
                      >
                        ×
                      </ModalCloseBtn>
                    </ModalTopBar>

                    <ModalImage
                      src={selectedProject.img}
                      alt={`${selectedProject.title} full preview`}
                    />

                    <ModalBody>
                      <h3>{selectedProject.title}</h3>
                      <p className="desc">{pickLang(selectedProject.desc, lang)}</p>

                      <HighlightList>
                        {pickLang(selectedProject.highlights, lang).map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </HighlightList>

                      <TechLine>
                        {selectedProject.techs.map((tech, idx) => (
                          <span key={tech}>
                            {tech}
                            {idx < selectedProject.techs.length - 1 ? " ·" : ""}
                          </span>
                        ))}
                      </TechLine>

                      <ModalFooter>
                        <PillPrimary
                          href={selectedProject.link}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {lang === "id" ? "Buka Live Site ↗" : "Visit Live Site ↗"}
                        </PillPrimary>
                        <TextLink
                          href={selectedProject.github}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <IconGithub height="14px" width="14px" />
                          <span>
                            {lang === "id" ? "Repositori GitHub ↗" : "GitHub Repo ↗"}
                          </span>
                        </TextLink>
                      </ModalFooter>
                    </ModalBody>
                  </ModalCard>
                </ModalBackdrop>
              ) : null}
            </AnimatePresence>,
            document.body
          )
        : null}
    </Section>
  );
};

export default Projects;
