import styled from "styled-components";
import { myData } from "../assets/data";
import { Reveal } from "../utils/Reveal";
import IconGithub from "../assets/icons/github";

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

const Meta = styled.span`
  font: 12px var(--mono);
  color: rgb(126, 142, 148);
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;

  .onHover {
    transition: opacity 0.25s ease;
  }

  &:hover .onHover:not(:hover) {
    opacity: 0.38;
  }

  @media (max-width: 860px) {
    grid-template-columns: 1fr;

    &:hover .onHover:not(:hover) {
      opacity: 1;
    }
  }
`;

const Card = styled.article`
  height: 100%;
  border: 1px solid var(--stroke);
  background: rgba(12, 20, 26, 0.88);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.12);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: border-color 0.2s ease, transform 0.25s ease;

  &:hover {
    border-color: rgba(181, 237, 104, 0.35);
    transform: translateY(-2px);
  }

  &:hover h3 {
    color: var(--lime);
  }
`;

const CardHead = styled.div`
  border-bottom: 1px solid var(--stroke);
  padding: 16px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;

  h3 {
    color: rgb(217, 227, 224);
    margin-top: 4px;
    font: 400 20px var(--serif);
  }
`;

const HeadLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const ActionLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 3px;
  border: 1px solid var(--stroke-strong);
  font: 11px var(--mono);
  color: rgb(180, 194, 194);
  transition: color 0.15s ease, border-color 0.15s ease, background 0.15s ease;

  &:hover {
    color: var(--lime);
    border-color: rgba(181, 237, 104, 0.45);
    background: rgba(181, 237, 104, 0.05);
  }
`;

const MediaFrame = styled.a`
  display: block;
  border-bottom: 1px solid var(--stroke);
  background: var(--night);
  overflow: hidden;
  aspect-ratio: 16 / 9;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.35s ease, filter 0.35s ease;
    filter: saturate(0.9) contrast(1.03);
  }

  ${Card}:hover & img {
    transform: scale(1.02);
    filter: saturate(1) contrast(1.05);
  }
`;

const Body = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  flex: 1;

  p {
    color: rgb(189, 201, 200);
    font-size: 13.5px;
    line-height: 1.65;
  }
`;

const TechGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: auto;

  span {
    padding: 4px 8px;
    border: 1px solid rgba(85, 198, 177, 0.24);
    background: rgba(85, 198, 177, 0.05);
    color: var(--teal);
    font: 11px var(--mono);
  }
`;

const CardFoot = styled.div`
  border-top: 1px solid var(--stroke);
  min-height: 42px;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font: 11px var(--mono);
  color: rgb(117, 134, 141);
`;

const Projects = () => {
  return (
    <Section id="projects">
      <Reveal>
        <SectionHeading>
          <HeadingLeft>
            <SectionIndex>03</SectionIndex>
            <div>
              <Eyebrow>SHIPPED PAYLOADS</Eyebrow>
              <Title>Selected Projects</Title>
            </div>
          </HeadingLeft>
          <Meta>{myData.projects.length} builds · Live &amp; Open Source</Meta>
        </SectionHeading>
      </Reveal>

      <Grid>
        {myData.projects.map((project, index) => (
          <Reveal key={project.title} delay={0.05 * index} className="onHover">
            <Card>
              <div>
                <CardHead>
                  <div>
                    <Eyebrow>{project.category}</Eyebrow>
                    <h3>{project.title}</h3>
                  </div>
                  <HeadLinks>
                    <ActionLink
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live ↗
                    </ActionLink>
                    <ActionLink
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                    >
                      <IconGithub height="13px" width="13px" />
                      Repo
                    </ActionLink>
                  </HeadLinks>
                </CardHead>

                <MediaFrame
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${project.title} preview`}
                >
                  <img
                    src={project.img}
                    alt={`${project.title} interface preview`}
                    loading="lazy"
                  />
                </MediaFrame>

                <Body>
                  <p>{project.desc}</p>
                  <TechGrid>
                    {project.techs.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </TechGrid>
                </Body>
              </div>

              <CardFoot>
                <span>STATUS · DEPLOYED</span>
                <span>{project.techs.length} modules</span>
              </CardFoot>
            </Card>
          </Reveal>
        ))}
      </Grid>
    </Section>
  );
};

export default Projects;
