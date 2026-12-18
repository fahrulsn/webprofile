/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import styled from "styled-components";
import { myData } from "../assets/data";
import { getChapterById } from "../utils/chapters";
import { pickLang } from "../utils/i18n";
import { EASE_INK } from "../utils/motion";

const ProgressTrack = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  z-index: 50;
  pointer-events: none;
  overflow: hidden;
`;

const ProgressBar = styled(motion.div)`
  height: 100%;
  width: 100%;
  transform-origin: left center;
  background: linear-gradient(90deg, var(--cinnabar), var(--silver));
`;

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 40;
  background: var(--nav-bg);
  border-bottom: 1.5px solid var(--stroke-strong);
  box-shadow: 0 3px 0 var(--night), 0 4px 0 var(--stroke);
  transition: background-color 0.25s ease, border-color 0.25s ease;
`;

const Bar = styled.div`
  width: min(1220px, calc(100vw - 188px));
  margin: 0 auto;
  padding: 0 clamp(0px, 2vw, 24px);
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  @media (max-width: 1119px) {
    width: min(1240px, 90vw);
    padding: 0;
  }

  @media (max-width: 700px) {
    width: 92vw;
    height: 54px;
  }
`;

const BrandLockup = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  min-width: 0;

  @media (max-width: 480px) {
    gap: 8px;
  }
`;

const MobileSeal = styled.span`
  display: grid;
  width: 30px;
  height: 30px;
  flex-shrink: 0;
  background: var(--cinnabar);
  color: var(--accent-ink);
  font: 700 11px var(--mono);
  letter-spacing: 0.04em;
  place-items: center;
  border: 1.5px solid var(--text-strong);
  box-shadow: var(--hard-shadow-sm);
  transform: rotate(-2deg);

  @media (max-width: 480px) {
    width: 26px;
    height: 26px;
    font-size: 10px;
  }
`;

const BrandText = styled.div`
  display: flex;
  align-items: baseline;
  gap: 14px;
  min-width: 0;

  strong {
    font-family: var(--serif);
    font-size: clamp(18px, 1.8vw, 22px);
    font-weight: 700;
    letter-spacing: 0.06em;
    color: var(--text-strong);
    white-space: nowrap;

    @media (max-width: 480px) {
      font-size: 14.5px;
      letter-spacing: 0.03em;
    }
  }

  span.meta {
    font: 10.5px var(--mono);
    letter-spacing: 0.14em;
    color: var(--muted);
    text-transform: uppercase;
    white-space: nowrap;

    @media (max-width: 760px) {
      display: none;
    }
  }
`;

const RightCluster = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  flex-shrink: 0;

  @media (max-width: 600px) {
    gap: 8px;
  }
`;

const TabletChapterNote = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font: 10.5px var(--mono);
  letter-spacing: 0.12em;
  color: var(--muted);
  text-transform: uppercase;
  overflow: hidden;

  i {
    width: 5px;
    height: 5px;
    background: var(--cinnabar);
    transform: rotate(45deg);
    flex-shrink: 0;
  }

  @media (max-width: 960px) {
    display: none;
  }
`;

const ChapterNoteSlot = styled(motion.span)`
  display: inline-block;
  white-space: nowrap;
`;

const LangSwitch = styled.div`
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--stroke-strong);
  background: var(--panel);
  box-shadow: var(--hard-shadow-sm);

  @media (max-width: 480px) {
    display: none;
  }
`;

const LangBtn = styled.button`
  padding: 5px 9px;
  border: 0;
  background: ${({ $active }) => ($active ? "var(--text-strong)" : "transparent")};
  color: ${({ $active }) => ($active ? "var(--night)" : "var(--muted)")};
  font: 600 10.5px var(--mono);
  letter-spacing: 0.08em;
  cursor: pointer;
  transition: background-color 0.16s ease, color 0.16s ease;

  &:hover {
    color: ${({ $active }) => ($active ? "var(--night)" : "var(--text-strong)")};
  }
`;

const ThemeToggle = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 30px;
  padding: 0 10px;
  border: 1px solid var(--stroke-strong);
  background: var(--panel);
  color: var(--text-soft);
  font: 700 10.5px var(--mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow: var(--hard-shadow-sm);
  transition: border-color 0.18s ease, color 0.18s ease, transform 0.16s ease;

  &:hover {
    border-color: var(--cinnabar);
    color: var(--text-strong);
    transform: translate(-1px, -1px);
  }

  span.mode-lbl {
    @media (max-width: 640px) {
      display: none;
    }
  }
`;

const ResumeButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 12px;
  border: 1.5px solid var(--cinnabar);
  background: rgba(var(--cinnabar-rgb), 0.12);
  color: var(--text-strong);
  font: 700 10.5px var(--mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  white-space: nowrap;
  box-shadow: var(--hard-shadow-sm);
  transition: background-color 0.18s ease, border-color 0.18s ease;

  &:hover {
    background: var(--cinnabar);
    border-color: var(--cinnabar);
    color: var(--accent-ink);
  }

  @media (max-width: 1119px) {
    display: none;
  }
`;

const MobileToggle = styled.button`
  display: none;
  align-items: center;
  gap: 7px;
  height: 30px;
  padding: 0 10px;
  border: 1px solid var(--stroke-strong);
  background: var(--surface-subtle);
  font: 500 10.5px var(--mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-strong);
  cursor: pointer;

  @media (max-width: 1119px) {
    display: inline-flex;
  }
`;

const MobileDrawer = styled(motion.div)`
  display: none;
  border-top: 1px solid var(--stroke);
  background: var(--panel);

  @media (max-width: 1119px) {
    display: block;
  }
`;

const MobileInner = styled.div`
  width: min(1240px, 90vw);
  margin: 0 auto;
  padding: 14px 0 18px;
  display: grid;
  gap: 6px;

  @media (max-width: 700px) {
    width: 92vw;
  }
`;

const MobileMetaRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 10px;
  margin-bottom: 4px;
  border-bottom: 1px solid var(--stroke);
  font: 10.5px var(--mono);
  letter-spacing: 0.1em;
  color: var(--muted);
`;

const MobileLangRow = styled.div`
  display: none;
  justify-content: space-between;
  align-items: center;
  padding: 6px 0 10px;
  border-bottom: 1px solid var(--stroke);
  font: 10.5px var(--mono);
  color: var(--muted);

  @media (max-width: 480px) {
    display: flex;
  }
`;

const MobileNavLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  border-left: 2px solid
    ${({ $active }) => ($active ? "var(--cinnabar)" : "transparent")};
  background: ${({ $active }) =>
    $active ? "rgba(var(--cinnabar-rgb), 0.1)" : "transparent"};
  font: 12px var(--mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ $active }) => ($active ? "var(--text-strong)" : "var(--muted)")};

  span.idx {
    color: var(--cinnabar);
    margin-right: 10px;
  }
`;

const MobileResumeButton = styled.a`
  margin-top: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px 14px;
  background: var(--cinnabar);
  color: var(--accent-ink);
  font: 600 11.5px var(--mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;

const formatWibClock = () => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const byType = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  return `${byType.hour}:${byType.minute}:${byType.second} WIB`;
};

const SunIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
    <path
      d="M12 2.5v2.2M12 19.3v2.2M4.93 4.93l1.56 1.56M17.51 17.51l1.56 1.56M2.5 12h2.2M19.3 12h2.2M4.93 19.07l1.56-1.56M17.51 6.49l1.56-1.56"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const MoonIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M20.4 14.6A8.6 8.6 0 0 1 9.4 3.6a8.6 8.6 0 1 0 11 11Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const MenuIcon = ({ open }) => (
  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    {open ? (
      <path
        d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    ) : (
      <path d="M2 5h12M2 11h12" stroke="currentColor" strokeWidth="1.6" />
    )}
  </svg>
);

