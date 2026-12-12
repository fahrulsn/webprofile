import styled from "styled-components";
import { myData } from "../assets/data";
import { Reveal } from "../utils/Reveal";

const Section = styled.section`
  display: flex;
  flex-direction: column;
  scroll-margin-top: 76px;
  padding: clamp(52px, 6.5vh, 76px) 0;
`;

const SectionHeading = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 18px;
  margin-bottom: 22px;
  flex-wrap: wrap;
`;

const HeadingLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const SectionIndex = styled.span`
  border-right: 1px solid var(--stroke-strong);
  color: var(--lime);
  font: 14px var(--mono);
  align-self: stretch;
  display: flex;
  align-items: center;
  padding-right: 12px;
`;

const Eyebrow = styled.div`
  color: rgb(140, 156, 160);
  font: 11px var(--mono);
  letter-spacing: 0.11em;
  text-transform: uppercase;
`;

const Title = styled.h2`
  color: rgb(220, 228, 225);
  margin-top: 3px;
  font: 400 22px var(--serif);
`;

const SectionMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  color: rgb(126, 142, 148);
  font: 12px var(--mono);
`;

const StatusPill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  padding: 0 10px;
  border: 1px solid rgba(181, 237, 104, 0.25);
  background: rgba(181, 237, 104, 0.04);
  border-radius: 3px;
  font: 11px var(--mono);
  color: var(--lime);

  i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--lime);
    box-shadow: 0 0 6px rgba(181, 237, 104, 0.8);
  }
`;

const ContextGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.72fr) minmax(275px, 0.95fr);
  gap: 20px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`;

const Panel = styled.article`
  border: 1px solid var(--stroke);
  background: rgba(12, 20, 26, 0.88);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.12);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-width: 0;
`;

const PanelHeading = styled.div`
  border-bottom: 1px solid var(--stroke);
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: 64px;
  padding: 16px 22px;

  h3 {
    color: rgb(217, 227, 224);
    margin-top: 4px;
    font: 400 18px var(--serif);
  }
`;

const HeadingTag = styled.span`
  font: 11px var(--mono);
  color: var(--dim);
  letter-spacing: 0.08em;
`;

const NarrativeList = styled.div`
  flex: 1;

  &:hover .onHover:not(:hover) {
    opacity: 0.45;
  }

  @media (max-width: 600px) {
    &:hover .onHover:not(:hover) {
      opacity: 1;
    }
  }
`;

const NarrativeRow = styled.div`
  display: grid;
  grid-template-columns: 116px minmax(0, 1fr);
  gap: 16px;
  padding: 20px 22px;
  border-bottom: 1px solid rgba(157, 178, 183, 0.07);
  transition: background 0.15s ease, opacity 0.25s ease;

  &:last-child {
    border-bottom: 0;
  }

  &:hover {
    background: rgba(255, 255, 255, 0.02);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 6px;
  }
`;

const ChapterCode = styled.span`
  font: 11px var(--mono);
  letter-spacing: 0.07em;
  color: var(--teal);
  padding-top: 3px;
`;

const NarrativeText = styled.p`
  color: rgb(206, 217, 215);
  font-size: 13.5px;
  line-height: 1.72;

  strong {
    color: var(--lime);
    font-weight: 500;
  }
`;

const PanelFoot = styled.div`
  border-top: 1px solid var(--stroke);
  min-height: 44px;
  padding: 0 22px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  color: rgb(117, 134, 141);
  font-size: 12px;

  span {
    display: inline-flex;
    align-items: center;
    gap: 7px;
  }
`;

const FootMark = styled.i`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--teal);
`;

const FootLink = styled.a`
  font: 12px var(--mono);
  color: rgb(140, 156, 160);
  transition: color 0.15s ease;

  &:hover {
    color: var(--lime);
  }
`;

const CompassBox = styled.div`
  border-bottom: 1px solid var(--stroke);
  background: radial-gradient(
    circle,
    rgba(52, 90, 79, 0.14),
    rgba(0, 0, 0, 0) 60%
  );
  height: 156px;
  display: grid;
  place-items: center;
  position: relative;
  overflow: hidden;
`;

const CompassRing = styled.div`
  position: absolute;
  border: 1px solid rgba(127, 161, 150, 0.14);
  border-radius: 50%;
  width: ${({ $outer }) => ($outer ? "138px" : "102px")};
  height: ${({ $outer }) => ($outer ? "138px" : "102px")};
  border-color: ${({ $outer }) =>
    $outer ? "rgba(127, 161, 150, 0.08)" : "rgba(127, 161, 150, 0.16)"};
`;

const CompassCenter = styled.div`
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  font: 14px var(--mono);
  color: rgb(225, 232, 223);

  small {
    color: var(--lime);
    font: 10px var(--mono);
    letter-spacing: 0.12em;
  }
`;

