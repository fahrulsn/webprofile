/* eslint-disable react/prop-types */
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import styled from "styled-components";
import { myData } from "../assets/data";
import IconGithub from "../assets/icons/github";
import IconLinkedin from "../assets/icons/linkedin";
import IconInstagram from "../assets/icons/instagram";
import { pickLang } from "../utils/i18n";
import { EASE_INK, STAMP_SPRING } from "../utils/motion";
import { useChapterReveal } from "../utils/useChapterReveal";
import ScrollChapterBridge from "./ScrollChapterBridge";
import { DryBrushStroke } from "./InkSplashMarks";

const Section = styled.footer`
  position: relative;
  display: flex;
  flex-direction: column;
  scroll-margin-top: 86px;
  padding: clamp(88px, 14vh, 168px) 0 clamp(56px, 8vh, 96px);
`;

const Meta = styled.span`
  font: 11px var(--mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--dim);
`;

const ColophonStage = styled.div`
  width: 100%;
  padding: clamp(36px, 5.5vh, 64px) 0 clamp(38px, 5.5vh, 64px);
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(300px, 1fr);
  gap: clamp(28px, 4.5vw, 64px);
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

const StatementBlock = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const OpenKicker = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font: 500 11px var(--mono);
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--muted);

  &::before {
    content: "";
    width: 24px;
    height: 1.5px;
    background: var(--cinnabar);
  }
`;

const ClosingTitle = styled.h3`
  font-family: var(--serif);
  font-weight: 500;
  font-size: clamp(36px, 4.6vw, 64px);
  line-height: 0.98;
  color: var(--text-strong);

  em {
    font-style: italic;
    font-weight: 600;
    color: var(--cinnabar);
  }
`;

const RoleByline = styled.p`
  font: 11px var(--mono);
  letter-spacing: 0.1em;
  color: var(--dim);
  text-transform: uppercase;
  margin-top: 6px;
`;

const ChannelIndex = styled.div`
  border-top: 1.5px solid var(--text-strong);
  border-bottom: 1px solid var(--stroke);
  display: flex;
  flex-direction: column;
`;

const ChannelRow = styled(motion.div)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 2px;
  border-bottom: 1px solid var(--stroke);

  &:last-child {
    border-bottom: 0;
  }
`;

const ChannelAnchor = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font: 500 13.5px var(--sans);
  color: var(--text-strong);
  transition: color 0.16s ease;

  &:hover {
    color: var(--cinnabar);
  }
`;

const ChannelActions = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font: 11px var(--mono);
  color: var(--muted);
`;

const CopyBadge = styled.button`
  padding: 4px 9px;
  border: 1px solid
    ${({ $copied }) => ($copied ? "var(--cinnabar)" : "var(--stroke)")};
  background: ${({ $copied }) =>
    $copied ? "rgba(var(--cinnabar-rgb), 0.14)" : "transparent"};
  color: ${({ $copied }) => ($copied ? "var(--cinnabar)" : "var(--muted)")};
  font: 10.5px var(--mono);
  cursor: pointer;
  transition: border-color 0.16s ease, color 0.16s ease;

  &:hover {
    border-color: var(--cinnabar);
    color: var(--text-strong);
  }
`;

const BriefPaper = styled(motion.form)`
  border: 1.5px solid var(--stroke-strong);
  background: var(--panel);
  padding: clamp(22px, 3vw, 30px);
  display: flex;
  flex-direction: column;
  gap: 18px;
  position: relative;
  box-shadow: var(--hard-shadow);
`;

const BriefHead = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  border-bottom: 1px solid var(--stroke);
  padding-bottom: 14px;

  span.kicker {
    display: block;
    font: 600 10px var(--mono);
    letter-spacing: 0.16em;
    color: var(--cinnabar);
    text-transform: uppercase;
    margin-bottom: 4px;
  }

  h4 {
    font-family: var(--serif);
    font-size: 24px;
    font-weight: 600;
    color: var(--text-strong);
  }

  p {
    font-size: 12.5px;
    color: var(--muted);
    margin-top: 2px;
  }
`;

