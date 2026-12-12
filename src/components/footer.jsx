import styled from "styled-components";
import { myData } from "../assets/data";
import { Reveal } from "../utils/Reveal";
import IconGithub from "../assets/icons/github";
import IconLinkedin from "../assets/icons/linkedin";
import IconInstagram from "../assets/icons/instagram";

const Section = styled.footer`
  display: flex;
  flex-direction: column;
  scroll-margin-top: 76px;
  padding: clamp(52px, 6.5vh, 76px) 0 clamp(56px, 7vh, 88px);
`;

const SectionHeading = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 18px;
  margin-bottom: clamp(22px, 3vh, 32px);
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

const Meta = styled.span`
  font: 12px var(--mono);
  color: rgb(126, 142, 148);
`;

const TopHairline = styled.div`
  width: 100%;
  height: 1px;
  background: linear-gradient(
    90deg,
    rgba(181, 237, 104, 0.42),
    rgba(85, 198, 177, 0.25) 40%,
    var(--stroke) 75%,
    transparent
  );
`;

const FooterStage = styled.div`
  width: 100%;
  padding: clamp(28px, 4.5vh, 52px) 0 clamp(32px, 5vh, 56px);
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) minmax(280px, 0.9fr);
  gap: clamp(32px, 5vw, 80px);
  align-items: end;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    gap: 28px;
  }
`;

const StatementBlock = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: clamp(4px, 0.8vh, 10px);
  min-width: 0;
`;

const OpenKicker = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-family: var(--sans);
  font-weight: 400;
  font-size: clamp(11px, 1.05vw, 15px);
  line-height: 1.25;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: rgb(168, 182, 185);

  &::before {
    content: "";
    width: 18px;
    height: 1px;
    background: rgba(85, 198, 177, 0.7);
  }
`;

const FocusedRow = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  gap: clamp(14px, 2vw, 28px);
`;

const FocusedWord = styled.span`
  display: inline-block;
  padding-left: 0.1em;
  font-family: var(--serif);
  font-style: italic;
  font-weight: 400;
  font-size: clamp(46px, 5.8vw, 84px);
  line-height: 0.94;
  letter-spacing: -0.03em;
  color: var(--lime);
  text-shadow: 0 0 36px rgba(181, 237, 104, 0.18);
`;

const AccentRule = styled.span`
  flex: 1;
  max-width: clamp(90px, 16vw, 240px);
  height: 1px;
  margin-top: 0.2em;
  background: linear-gradient(
    90deg,
    rgba(181, 237, 104, 0.78),
    rgba(85, 198, 177, 0.2) 60%,
    transparent
  );

  @media (max-width: 520px) {
    max-width: 84px;
  }
`;

const CollabHeadline = styled.h3`
  padding-left: clamp(0px, 2.8vw, 44px);
  font-family: var(--sans);
  font-weight: 600;
  font-size: clamp(28px, 3.6vw, 52px);
  line-height: 1.05;
  letter-spacing: -0.035em;
  color: rgb(230, 238, 235);

  @media (max-width: 860px) {
    padding-left: 0;
  }
`;

const RoleByline = styled.p`
  margin-top: clamp(10px, 1.4vh, 16px);
  color: rgb(156, 171, 175);
  font-size: 13.5px;
  line-height: 1.6;
  max-width: 56ch;
`;

const ChannelIndex = styled.div`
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

  &:hover a:not(:hover) {
    opacity: 0.42;
  }

  @media (max-width: 600px) {
    &:hover a:not(:hover) {
      opacity: 1;
    }
  }
`;

const ChannelLink = styled.a`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
  padding: 13px 0;
  border-bottom: 1px solid var(--stroke);
  transition: opacity 0.2s ease, border-color 0.2s ease;

  &:first-child {
    border-top: 1px solid var(--stroke);
  }

  &:hover {
    border-bottom-color: rgba(181, 237, 104, 0.45);
  }

  &:focus-visible {
    outline: 2px solid var(--lime);
    outline-offset: 4px;
  }
`;

const ChannelName = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font: 400 18px var(--serif);
  color: rgb(224, 232, 229);
  transition: color 0.18s ease, transform 0.18s ease;

  svg {
    color: var(--teal);
    flex-shrink: 0;
  }

  ${ChannelLink}:hover & {
    color: var(--lime);
    transform: translateX(4px);
  }
`;

const ChannelHandle = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font: 11px var(--mono);
  letter-spacing: 0.08em;
  color: var(--muted);
  transition: color 0.18s ease;

  span.arrow {
    display: inline-block;
    transition: transform 0.18s ease;
  }

  ${ChannelLink}:hover & {
    color: var(--lime);
  }

  ${ChannelLink}:hover & span.arrow {
    transform: translate(2px, -2px);
  }
`;

const FootBar = styled.div`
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

const Footer = () => {
  const profile = myData.biodata[0];

  return (
    <Section id="contact">
      <Reveal>
        <SectionHeading>
          <HeadingLeft>
            <SectionIndex>04</SectionIndex>
            <div>
              <Eyebrow>SIGNAL &amp; LINKS</Eyebrow>
              <Title>Connect</Title>
            </div>
          </HeadingLeft>
          <Meta>Surabaya, ID · WIB (UTC+7)</Meta>
        </SectionHeading>

        <TopHairline aria-hidden="true" />

        <FooterStage>
          <StatementBlock>
            <OpenKicker>Open for</OpenKicker>
            <FocusedRow>
              <FocusedWord>focused</FocusedWord>
              <AccentRule aria-hidden="true" />
            </FocusedRow>
            <CollabHeadline>
              engineering &amp; IT collaborations.
            </CollabHeadline>
            <RoleByline>
              {profile.currentRole} at {profile.currentCompany} ·{" "}
              {profile.location}
            </RoleByline>
          </StatementBlock>

          <ChannelIndex>
            <DirectoryLabel>Direct Channels</DirectoryLabel>
            <ChannelList>
              {myData.socials.map((soc) => {
                const Icon = ICONS[soc.key];
                return (
                  <ChannelLink
                    key={soc.key}
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ChannelName>
                      <Icon height="15px" width="15px" />
                      <span>{soc.label}</span>
                    </ChannelName>
                    <ChannelHandle>
                      <span>@{soc.handle}</span>
                      <span className="arrow" aria-hidden="true">
                        ↗
                      </span>
                    </ChannelHandle>
                  </ChannelLink>
                );
              })}
              <ChannelLink
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
              >
                <ChannelName>
                  <span>Resume PDF</span>
                </ChannelName>
                <ChannelHandle>
                  <span>DOC</span>
                  <span className="arrow" aria-hidden="true">
                    ↗
                  </span>
                </ChannelHandle>
              </ChannelLink>
            </ChannelList>
          </ChannelIndex>
        </FooterStage>

        <FootBar>
          <span>
            FAHRUL SETIAWAN · BUILT WITH REACT, VITE &amp; STYLED-COMPONENTS
          </span>
          <span>DEPLOYED ON VERCEL</span>
        </FootBar>
      </Reveal>
    </Section>
  );
};

export default Footer;
