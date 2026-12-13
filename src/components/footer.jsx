/* eslint-disable react/prop-types */
import { useMemo, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import styled from "styled-components";
import { myData } from "../assets/data";
import IconGithub from "../assets/icons/github";
import IconLinkedin from "../assets/icons/linkedin";
import IconInstagram from "../assets/icons/instagram";
import { pickLang } from "../utils/i18n";
import ScrollChapterBridge from "./ScrollChapterBridge";

const Section = styled.footer`
  position: relative;
  display: flex;
  flex-direction: column;
  scroll-margin-top: 86px;
  padding: clamp(56px, 7.5vh, 96px) 0 clamp(72px, 9vh, 112px);
`;

const Meta = styled.span`
  font: 12px var(--mono);
  color: var(--dim);
`;

const FooterStage = styled.div`
  width: 100%;
  padding: clamp(40px, 6vh, 72px) 0 clamp(44px, 6.5vh, 76px);
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(300px, 1fr);
  gap: clamp(32px, 5vw, 72px);
  align-items: start;

  @media (max-width: 940px) {
    grid-template-columns: 1fr;
    gap: 32px;
  }
`;

const LeftStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 28px;
  min-width: 0;
`;

const StatementBlock = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: clamp(4px, 0.8vh, 10px);
  min-width: 0;
`;

const OpenKicker = styled(motion.span)`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-family: var(--sans);
  font-weight: 400;
  font-size: clamp(11px, 1.05vw, 15px);
  line-height: 1.25;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--muted);

  &::before {
    content: "";
    width: 18px;
    height: 1px;
    background: rgba(var(--teal-rgb), 0.7);
  }
`;

const FocusedRow = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  gap: clamp(14px, 2vw, 28px);
`;

const FocusedWord = styled(motion.span)`
  display: inline-block;
  padding-left: 0.1em;
  font-family: var(--serif);
  font-style: italic;
  font-weight: 400;
  font-size: clamp(46px, 5.8vw, 84px);
  line-height: 0.94;
  letter-spacing: -0.03em;
  color: var(--lime);
  text-shadow: var(--title-glow);
`;

const AccentRule = styled(motion.span)`
  flex: 1;
  max-width: clamp(90px, 16vw, 240px);
  height: 1px;
  margin-top: 0.2em;
  transform-origin: left center;
  background: linear-gradient(
    90deg,
    rgba(var(--gold-rgb), 0.78),
    rgba(var(--teal-rgb), 0.2) 60%,
    transparent
  );

  @media (max-width: 520px) {
    max-width: 84px;
  }
`;

const CollabHeadline = styled(motion.h3)`
  padding-left: clamp(0px, 2.8vw, 44px);
  font-family: var(--sans);
  font-weight: 600;
  font-size: clamp(28px, 3.6vw, 50px);
  line-height: 1.05;
  letter-spacing: -0.035em;
  color: var(--text-strong);

  @media (max-width: 860px) {
    padding-left: 0;
  }
`;

const RoleByline = styled(motion.p)`
  margin-top: clamp(8px, 1.2vh, 14px);
  color: var(--muted);
  font-size: 13.5px;
  line-height: 1.6;
  max-width: 56ch;
`;

const ChannelIndex = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
`;

const DirectoryLabel = styled.span`
  font: 11px var(--mono);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--dim);
`;

const ChannelList = styled.div`
  display: flex;
  flex-direction: column;
`;

const ChannelRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid var(--stroke);

  &:first-child {
    border-top: 1px solid var(--stroke);
  }
`;

const ChannelAnchor = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font: 400 18px var(--serif);
  color: var(--text-strong);
  transition: color 0.18s ease, transform 0.18s ease;

  svg {
    color: var(--teal);
    flex-shrink: 0;
  }

  &:hover {
    color: var(--lime);
    transform: translateX(3px);
  }
`;

const ChannelActions = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
`;

const CopyBadge = styled.button`
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid
    ${({ $copied }) =>
      $copied ? "rgba(var(--gold-rgb), 0.55)" : "var(--stroke)"};
  background: ${({ $copied }) =>
    $copied ? "rgba(var(--gold-rgb), 0.12)" : "var(--surface-subtle)"};
  font: 11px var(--mono);
  color: ${({ $copied }) => ($copied ? "var(--lime)" : "var(--muted)")};
  cursor: pointer;
  transition: border-color 0.16s ease, color 0.16s ease,
    background-color 0.16s ease;

  &:hover {
    border-color: rgba(var(--gold-rgb), 0.45);
    color: var(--lime);
  }
`;

const BriefCard = styled.form`
  border-radius: 14px;
  border: 1px solid var(--nav-border);
  background: var(--nav-bg);
  backdrop-filter: blur(12px);
  padding: clamp(18px, 2.5vw, 24px);
  display: flex;
  flex-direction: column;
  gap: 16px;
  box-shadow: var(--nav-shadow);
`;

const BriefHead = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  span.kicker {
    font: 11px var(--mono);
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--teal);
  }

  h4 {
    font: 500 19px/1.2 var(--serif);
    font-style: italic;
    color: var(--text-strong);
  }

  p {
    font-size: 12.5px;
    color: var(--muted);
  }
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  label.group-lbl {
    font: 10.5px var(--mono);
    letter-spacing: 0.11em;
    text-transform: uppercase;
    color: var(--dim);
  }
`;

const ChipGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
`;

const ToggleChip = styled.button`
  padding: 6px 11px;
  border-radius: 999px;
  border: 1px solid
    ${({ $selected }) =>
      $selected ? "rgba(var(--gold-rgb), 0.55)" : "var(--stroke-strong)"};
  background: ${({ $selected }) =>
    $selected ? "var(--nav-pill-bg)" : "var(--surface-subtle)"};
  font: 11.5px var(--mono);
  color: ${({ $selected }) => ($selected ? "var(--lime)" : "var(--text-soft)")};
  cursor: pointer;
  transition: border-color 0.16s ease, background-color 0.16s ease,
    color 0.16s ease;

  &:hover {
    border-color: rgba(var(--gold-rgb), 0.45);
    color: var(--lime);
  }
`;

const BriefInput = styled.input`
  width: 100%;
  padding: 9px 12px;
  border-radius: 8px;
  border: 1px solid var(--stroke-strong);
  background: var(--surface-subtle);
  font: 13px var(--sans);
  color: var(--text-strong);
  transition: border-color 0.18s ease;

  &::placeholder {
    color: var(--dim);
  }

  &:focus {
    outline: none;
    border-color: var(--lime);
  }
`;

const PreviewBox = styled.pre`
  margin: 0;
  padding: 12px 14px;
  border-radius: 8px;
  border: 1px solid var(--stroke);
  background: var(--surface-subtle);
  font: 11.5px/1.6 var(--mono);
  color: var(--text-soft);
  white-space: pre-wrap;
  word-break: break-word;
`;

const BriefActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
`;

const CopyBriefBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 16px;
  border-radius: 999px;
  border: 0;
  background: var(--lime);
  color: var(--accent-ink);
  font: 600 12px var(--mono);
  cursor: pointer;
  transition: transform 0.16s ease, filter 0.16s ease;

  &:hover {
    filter: brightness(1.06);
    transform: translateY(-1px);
  }
`;

const LinkedInBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid var(--stroke-strong);
  font: 11.5px var(--mono);
  color: var(--text-strong);
  transition: border-color 0.16s ease, color 0.16s ease;

  &:hover {
    border-color: var(--lime);
    color: var(--lime);
  }
`;

const FootBar = styled(motion.div)`
  border-top: 1px solid var(--stroke);
  padding: 18px 0 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px 24px;
  font: 11px var(--mono);
  letter-spacing: 0.08em;
  color: var(--dim);
`;

const ICONS = {
  linkedin: IconLinkedin,
  github: IconGithub,
  instagram: IconInstagram,
};

const copyToClipboard = async (text) => {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "absolute";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
};

const Footer = ({ lang = "en", bridge }) => {
  const footerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const profile = myData.biodata[0];

  const [copiedKey, setCopiedKey] = useState("");
  const [selectedScopes, setSelectedScopes] = useState(["app"]);
  const [selectedStacks, setSelectedStacks] = useState(["Android", "React"]);
  const [senderName, setSenderName] = useState("");
  const [briefCopied, setBriefCopied] = useState(false);

  const toggleItem = (list, setList, value) => {
    setList(
      list.includes(value) ? list.filter((x) => x !== value) : [...list, value]
    );
  };

  const briefText = useMemo(() => {
    const scopeLabels = myData.briefBuilder.scopes
      .filter((s) => selectedScopes.includes(s.id))
      .map((s) => pickLang(s.label, lang));
    const scopeStr = scopeLabels.length
      ? scopeLabels.join(", ")
      : lang === "id"
        ? "Diskusi umum"
        : "General inquiry";
    const stackStr = selectedStacks.length
      ? selectedStacks.join(" · ")
      : "Flexible";
    const who = senderName.trim() || (lang === "id" ? "[Nama / Tim]" : "[Your Name / Team]");
    if (lang === "id") {
      return `Halo Fahrul,\nSaya ${who} ingin berdiskusi tentang: ${scopeStr}.\nFokus teknologi: ${stackStr}.`;
    }
    return `Hi Fahrul,\nI'm ${who} reaching out regarding: ${scopeStr}.\nTarget stack: ${stackStr}.`;
  }, [lang, selectedScopes, selectedStacks, senderName]);

  const handleCopyHandle = async (key, handle) => {
    try {
      await copyToClipboard(`@${handle}`);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(""), 1800);
    } catch {
      // Ignore clipboard errors in restricted contexts.
    }
  };

  const handleCopyBrief = async (e) => {
    e.preventDefault();
    try {
      await copyToClipboard(briefText);
      setBriefCopied(true);
      window.setTimeout(() => setBriefCopied(false), 2200);
    } catch {
      // Ignore clipboard errors in restricted contexts.
    }
  };

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start 94%", "end 98%"],
  });

  const kickerX = useTransform(scrollYProgress, [0.06, 0.6], [-24, 0]);
  const kickerOpacity = useTransform(scrollYProgress, [0.04, 0.52], [0.2, 1]);
  const focusedX = useTransform(scrollYProgress, [0.1, 0.72], [-34, 0]);
  const focusedScale = useTransform(scrollYProgress, [0.1, 0.72], [0.92, 1]);
  const accentRuleScale = useTransform(scrollYProgress, [0.18, 0.78], [0.08, 1]);
  const headlineX = useTransform(scrollYProgress, [0.16, 0.78], [28, 0]);
  const headlineY = useTransform(scrollYProgress, [0.16, 0.78], [22, 0]);
  const channelY = useTransform(scrollYProgress, [0.18, 0.86], [36, 0]);
  const channelOpacity = useTransform(scrollYProgress, [0.14, 0.78], [0.18, 1]);
  const footOpacity = useTransform(scrollYProgress, [0.4, 0.96], [0.25, 1]);
  const footY = useTransform(scrollYProgress, [0.4, 0.96], [14, 0]);

  return (
    <Section id="contact" ref={footerRef}>
      <ScrollChapterBridge
        bridge={bridge || myData.storyBridges[3]}
        lang={lang}
        index="04"
        eyebrow={lang === "id" ? "SINYAL & TAUTAN" : "SIGNAL & LINKS"}
        title={lang === "id" ? "Hubungi Saya" : "Connect"}
        rightSlot={<Meta>Surabaya, ID · WIB (UTC+7)</Meta>}
      />

      <FooterStage>
        <LeftStack>
          <StatementBlock>
            <OpenKicker
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: kickerX, opacity: kickerOpacity }
              }
            >
              {lang === "id" ? "Terbuka untuk" : "Open for"}
            </OpenKicker>
            <FocusedRow>
              <FocusedWord
                style={
                  prefersReducedMotion
                    ? undefined
                    : { x: focusedX, scale: focusedScale, opacity: kickerOpacity }
                }
              >
                {lang === "id" ? "kolaborasi" : "focused"}
              </FocusedWord>
              <AccentRule
                aria-hidden="true"
                style={
                  prefersReducedMotion ? undefined : { scaleX: accentRuleScale }
                }
              />
            </FocusedRow>
            <CollabHeadline
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: headlineX, y: headlineY, opacity: channelOpacity }
              }
            >
              {lang === "id"
                ? "rekayasa perangkat lunak & TI."
                : "engineering & IT collaborations."}
            </CollabHeadline>
            <RoleByline
              style={
                prefersReducedMotion ? undefined : { opacity: channelOpacity }
              }
            >
              {profile.currentRole} at {profile.currentCompany} ·{" "}
              {profile.location}
            </RoleByline>
          </StatementBlock>

          <ChannelIndex
            style={
              prefersReducedMotion
                ? undefined
                : { y: channelY, opacity: channelOpacity }
            }
          >
            <DirectoryLabel>
              {lang === "id"
                ? "Kanal Langsung · Klik untuk salin handle"
                : "Direct Channels · Click to copy handle"}
            </DirectoryLabel>
            <ChannelList>
              {myData.socials.map((soc) => {
                const Icon = ICONS[soc.key];
                const isCopied = copiedKey === soc.key;
                return (
                  <ChannelRow key={soc.key}>
                    <ChannelAnchor
                      href={soc.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Icon height="15px" width="15px" />
                      <span>{soc.label}</span>
                    </ChannelAnchor>
                    <ChannelActions>
                      <CopyBadge
                        type="button"
                        $copied={isCopied}
                        onClick={() => handleCopyHandle(soc.key, soc.handle)}
                      >
                        {isCopied
                          ? lang === "id"
                            ? "Tersalin ✓"
                            : "Copied ✓"
                          : `@${soc.handle}`}
                      </CopyBadge>
                      <a
                        href={soc.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${soc.label}`}
                      >
                        ↗
                      </a>
                    </ChannelActions>
                  </ChannelRow>
                );
              })}
              <ChannelRow>
                <ChannelAnchor
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Resume PDF</span>
                </ChannelAnchor>
                <ChannelActions>
                  <Meta>DOC</Meta>
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Open Resume PDF"
                  >
                    ↗
                  </a>
                </ChannelActions>
              </ChannelRow>
            </ChannelList>
          </ChannelIndex>
        </LeftStack>

        <BriefCard onSubmit={handleCopyBrief}>
          <BriefHead>
            <span className="kicker">
              {lang === "id" ? "PEMBUAT BRIEF 10 DETIK" : "10-SECOND BRIEF BUILDER"}
            </span>
            <h4>
              {lang === "id"
                ? "Siapkan pesan kolaborasi cepat."
                : "Assemble a quick intro note."}
            </h4>
            <p>
              {lang === "id"
                ? "Pilih kebutuhan dan teknologi, lalu salin ke clipboard."
                : "Pick what you need, then copy your ready-to-send note."}
            </p>
          </BriefHead>

          <FieldGroup>
            <label className="group-lbl">
              {lang === "id" ? "KEBUTUHAN" : "SCOPE"}
            </label>
            <ChipGroup>
              {myData.briefBuilder.scopes.map((sc) => {
                const selected = selectedScopes.includes(sc.id);
                return (
                  <ToggleChip
                    key={sc.id}
                    type="button"
                    $selected={selected}
                    aria-pressed={selected}
                    onClick={() =>
                      toggleItem(selectedScopes, setSelectedScopes, sc.id)
                    }
                  >
                    {pickLang(sc.label, lang)}
                  </ToggleChip>
                );
              })}
            </ChipGroup>
          </FieldGroup>

          <FieldGroup>
            <label className="group-lbl">
              {lang === "id" ? "FOKUS STACK" : "TARGET STACK"}
            </label>
            <ChipGroup>
              {myData.briefBuilder.stacks.map((st) => {
                const selected = selectedStacks.includes(st);
                return (
                  <ToggleChip
                    key={st}
                    type="button"
                    $selected={selected}
                    aria-pressed={selected}
                    onClick={() =>
                      toggleItem(selectedStacks, setSelectedStacks, st)
                    }
                  >
                    {st}
                  </ToggleChip>
                );
              })}
            </ChipGroup>
          </FieldGroup>

          <FieldGroup>
            <label className="group-lbl" htmlFor="brief-sender-name">
              {lang === "id" ? "NAMA / PERUSAHAAN" : "YOUR NAME / TEAM"}
            </label>
            <BriefInput
              id="brief-sender-name"
              type="text"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder={
                lang === "id" ? "Mis. Tim Engineering" : "E.g. Engineering Team"
              }
            />
          </FieldGroup>

          <PreviewBox aria-live="polite">{briefText}</PreviewBox>

          <BriefActions>
            <CopyBriefBtn type="submit">
              {briefCopied
                ? lang === "id"
                  ? "Brief Tersalin ✓"
                  : "Brief Copied ✓"
                : lang === "id"
                  ? "Salin Brief →"
                  : "Copy Brief →"}
            </CopyBriefBtn>
            <LinkedInBtn
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
            >
              {lang === "id" ? "Kirim di LinkedIn ↗" : "Message on LinkedIn ↗"}
            </LinkedInBtn>
          </BriefActions>
        </BriefCard>
      </FooterStage>

      <FootBar
        style={
          prefersReducedMotion
            ? undefined
            : { opacity: footOpacity, y: footY }
        }
      >
        <span>
          FAHRUL SETIAWAN · BUILT WITH REACT, VITE &amp; STYLED-COMPONENTS
        </span>
        <span>DEPLOYED ON VERCEL</span>
      </FootBar>
    </Section>
  );
};

export default Footer;