const SealStamp = styled(motion.span)`
  flex-shrink: 0;
  padding: 5px 8px;
  background: var(--panel);
  color: var(--cinnabar);
  border: 2px solid var(--cinnabar);
  outline: 1px solid rgba(var(--cinnabar-rgb), 0.4);
  outline-offset: 2px;
  box-shadow: var(--hard-shadow-sm);
  transform: rotate(-3deg);
  font: 700 10px var(--mono);
  letter-spacing: 0.12em;
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  label.group-lbl {
    font: 600 10px var(--mono);
    letter-spacing: 0.14em;
    color: var(--muted);
    text-transform: uppercase;
  }
`;

const ChipGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
`;

const ToggleChip = styled.button`
  padding: 6px 11px;
  border: 1px solid
    ${({ $selected }) => ($selected ? "var(--cinnabar)" : "var(--stroke)")};
  background: ${({ $selected }) =>
    $selected ? "rgba(var(--cinnabar-rgb), 0.14)" : "var(--surface-subtle)"};
  color: ${({ $selected }) =>
    $selected ? "var(--text-strong)" : "var(--text-soft)"};
  font: 11px var(--mono);
  cursor: pointer;
  transition: border-color 0.16s ease, background-color 0.16s ease,
    color 0.16s ease;

  &:hover {
    border-color: var(--cinnabar);
    color: var(--text-strong);
  }
`;

const BriefInput = styled.input`
  width: 100%;
  padding: 10px 2px;
  border: 0;
  border-bottom: 1px solid var(--stroke-strong);
  background: transparent;
  color: var(--text-strong);
  font: 13.5px var(--sans);

  &::placeholder {
    color: var(--dim);
  }

  &:focus {
    outline: none;
    border-bottom-color: var(--cinnabar);
  }
`;

const PreviewBox = styled.pre`
  white-space: pre-wrap;
  word-break: break-word;
  padding: 13px 15px;
  border-left: 2px solid var(--cinnabar);
  background: var(--surface-subtle);
  font: 12px / 1.65 var(--mono);
  color: var(--text-soft);
