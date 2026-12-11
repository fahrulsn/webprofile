import styled from "styled-components";
import { myData } from "../assets/data";
import { Reveal } from "../utils/Reveal";
import IconGithub from "../assets/icons/github";
import IconLinkedin from "../assets/icons/linkedin";
import IconInstagram from "../assets/icons/instagram";

const Section = styled.footer`
  padding-bottom: 12px;
`;

const SectionHeading = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 18px;
  margin-bottom: 14px;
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

const Panel = styled.div`
  border: 1px solid var(--stroke);
  background: linear-gradient(
    110deg,
    rgba(17, 30, 33, 0.9),
    rgba(11, 20, 26, 0.92)
  );
`;

const MainRow = styled.div`
  padding: 22px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
`;

const Prompt = styled.div`
  h3 {
    font: 400 clamp(22px, 2.4vw, 30px) / 1.18 var(--serif);
    color: rgb(226, 233, 229);
  }

  h3 em {
    color: var(--lime);
    font-style: italic;
  }

  p {
    margin-top: 6px;
    color: rgb(140, 154, 160);
    font-size: 13px;
  }
`;

const LinksRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const SocialBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 13px;
  border-radius: 3px;
  border: 1px solid var(--stroke-strong);
  background: rgba(255, 255, 255, 0.02);
  font: 12px var(--mono);
  color: rgb(188, 201, 199);
  transition: color 0.16s ease, border-color 0.16s ease, background 0.16s ease;

  &:hover {
    color: var(--lime);
    border-color: rgba(181, 237, 104, 0.45);
    background: rgba(181, 237, 104, 0.05);
  }
`;

const FootBar = styled.div`
  border-top: 1px solid var(--stroke);
  padding: 12px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  font: 11px var(--mono);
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

        <Panel>
          <MainRow>
            <Prompt>
              <h3>
                Open for <em>focused</em> engineering &amp; IT collaborations.
              </h3>
              <p>
                {profile.currentRole} at {profile.currentCompany} ·{" "}
                {profile.location}
              </p>
            </Prompt>

            <LinksRow>
              {myData.socials.map((soc) => {
                const Icon = ICONS[soc.key];
                return (
                  <SocialBtn
                    key={soc.key}
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Icon height="15px" width="15px" />
                    <span>{soc.label}</span>
                  </SocialBtn>
                );
              })}
              <SocialBtn
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
              >
                <span>Resume PDF ↗</span>
              </SocialBtn>
            </LinksRow>
          </MainRow>

          <FootBar>
            <span>
              FAHRUL SETIAWAN · BUILT WITH REACT, VITE &amp; STYLED-COMPONENTS
            </span>
            <span>DEPLOYED ON VERCEL</span>
          </FootBar>
        </Panel>
      </Reveal>
    </Section>
  );
};

export default Footer;