const CompassLabel = styled.span`
  position: absolute;
  color: rgb(108, 127, 135);
  font: 11px var(--mono);
  letter-spacing: 0.1em;

  &.north {
    top: 12px;
    left: 50%;
    transform: translateX(-50%);
  }
  &.south {
    bottom: 12px;
    left: 50%;
    transform: translateX(-50%);
  }
  &.west {
    top: 50%;
    left: 14%;
    transform: translateY(-50%);
  }
  &.east {
    top: 50%;
    right: 14%;
    transform: translateY(-50%);
  }
`;

const CapabilityRows = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px 20px;
`;

const CapRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  font-size: 12.5px;
  color: rgb(140, 156, 162);

  strong {
    color: ${({ $active }) => ($active ? "var(--lime)" : "rgb(214, 226, 223)")};
    text-align: right;
    font-weight: 500;
  }
`;

const ChipGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  padding: 0 20px 18px;

  @media (max-width: 520px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const CapChip = styled.div`
  border: 1px solid
    ${({ $hot }) => ($hot ? "rgba(181, 237, 104, 0.28)" : "var(--stroke)")};
  background: ${({ $hot }) =>
    $hot ? "rgba(181, 237, 104, 0.05)" : "rgba(255, 255, 255, 0.02)"};
  padding: 5px 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 4px;
  font: 11px var(--mono);

  span {
    color: rgb(164, 179, 183);
  }

  b {
    color: ${({ $hot }) => ($hot ? "var(--lime)" : "var(--dim)")};
    font-weight: 600;
    font-size: 10px;
  }
`;

const About = () => {
  const profile = myData.biodata[0];
  const { chapters, paragraphs, capabilities, coreChips } = myData.about;

  return (
    <Section id="about">
      <Reveal>
        <SectionHeading>
          <HeadingLeft>
            <SectionIndex>01</SectionIndex>
            <div>
              <Eyebrow>CONTEXT FIRST</Eyebrow>
              <Title>Background &amp; Capabilities</Title>
            </div>
          </HeadingLeft>
          <SectionMeta>
            <span>3 chapters · 2018–Present</span>
            <StatusPill>
              <i aria-hidden="true" />
              VERIFIED PROFILE
            </StatusPill>
          </SectionMeta>
        </SectionHeading>
      </Reveal>

      <Reveal delay={0.06}>
        <ContextGrid>
          <Panel>
            <div>
              <PanelHeading>
                <div>
                  <Eyebrow>TRAJECTORY LOG</Eyebrow>
                  <h3>From IT Operations to Software Engineering</h3>
                </div>
                <HeadingTag>NARRATIVE</HeadingTag>
              </PanelHeading>

              <NarrativeList>
                {paragraphs.map((item, idx) => (
                  <NarrativeRow key={chapters[idx]} className="onHover">
                    <ChapterCode>{chapters[idx]}</ChapterCode>
                    <NarrativeText>
                      {item.before}
                      {item.highlight && <strong>{item.highlight}</strong>}
                      {item.after}
                    </NarrativeText>
                  </NarrativeRow>
                ))}
              </NarrativeList>
            </div>

            <PanelFoot>
              <span>
                <FootMark aria-hidden="true" />
                {profile.location}
              </span>
              <FootLink
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
              >
                Resume PDF ↗
              </FootLink>
            </PanelFoot>
          </Panel>

          <Panel>
            <div>
              <PanelHeading>
                <div>
                  <Eyebrow>REGIME CHECK</Eyebrow>
                  <h3>Capability Matrix</h3>
                </div>
                <HeadingTag>4 DOMAINS</HeadingTag>
              </PanelHeading>

              <CompassBox aria-label="Capability radar across Systems, Cloud, Code, and Design">
                <CompassRing />
                <CompassRing $outer />
                <CompassLabel className="north">SYSTEMS</CompassLabel>
                <CompassLabel className="east">CLOUD</CompassLabel>
                <CompassLabel className="south">CODE</CompassLabel>
                <CompassLabel className="west">DESIGN</CompassLabel>
                <CompassCenter>
                  <span>IT</span>
                  <small>GENERALIST</small>
                </CompassCenter>
              </CompassBox>

              <CapabilityRows>
                {capabilities.map((cap) => (
                  <CapRow key={cap.domain} $active={cap.active}>
                    <span>{cap.domain}</span>
                    <strong>{cap.focus}</strong>
                  </CapRow>
                ))}
              </CapabilityRows>

              <ChipGrid>
                {coreChips.map((chip) => (
                  <CapChip key={chip.name} $hot={chip.hot}>
                    <span>{chip.name}</span>
                    <b>{chip.level}</b>
                  </CapChip>
                ))}
              </ChipGrid>
            </div>

            <PanelFoot>
              <span>
                <FootMark aria-hidden="true" />
                Active focus: Android &amp; VB.NET
              </span>
              <span className="mono">WIB</span>
            </PanelFoot>
          </Panel>
        </ContextGrid>
      </Reveal>
    </Section>
  );
};

export default About;
