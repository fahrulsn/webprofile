/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import styled from "styled-components";
import { myData } from "../assets/data";
import IconGithub from "../assets/icons/github";
import { pickLang } from "../utils/i18n";
import { EASE_INK } from "../utils/motion";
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

const StoryList = styled.div`
  display: flex;
  flex-direction: column;
  gap: clamp(48px, 7vh, 88px);
  padding-top: clamp(36px, 5.5vh, 60px);
`;

const StoryGroupMotion = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: clamp(48px, 7vh, 88px);
`;

const ProjectSpread = styled(motion.article)`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.18fr) minmax(0, 0.95fr);
  gap: clamp(24px, 4vw, 56px);
  align-items: center;
  padding-top: clamp(32px, 4.5vh, 52px);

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
    rgba(var(--cinnabar-rgb), 0.5),
    var(--stroke) 58%,
    transparent
  );

  ${ProjectSpread}:first-child & {
    display: none;
  }
`;

const MatOuterFrame = styled(motion.button)`
  position: relative;
  display: block;
  width: 100%;
  padding: 10px;
  border: 1.5px solid var(--stroke-strong);
  background: var(--panel);
  box-shadow: var(--hard-shadow);
  cursor: pointer;
  order: ${({ $reverse }) => ($reverse ? 2 : 1)};
  text-align: left;
  transition: border-color 0.22s ease, transform 0.2s ease;

  &:hover {
    border-color: var(--cinnabar);
  }

  @media (max-width: 920px) {
    order: 1;
  }
`;

const MatInnerFrame = styled(motion.div)`
  position: relative;
  overflow: hidden;
  border: 1px solid var(--stroke-strong);
  aspect-ratio: 16 / 10;
  background: var(--night);

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      180deg,
      var(--media-scrim-top),
      var(--media-scrim-bottom)
    );
    pointer-events: none;
  }
`;

const MediaParallax = styled(motion.img)`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: grayscale(34%) sepia(10%) contrast(1.06);
  transition: filter 0.28s ease;

  ${MatOuterFrame}:hover & {
    filter: grayscale(0%) sepia(0%) contrast(1.04);
  }
`;

const MediaSealBadge = styled.span`
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 2;
  padding: 4px 10px;
  background: var(--cinnabar);
  color: var(--accent-ink);
  font: 600 10px var(--mono);
  letter-spacing: 0.14em;
  text-transform: uppercase;
`;

const MediaQuickHint = styled.span`
  position: absolute;
  bottom: 12px;
  right: 12px;
  z-index: 2;
  padding: 5px 11px;
  border: 1px solid var(--stroke-strong);
  background: var(--nav-bg);
  color: var(--text-strong);
  font: 500 10.5px var(--mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;
`;

const NarrativeCol = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 15px;
  order: ${({ $reverse }) => ($reverse ? 1 : 2)};
  border-left: 1px solid var(--stroke);
  padding-left: clamp(18px, 2.6vw, 32px);

  @media (max-width: 920px) {
    order: 2;
    border-left: 0;
    padding-left: 0;
  }
`;

const ProjectMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px 18px;
  flex-wrap: wrap;
  font: 10.5px var(--mono);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);

  b {
    color: var(--cinnabar);
    font-weight: 600;
  }
`;

const ProjectTitle = styled.h3`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px 12px;
  line-height: 0.98;

  span.lead {
    font-family: var(--serif);
    font-weight: 600;
    font-size: clamp(28px, 3vw, 40px);
    letter-spacing: -0.02em;
    color: var(--text-strong);
  }

  em.accent {
    font-family: var(--serif);
    font-style: italic;
    font-weight: 600;
    font-size: clamp(30px, 3.2vw, 44px);
    color: var(--cinnabar);
  }
`;

const ProjectDesc = styled.p`
  color: var(--text-soft);
  font-size: 14px;
  line-height: 1.72;
  max-width: 56ch;
