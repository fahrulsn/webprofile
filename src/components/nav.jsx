/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import styled from "styled-components";
import { myData } from "../assets/data";

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 40;
  border-bottom: 1px solid var(--stroke);
  background: rgba(8, 13, 18, 0.88);
  backdrop-filter: blur(10px);
`;

const ProgressTrack = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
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
  width: min(1440px, 91.6vw);
  margin: 0 auto;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
`;

const BrandLockup = styled.a`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;

  strong {
    display: block;
    letter-spacing: 0.11em;
    white-space: nowrap;
    font-size: 14px;
    font-weight: 700;
    color: var(--text);
  }

  small {
    display: block;
    color: var(--dim);
    font: 11px var(--mono);
    letter-spacing: 0.11em;
    white-space: nowrap;
    margin-top: 2px;
  }
`;

const BrandMark = styled.span`
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  font: 500 italic 26px/1 var(--serif);
  letter-spacing: -0.05em;
  color: var(--lime);
  user-select: none;
`;

const CenterStatus = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  color: rgb(158, 176, 178);
  font: 12px var(--mono);
  letter-spacing: 0.08em;
  white-space: nowrap;

  @media (max-width: 1020px) {
    display: none;
  }
`;

const LivePulse = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--lime);
  box-shadow: 0 0 12px rgba(181, 237, 104, 0.7);
`;

const Divider = styled.span`
  width: 1px;
  height: 15px;
  background: var(--stroke-strong);
  margin: 0 2px;
`;

const Actions = styled.nav`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;

  &:hover .onHover:not(:hover) {
    opacity: 0.42;
  }

  @media (max-width: 820px) {
    display: none;
  }
`;

const NavButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 11px;
  border: 1px solid
    ${({ $active }) => ($active ? "rgba(181, 237, 104, 0.42)" : "var(--stroke)")};
  background: ${({ $active }) =>
    $active ? "rgba(181, 237, 104, 0.06)" : "rgba(255, 255, 255, 0.02)"};
  border-radius: 3px;
  font: 12px var(--mono);
  color: ${({ $active }) => ($active ? "var(--lime)" : "var(--muted)")};
  transition: color 0.18s ease, border-color 0.18s ease, background 0.18s ease, opacity 0.2s ease;

  span {
    color: ${({ $active }) => ($active ? "var(--lime)" : "var(--dim)")};
    font-size: 11px;
  }

  &:hover {
    color: var(--lime);
    border-color: rgba(181, 237, 104, 0.4);
    background: rgba(181, 237, 104, 0.04);
  }

  &:hover span {
    color: var(--lime);
  }
`;

const ResumeButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 12px;
  border: 1px solid rgba(181, 237, 104, 0.4);
  background: rgba(181, 237, 104, 0.06);
  border-radius: 3px;
  font: 500 12px var(--mono);
  color: var(--lime);
  transition: background 0.18s ease, border-color 0.18s ease;

  &:hover {
    background: rgba(181, 237, 104, 0.13);
    border-color: var(--lime);
  }
`;

const MobileToggle = styled.button`
  display: none;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border: 1px solid var(--stroke-strong);
  background: rgba(255, 255, 255, 0.02);
  border-radius: 3px;
  font: 12px var(--mono);
  color: var(--text);
  cursor: pointer;

  @media (max-width: 820px) {
    display: inline-flex;
  }
`;

const MobileDrawer = styled.div`
  display: none;
  border-top: 1px solid var(--stroke);
  background: var(--panel);

  @media (max-width: 820px) {
    display: ${({ $open }) => ($open ? "block" : "none")};
  }
`;

const MobileInner = styled.div`
  width: min(1440px, 91.6vw);
  margin: 0 auto;
  padding: 12px 0 16px;
  display: grid;
  gap: 8px;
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
  top: "CH.00 · OVERVIEW",
  about: "CH.01 · ABOUT",
  experience: "CH.02 · EXPERIENCE",
  projects: "CH.03 · PROJECTS",
  contact: "CH.04 · CONTACT",
};

const Navigation = ({ activeSection = "top" }) => {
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

  return (
    <Header>
      <Bar>
        <BrandLockup href="#top" aria-label={profile.name}>
          <BrandMark aria-hidden="true">FS</BrandMark>
          <div>
            <strong>{profile.brand}</strong>
            <small>{profile.brandSub}</small>
          </div>
        </BrandLockup>

        <CenterStatus aria-label="Active chapter and Surabaya time">
          <LivePulse aria-hidden="true" />
          <span>{CHAPTER_LABELS[activeSection] || CHAPTER_LABELS.top}</span>
          <Divider aria-hidden="true" />
          <span>{clock}</span>
        </CenterStatus>

        <Actions aria-label="Primary navigation">
          {myData.navigation.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <NavButton
                key={item.href}
                href={item.href}
                className="onHover"
                $active={isActive}
                aria-current={isActive ? "location" : undefined}
              >
                <span>{item.index}</span>
                {item.label}
              </NavButton>
            );
          })}
          <ResumeButton
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
          >
            Resume ↗
          </ResumeButton>
        </Actions>

        <MobileToggle
          type="button"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? "Close" : "Menu"}
        </MobileToggle>
      </Bar>

      <MobileDrawer $open={menuOpen}>
        <MobileInner>
          {myData.navigation.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <NavButton
                key={item.href}
                href={item.href}
                $active={isActive}
                onClick={() => setMenuOpen(false)}
              >
                <span>{item.index}</span>
                {item.label}
              </NavButton>
            );
          })}
          <ResumeButton
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            Resume PDF ↗
          </ResumeButton>
        </MobileInner>
      </MobileDrawer>

      <ProgressTrack aria-hidden="true">
        <ProgressBar
          style={prefersReducedMotion ? { scaleX: 1 } : { scaleX }}
        />
      </ProgressTrack>
    </Header>
  );
};

export default Navigation;
