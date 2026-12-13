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
import { pickLang } from "../utils/i18n";

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 40;
  padding: 12px 0 4px;
  pointer-events: none;
`;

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
  background: linear-gradient(90deg, var(--teal), var(--lime));
`;

const Bar = styled.div`
  pointer-events: auto;
  width: min(1440px, 91.6vw);
  margin: 0 auto;
  height: 58px;
  padding: 0 10px 0 18px;
  border-radius: 999px;
  border: 1px solid var(--nav-border);
  background: var(--nav-bg);
  backdrop-filter: blur(16px) saturate(165%);
  -webkit-backdrop-filter: blur(16px) saturate(165%);
  box-shadow: var(--nav-shadow);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  transition: background-color 0.25s ease, border-color 0.25s ease,
    box-shadow 0.25s ease;

  @media (max-width: 600px) {
    height: 54px;
    padding: 0 8px 0 14px;
  }
`;

const BrandGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
`;

const BrandLockup = styled.a`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 11px;
  min-width: 0;

  strong {
    display: block;
    letter-spacing: 0.1em;
    white-space: nowrap;
    font-size: 13px;
    font-weight: 700;
    color: var(--text-strong);

    @media (max-width: 430px) {
      font-size: 11.5px;
      letter-spacing: 0.06em;
    }
  }

  small {
    display: block;
    color: var(--dim);
    font: 10.5px var(--mono);
    letter-spacing: 0.1em;
    white-space: nowrap;
    margin-top: 1px;

    @media (max-width: 1240px) {
      display: none;
    }
  }
`;

const BrandMark = styled.span`
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  font: 500 italic 25px/1 var(--serif);
  letter-spacing: -0.05em;
  color: var(--lime);
  user-select: none;
`;

const StatusPill = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 5px 12px;
  border-radius: 999px;
  background: var(--surface-subtle);
  border: 1px solid var(--stroke);
  color: var(--muted);
  font: 11.5px var(--mono);
  letter-spacing: 0.08em;
  white-space: nowrap;

  @media (max-width: 1160px) {
    display: none;
  }
`;

const LivePulse = styled.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--lime);
  box-shadow: 0 0 10px rgba(var(--gold-rgb), 0.7);
`;

const StatusChapter = styled.span`
  color: var(--text-strong);
  font-weight: 500;
`;

const StatusDivider = styled.span`
  width: 1px;
  height: 11px;
  background: var(--stroke-strong);
`;

const RightCluster = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  flex-shrink: 0;
`;

const NavRail = styled.nav`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 4px;
  border-radius: 999px;
  background: var(--surface-subtle);
  border: 1px solid var(--stroke);

  @media (max-width: 920px) {
    display: none;
  }
`;

const NavLink = styled.a`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 11px;
  border-radius: 999px;
  font: 12px var(--mono);
  color: ${({ $active }) => ($active ? "var(--lime)" : "var(--muted)")};
  transition: color 0.18s ease;
  z-index: 1;

  span.idx {
    position: relative;
    z-index: 2;
    font-size: 10.5px;
    color: ${({ $active }) => ($active ? "var(--lime)" : "var(--dim)")};
    transition: color 0.18s ease;
  }

  span.lbl {
    position: relative;
    z-index: 2;
  }

  &:hover {
    color: ${({ $active }) => ($active ? "var(--lime)" : "var(--text-strong)")};
  }

  &:hover span.idx {
    color: var(--lime);
  }
`;

const ActivePill = styled(motion.span)`
  position: absolute;
  inset: 0;
  border-radius: 999px;
  background: var(--nav-pill-bg);
  border: 1px solid var(--nav-pill-border);
  z-index: 1;
`;

const LangSwitch = styled.div`
  display: inline-flex;
  align-items: center;
  padding: 3px;
  height: 36px;
  border-radius: 999px;
  border: 1px solid var(--stroke);
  background: var(--surface-subtle);

  @media (max-width: 480px) {
    display: none;
  }
`;

const LangBtn = styled.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  padding: 0 9px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  font: 600 11px var(--mono);
  letter-spacing: 0.06em;
  color: ${({ $active }) => ($active ? "var(--accent-ink)" : "var(--muted)")};
  cursor: pointer;
  z-index: 1;
  transition: color 0.18s ease;

  span.lbl {
    position: relative;
    z-index: 2;
  }

  &:hover {
    color: ${({ $active }) => ($active ? "var(--accent-ink)" : "var(--text-strong)")};
  }
`;

const LangPill = styled(motion.span)`
  position: absolute;
  inset: 0;
  border-radius: 999px;
  background: var(--lime);
  z-index: 1;