`;

const TechLine = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;

const TechToken = styled.span`
  font: 10.5px var(--mono);
  color: var(--text-soft);
  border: 1px solid var(--stroke);
  background: var(--surface-subtle);
  padding: 3px 8px;
`;

const LinkRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 20px;
  margin-top: 6px;
`;

const InspectBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border: 1px solid var(--cinnabar);
  background: rgba(var(--cinnabar-rgb), 0.12);
  color: var(--text-strong);
  font: 600 10.5px var(--mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color 0.18s ease, color 0.18s ease;

  &:hover {
    background: var(--cinnabar);
    color: var(--accent-ink);
  }
`;

const TextLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font: 500 11px var(--mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-strong);
  border-bottom: 1px solid var(--stroke-strong);
  padding-bottom: 2px;
  transition: color 0.16s ease, border-color 0.16s ease;

  &:hover {
    color: var(--cinnabar);
    border-color: var(--cinnabar);
  }
`;

const ModalBackdrop = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(8, 8, 7, 0.88);
  display: grid;
  place-items: center;
  padding: 20px;
`;

const ModalCard = styled(motion.div)`
  width: min(760px, 100%);
  max-height: 90vh;
  overflow-y: auto;
  border: 2px solid var(--stroke-strong);
  background: var(--panel);
  box-shadow: 8px 8px 0 rgba(0, 0, 0, 0.72);
`;

const ModalTopBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 20px;
  border-bottom: 1px solid var(--stroke);
  font: 600 10.5px var(--mono);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--cinnabar);
`;

const ModalCloseBtn = styled.button`
  width: 30px;
  height: 30px;
  border: 1px solid var(--stroke-strong);
  background: transparent;
  color: var(--text-strong);
  font: 18px/1 var(--mono);
  cursor: pointer;

  &:hover {
    border-color: var(--cinnabar);
    color: var(--cinnabar);
  }
`;

const ModalImageWrap = styled.div`
  padding: 10px;
  background: var(--night);
  border-bottom: 1px solid var(--stroke);
`;

const ModalImage = styled.img`
  width: 100%;
  max-height: 340px;
  object-fit: cover;
  display: block;
  border: 1px solid var(--stroke);
`;

const ModalBody = styled.div`
  padding: 22px 24px 26px;
  display: flex;
  flex-direction: column;
  gap: 16px;

  h3 {
    font-family: var(--serif);
    font-size: 32px;
    font-weight: 600;
    color: var(--text-strong);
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
  border: 1px solid var(--stroke);
  background: var(--surface-subtle);

  li {
    display: flex;
    align-items: baseline;
    gap: 10px;
    font-size: 13.5px;
    color: var(--text);

    &::before {
      content: "◆";
      font-size: 9px;
      color: var(--cinnabar);
    }
  }
`;

const ModalFooter = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding-top: 8px;
  border-top: 1px solid var(--stroke);
`;

const SealPrimaryLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 18px;
  background: var(--cinnabar);
  color: var(--accent-ink);
  font: 600 11px var(--mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;

  &:hover {
    filter: brightness(1.06);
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

const ProjectStory = ({
  project,
  index,
  lang,
  onInspect,
  revealed,
  prefersReducedMotion,
}) => {
  const isReverse = index % 2 === 1;
  const { lead, accent } = splitTitle(project.title);
  const itemDelay = 0.1 + index * 0.14;

  return (
    <ProjectSpread
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
      animate={
        prefersReducedMotion || revealed
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 28 }
      }
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
      transition={{ duration: 0.56, delay: itemDelay, ease: EASE_INK }}
    >
      <SpreadRule
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { scaleX: 0.04 }}
        animate={
          prefersReducedMotion || revealed ? { scaleX: 1 } : { scaleX: 0.04 }
        }
        transition={{ duration: 0.56, delay: itemDelay, ease: EASE_INK }}
      />

      <MatOuterFrame
        type="button"
        $reverse={isReverse}
        onClick={() => onInspect(project)}
        aria-label={`Inspect ${project.title} details`}
        whileHover={prefersReducedMotion ? undefined : { y: -3 }}
      >
        <MatInnerFrame
          initial={
            prefersReducedMotion ? false : { clipPath: "inset(14% 0 14% 0)" }
          }
          animate={
            prefersReducedMotion || revealed
              ? { clipPath: "inset(0% 0 0% 0)" }
              : { clipPath: "inset(14% 0 14% 0)" }
          }
          transition={{
            duration: 0.68,
            delay: itemDelay + 0.06,
            ease: EASE_INK,
          }}
        >
          <MediaSealBadge>
            PLATE {String(index + 1).padStart(2, "0")} · LIVE
          </MediaSealBadge>
          <MediaParallax
            src={project.img}
            alt={`${project.title} interface preview`}
            loading="lazy"
            initial={prefersReducedMotion ? false : { scale: 1.08 }}
            animate={
              prefersReducedMotion || revealed ? { scale: 1 } : { scale: 1.08 }
            }
            transition={{
              duration: 0.72,
              delay: itemDelay + 0.08,
              ease: EASE_INK,
            }}
          />
          <MediaQuickHint>
            {lang === "id" ? "Lihat Detail +" : "Quick View +"}
          </MediaQuickHint>
        </MatInnerFrame>
      </MatOuterFrame>

      <NarrativeCol $reverse={isReverse}>
        <ProjectMeta>
          <span>
            <b>{String(index + 1).padStart(2, "0")}</b> / {project.category}
          </span>
          <span>{project.techs.length} MODULES</span>
        </ProjectMeta>

        <ProjectTitle>
          {lead ? <span className="lead">{lead}</span> : null}
          <em className="accent">{accent}</em>
        </ProjectTitle>

        <ProjectDesc>{pickLang(project.desc, lang)}</ProjectDesc>

        <TechLine aria-label="Technologies used">
          {project.techs.map((tech) => (
            <TechToken key={tech}>{tech}</TechToken>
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
    </ProjectSpread>
  );
};

const Projects = ({ lang = "en", bridge }) => {
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const { revealed, onReachCenter, onResetReveal, prefersReducedMotion } =
    useChapterReveal();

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
        revealed={revealed}
        onReachCenter={onReachCenter}
        onResetReveal={onResetReveal}
        rightSlot={
          <FilterPills
            options={PROJECT_FILTERS}
            value={filter}
            onChange={setFilter}
            layoutId="project-filter-pill"
            ariaLabel="Filter projects by category"
          />
        }
      />

      <StoryList>
        <AnimatePresence mode="wait">
          <StoryGroupMotion
            key={filter}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -12 }
            }
            transition={{ duration: 0.26, ease: EASE_INK }}
          >
            {items.map((project, index) => (
              <ProjectStory
                key={project.title}
                project={project}
                index={index}
                lang={lang}
                onInspect={setSelectedProject}
                revealed={revealed}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </StoryGroupMotion>
        </AnimatePresence>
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
                        : { opacity: 0, y: 16 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 10 }
                    }
                    transition={{ duration: 0.2 }}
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

                    <ModalImageWrap>
                      <ModalImage
                        src={selectedProject.img}
                        alt={`${selectedProject.title} full preview`}
                      />
                    </ModalImageWrap>

                    <ModalBody>
                      <h3>{selectedProject.title}</h3>
                      <p className="desc">{pickLang(selectedProject.desc, lang)}</p>

                      <HighlightList>
                        {pickLang(selectedProject.highlights, lang).map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </HighlightList>

                      <TechLine>
                        {selectedProject.techs.map((tech) => (
                          <TechToken key={tech}>{tech}</TechToken>
                        ))}
                      </TechLine>

                      <ModalFooter>
                        <SealPrimaryLink
                          href={selectedProject.link}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {lang === "id" ? "Buka Live Site ↗" : "Visit Live Site ↗"}
                        </SealPrimaryLink>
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