const Navigation = ({
  activeSection = "top",
  theme = "dark",
  onToggleTheme,
  lang = "en",
  onChangeLang,
  onNavigateChapter,
}) => {
  const [clock, setClock] = useState(formatWibClock);
  const [menuOpen, setMenuOpen] = useState(false);
  const profile = myData.biodata[0];
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const timer = setInterval(() => setClock(formatWibClock()), 1000);
    return () => clearInterval(timer);
  }, []);

  const isLight = theme === "light";
  const themeLabel =
    lang === "id"
      ? isLight
        ? "Beralih ke mode tinta gelap"
        : "Beralih ke mode kertas terang"
      : isLight
        ? "Switch to dark ink mode"
        : "Switch to light paper mode";
  const activeChapter = getChapterById(activeSection);
  const activeChapterLabel = pickLang(activeChapter.navLabel, lang);

  const handleChapterLink = (event, chapterId, closeDrawer = false) => {
    if (closeDrawer) setMenuOpen(false);
    if (!onNavigateChapter) return;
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
    onNavigateChapter(chapterId);
  };

  return (
    <>
      <ProgressTrack aria-hidden="true">
        <ProgressBar
          style={prefersReducedMotion ? { scaleX: 1 } : { scaleX }}
        />
      </ProgressTrack>

      <Header>
        <Bar>
          <BrandLockup
            href="#top"
            aria-label={profile.name}
            onClick={(e) => handleChapterLink(e, "top")}
          >
            <MobileSeal aria-hidden="true">FS</MobileSeal>
            <BrandText>
              <strong>{profile.brand}</strong>
              <span className="meta">
                {profile.role.toUpperCase()} · {clock}
              </span>
            </BrandText>
          </BrandLockup>

          <RightCluster>
            <TabletChapterNote>
              <i aria-hidden="true" />
              <AnimatePresence mode="wait" initial={false}>
                <ChapterNoteSlot
                  key={`${activeSection}-${lang}`}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 7 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -7 }
                  }
                  transition={{ duration: 0.2, ease: EASE_INK }}
                >
                  {activeChapterLabel}
                </ChapterNoteSlot>
              </AnimatePresence>
            </TabletChapterNote>

            <LangSwitch role="group" aria-label="Language switcher">
              {["en", "id"].map((code) => (
                <LangBtn
                  key={code}
                  type="button"
                  $active={lang === code}
                  aria-pressed={lang === code}
                  onClick={() => onChangeLang?.(code)}
                >
                  {code.toUpperCase()}
                </LangBtn>
              ))}
            </LangSwitch>

            <ThemeToggle
              type="button"
              onClick={onToggleTheme}
              aria-label={themeLabel}
              aria-pressed={isLight}
              title={themeLabel}
            >
              {isLight ? <MoonIcon /> : <SunIcon />}
              <span className="mode-lbl">{isLight ? "Paper" : "Ink"}</span>
            </ThemeToggle>

            <ResumeButton
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
            >
              Resume PDF ↗
            </ResumeButton>

            <MobileToggle
              type="button"
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <MenuIcon open={menuOpen} />
              <span>{menuOpen ? (lang === "id" ? "Tutup" : "Close") : "Index"}</span>
            </MobileToggle>
          </RightCluster>
        </Bar>

        <AnimatePresence>
          {menuOpen ? (
            <MobileDrawer
              initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
            >
              <MobileInner>
                <MobileMetaRow>
                  <span>{activeChapterLabel}</span>
                  <span>{clock}</span>
                </MobileMetaRow>

                <MobileLangRow>
                  <span>{lang === "id" ? "BAHASA" : "LANGUAGE"}</span>
                  <div style={{ display: "inline-flex", border: "1px solid var(--stroke)" }}>
                    {["en", "id"].map((code) => (
                      <LangBtn
                        key={code}
                        type="button"
                        $active={lang === code}
                        aria-pressed={lang === code}
                        onClick={() => onChangeLang?.(code)}
                      >
                        {code.toUpperCase()}
                      </LangBtn>
                    ))}
                  </div>
                </MobileLangRow>

                {myData.navigation.map((item) => {
                  const targetId = item.href.slice(1);
                  const isActive = activeSection === targetId;
                  return (
                    <MobileNavLink
                      key={item.href}
                      href={item.href}
                      $active={isActive}
                      onClick={(e) => handleChapterLink(e, targetId, true)}
                    >
                      <span>
                        <span className="idx">{item.index}</span>
                        <span>{pickLang(item.label, lang)}</span>
                      </span>
                      <span aria-hidden="true">↗</span>
                    </MobileNavLink>
                  );
                })}

                <MobileResumeButton
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMenuOpen(false)}
                >
                  Resume PDF ↗
                </MobileResumeButton>
              </MobileInner>
            </MobileDrawer>
          ) : null}
        </AnimatePresence>
      </Header>
    </>
  );
};

export default Navigation;