`;

const ThemeToggle = styled.button`
  display: inline-grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 999px;
  border: 1px solid var(--stroke);
  background: var(--surface-subtle);
  color: var(--text-soft);
  cursor: pointer;
  transition: color 0.18s ease, border-color 0.18s ease,
    background-color 0.18s ease, transform 0.18s ease;

  &:hover {
    color: var(--lime);
    border-color: rgba(var(--gold-rgb), 0.42);
    background: rgba(var(--gold-rgb), 0.08);
  }

  &:active {
    transform: scale(0.95);
  }
`;

const ResumeButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 15px;
  border-radius: 999px;
  border: 1px solid transparent;
  background: var(--lime);
  color: var(--accent-ink);
  font: 600 12px var(--mono);
  letter-spacing: 0.02em;
  white-space: nowrap;
  transition: transform 0.18s ease, filter 0.18s ease, box-shadow 0.18s ease;

  &:hover {
    filter: brightness(1.06);
    transform: translateY(-1px);
    box-shadow: 0 6px 18px rgba(var(--gold-rgb), 0.28);
  }

  @media (max-width: 920px) {
    display: none;
  }
`;

const MobileToggle = styled.button`
  display: none;
  align-items: center;
  gap: 7px;
  height: 36px;
  padding: 0 13px;
  border-radius: 999px;
  border: 1px solid var(--stroke-strong);
  background: var(--surface-subtle);
  font: 12px var(--mono);
  color: var(--text-strong);
  cursor: pointer;
  transition: border-color 0.18s ease, color 0.18s ease;

  &:hover {
    border-color: rgba(var(--gold-rgb), 0.42);
    color: var(--lime);
  }

  @media (max-width: 920px) {
    display: inline-flex;
  }
`;

const MobileDrawer = styled(motion.div)`
  display: none;
  pointer-events: auto;
  width: min(1440px, 91.6vw);
  margin: 8px auto 0;
  border-radius: 18px;
  border: 1px solid var(--nav-border);
  background: var(--nav-bg);
  backdrop-filter: blur(16px) saturate(165%);
  -webkit-backdrop-filter: blur(16px) saturate(165%);
  box-shadow: var(--nav-shadow);
  overflow: hidden;

  @media (max-width: 920px) {
    display: block;
  }
`;

const MobileInner = styled.div`
  padding: 12px;
  display: grid;
  gap: 6px;
`;

const MobileMetaRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 4px 8px 10px;
  margin-bottom: 2px;
  border-bottom: 1px solid var(--stroke);
  font: 11px var(--mono);
  letter-spacing: 0.08em;
  color: var(--muted);

  span.chapter {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    color: var(--text-strong);
  }
`;

const MobileLangRow = styled.div`
  display: none;
  align-items: center;
  justify-content: space-between;
  padding: 6px 8px 8px;
  border-bottom: 1px solid var(--stroke);
  font: 11px var(--mono);
  color: var(--muted);

  @media (max-width: 480px) {
    display: flex;
  }
`;

const MobileLangButtons = styled.div`
  display: inline-flex;
  gap: 4px;
  padding: 3px;
  border-radius: 999px;
  border: 1px solid var(--stroke);
  background: var(--surface-subtle);
`;

const MobileNavLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid
    ${({ $active }) => ($active ? "var(--nav-pill-border)" : "transparent")};
  background: ${({ $active }) =>
    $active ? "var(--nav-pill-bg)" : "transparent"};
  font: 12.5px var(--mono);
  color: ${({ $active }) => ($active ? "var(--lime)" : "var(--text-soft)")};
  transition: background-color 0.16s ease, color 0.16s ease;

  span.left {
    display: inline-flex;
    align-items: center;
    gap: 10px;
  }

  span.idx {
    font-size: 11px;
    color: ${({ $active }) => ($active ? "var(--lime)" : "var(--dim)")};
  }

  &:hover {
    background: var(--surface-subtle);
    color: var(--lime);
  }
`;

const MobileResumeButton = styled.a`
  margin-top: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 14px;
  border-radius: 12px;
  background: var(--lime);
  color: var(--accent-ink);
  font: 600 12.5px var(--mono);
`;

const formatWibClock = () => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const pick = (type) => parts.find((p) => p.type === type)?.value ?? "00";
  return `${pick("hour")}.${pick("minute")}.${pick("second")} WIB`;
};

const CHAPTER_LABELS = {
  en: {
    top: "CH.00 · OVERVIEW",
    about: "CH.01 · ABOUT",
    experience: "CH.02 · EXPERIENCE",
    projects: "CH.03 · PROJECTS",
    contact: "CH.04 · CONTACT",
  },
  id: {
    top: "CH.00 · RINGKASAN",
    about: "CH.01 · TENTANG",
    experience: "CH.02 · PENGALAMAN",
    projects: "CH.03 · PROYEK",
    contact: "CH.04 · KONTAK",
  },
};

const SunIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.9" />
    <path
      d="M12 2.5v2.2M12 19.3v2.2M4.93 4.93l1.56 1.56M17.51 17.51l1.56 1.56M2.5 12h2.2M19.3 12h2.2M4.93 19.07l1.56-1.56M17.51 6.49l1.56-1.56"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
  </svg>
);

const MoonIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M20.4 14.6A8.6 8.6 0 0 1 9.4 3.6a8.6 8.6 0 1 0 11 11Z"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const MenuIcon = ({ open }) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    {open ? (
      <path
        d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    ) : (
      <path
        d="M2.5 5h11M2.5 11h11"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    )}
  </svg>
);

const Navigation = ({
  activeSection = "top",
  theme = "dark",
  onToggleTheme,
  lang = "en",
  onChangeLang,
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
        ? "Beralih ke mode gelap"
        : "Beralih ke mode terang"
      : isLight
        ? "Switch to dark mode"
        : "Switch to light mode";
  const labels = CHAPTER_LABELS[lang] || CHAPTER_LABELS.en;

  return (
    <>
      <ProgressTrack aria-hidden="true">
        <ProgressBar
          style={prefersReducedMotion ? { scaleX: 1 } : { scaleX }}
        />
      </ProgressTrack>

      <Header>
        <Bar>
          <BrandGroup>
            <BrandLockup href="#top" aria-label={profile.name}>
              <BrandMark aria-hidden="true">FS</BrandMark>
              <div>
                <strong>{profile.brand}</strong>
                <small>{profile.role.toUpperCase()}</small>
              </div>
            </BrandLockup>

            <StatusPill aria-label="Active chapter and Surabaya time">
              <LivePulse aria-hidden="true" />
              <StatusChapter>
                {labels[activeSection] || labels.top}
              </StatusChapter>
              <StatusDivider aria-hidden="true" />
              <span>{clock}</span>
            </StatusPill>
          </BrandGroup>

          <RightCluster>
            <NavRail aria-label="Primary navigation">
              {myData.navigation.map((item) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <NavLink
                    key={item.href}
                    href={item.href}
                    $active={isActive}
                    aria-current={isActive ? "location" : undefined}
                  >
                    {isActive ? (
                      <ActivePill
                        layoutId="active-nav-pill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 32 }
                        }
                      />
                    ) : null}
                    <span className="idx">{item.index}</span>
                    <span className="lbl">{pickLang(item.label, lang)}</span>
                  </NavLink>
                );
              })}
            </NavRail>

            <LangSwitch role="group" aria-label="Language switcher">
              {["en", "id"].map((code) => {
                const active = lang === code;
                return (
                  <LangBtn
                    key={code}
                    type="button"
                    $active={active}
                    aria-pressed={active}
                    onClick={() => onChangeLang?.(code)}
                  >
                    {active ? (
                      <LangPill
                        layoutId="active-lang-pill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 32 }
                        }
                      />
                    ) : null}
                    <span className="lbl">{code.toUpperCase()}</span>
                  </LangBtn>
                );
              })}
            </LangSwitch>

            <ThemeToggle
              type="button"
              onClick={onToggleTheme}
              aria-label={themeLabel}
              aria-pressed={isLight}
              title={themeLabel}
            >
              {isLight ? <MoonIcon /> : <SunIcon />}
            </ThemeToggle>

            <ResumeButton
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
            >
              Resume ↗
            </ResumeButton>

            <MobileToggle
              type="button"
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <MenuIcon open={menuOpen} />
              <span>{menuOpen ? (lang === "id" ? "Tutup" : "Close") : "Menu"}</span>
            </MobileToggle>
          </RightCluster>
        </Bar>

        <AnimatePresence>
          {menuOpen ? (
            <MobileDrawer
              initial={
                prefersReducedMotion ? false : { opacity: 0, y: -8, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -6, scale: 0.98 }
              }
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <MobileInner>
                <MobileMetaRow>
                  <span className="chapter">
                    <LivePulse aria-hidden="true" />
                    {labels[activeSection] || labels.top}
                  </span>
                  <span>{clock}</span>
                </MobileMetaRow>

                <MobileLangRow>
                  <span>{lang === "id" ? "BAHASA" : "LANGUAGE"}</span>
                  <MobileLangButtons role="group" aria-label="Mobile language switcher">
                    {["en", "id"].map((code) => {
                      const active = lang === code;
                      return (
                        <LangBtn
                          key={code}
                          type="button"
                          $active={active}
                          aria-pressed={active}
                          onClick={() => onChangeLang?.(code)}
                        >
                          {active ? <LangPill layoutId="mobile-lang-pill" /> : null}
                          <span className="lbl">{code.toUpperCase()}</span>
                        </LangBtn>
                      );
                    })}
                  </MobileLangButtons>
                </MobileLangRow>

                {myData.navigation.map((item) => {
                  const isActive = activeSection === item.href.slice(1);
                  return (
                    <MobileNavLink
                      key={item.href}
                      href={item.href}
                      $active={isActive}
                      onClick={() => setMenuOpen(false)}
                    >
                      <span className="left">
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