`;

const BriefActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const CopyBriefBtn = styled.button`
  flex: 1 1 180px;
  padding: 10px 16px;
  border: 1.5px solid var(--text-strong);
  background: var(--cinnabar);
  color: var(--accent-ink);
  box-shadow: var(--hard-shadow-sm);
  font: 700 11px var(--mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  cursor: pointer;
  transition: transform 0.14s ease;

  &:hover {
    transform: translate(-1px, -1px);
  }
`;

const LinkedInBtn = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 16px;
  border: 1.5px solid var(--stroke-strong);
  background: var(--panel);
  box-shadow: var(--hard-shadow-sm);
  color: var(--text-strong);
  font: 700 11px var(--mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;

  &:hover {
    border-color: var(--cinnabar);
    color: var(--cinnabar);
  }
`;

const FooterBrush = styled(motion.div)`
  color: var(--text-strong);
  margin-bottom: 10px;
`;

const FootBar = styled(motion.div)`
  border-top: 2px solid var(--text-strong);
  box-shadow: inset 0 3px 0 var(--night), inset 0 4px 0 var(--stroke);
  padding: 20px 0 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px 24px;
  font: 700 10.5px var(--mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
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
  const { revealed, onReachCenter, onResetReveal, prefersReducedMotion } =
    useChapterReveal();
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
    const who =
      senderName.trim() ||
      (lang === "id" ? "[Nama / Tim]" : "[Your Name / Team]");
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

  return (
    <Section id="contact">
      <ScrollChapterBridge
        bridge={bridge || myData.storyBridges[3]}
        lang={lang}
        index="04"
        eyebrow={lang === "id" ? "SINYAL & TAUTAN" : "SIGNAL & LINKS"}
        title={lang === "id" ? "Hubungi Saya" : "Connect"}
        revealed={revealed}
        onReachCenter={onReachCenter}
        onResetReveal={onResetReveal}
        rightSlot={<Meta>Surabaya, ID · WIB (UTC+7)</Meta>}
      />

      <ColophonStage>
        <LeftStack>
          <StatementBlock
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={
              prefersReducedMotion || revealed
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 20 }
            }
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_INK }}
          >
            <OpenKicker>
              {lang === "id" ? "Terbuka untuk" : "Open for"}
            </OpenKicker>
            <ClosingTitle>
              {lang === "id" ? (
                <>
                  <em>kolaborasi</em> rekayasa perangkat lunak &amp; TI.
                </>
              ) : (
                <>
                  <em>focused</em> engineering &amp; IT collaborations.
                </>
              )}
            </ClosingTitle>
            <RoleByline>
              {profile.currentRole} at {profile.currentCompany} ·{" "}
              {profile.location}
            </RoleByline>
          </StatementBlock>

          <ChannelIndex>
            {myData.socials.map((soc, idx) => {
              const Icon = ICONS[soc.key];
              const isCopied = copiedKey === soc.key;
              return (
                <ChannelRow
                  key={soc.key}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -14 }}
                  animate={
                    prefersReducedMotion || revealed
                      ? { opacity: 1, x: 0 }
                      : { opacity: 0, x: -14 }
                  }
                  transition={{
                    duration: 0.42,
                    delay: 0.14 + idx * 0.06,
                    ease: EASE_INK,
                  }}
                >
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
            <ChannelRow
              initial={prefersReducedMotion ? false : { opacity: 0, x: -14 }}
              animate={
                prefersReducedMotion || revealed
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: -14 }
              }
              transition={{ duration: 0.42, delay: 0.34, ease: EASE_INK }}
            >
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
          </ChannelIndex>
        </LeftStack>

        <BriefPaper
          onSubmit={handleCopyBrief}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={
            prefersReducedMotion || revealed
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 24 }
          }
          transition={{ duration: 0.54, delay: 0.16, ease: EASE_INK }}
        >
          <BriefHead>
            <div>
              <span className="kicker">
                {lang === "id"
                  ? "PEMBUAT BRIEF 10 DETIK"
                  : "10-SECOND BRIEF BUILDER"}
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
            </div>
            <SealStamp
              aria-hidden="true"
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, scale: 1.32, rotate: -12 }
              }
              animate={
                prefersReducedMotion || revealed
                  ? { opacity: 1, scale: 1, rotate: -3 }
                  : { opacity: 0, scale: 1.32, rotate: -12 }
              }
              transition={{ ...STAMP_SPRING, delay: 0.28 }}
            >
              F·S
            </SealStamp>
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
        </BriefPaper>
      </ColophonStage>

      <FooterBrush
        aria-hidden="true"
        initial={
          prefersReducedMotion
            ? false
            : { clipPath: "inset(0 100% 0 0)", opacity: 0.3 }
        }
        animate={
          prefersReducedMotion || revealed
            ? { clipPath: "inset(0 0% 0 0)", opacity: 1 }
            : { clipPath: "inset(0 100% 0 0)", opacity: 0.3 }
        }
        transition={{ duration: 0.68, delay: 0.32, ease: EASE_INK }}
      >
        <DryBrushStroke height={18} />
      </FooterBrush>

      <FootBar
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={
          prefersReducedMotion || revealed
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 10 }
        }
        transition={{ duration: 0.45, delay: 0.4, ease: EASE_INK }}
      >
        <span>
          FAHRUL SETIAWAN · BUILT WITH REACT, VITE &amp; STYLED-COMPONENTS
        </span>
        <span>ARCHIVE EDITION · NO. 2026</span>
      </FootBar>
    </Section>
  );
};

export default Footer;
