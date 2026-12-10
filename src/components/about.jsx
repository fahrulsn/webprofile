import { styled } from "styled-components";
import { myData } from "../assets/data";
import { Reveal } from "../utils/Reveal";

const AboutWrapper = styled.div`
  width: 100%;
  padding: 1.5rem 0 0 0;
  margin: 0 0 1rem 0;
  p {
    font-size: 1.1rem;
    line-height: 1.7rem;
    margin-bottom: 1rem;
    span {
      font-weight: 700;
    }
  }
  @media (max-width: 768px) {
    padding: 0 0 0 0.5rem;
    p {
      font-size: 1rem;
    }
  }
`;

const About = () => {
  return (
    <AboutWrapper id="about">
      {myData.about.paragraphs.map((paragraph, index) => (
        <Reveal key={index}>
          <p>
            {paragraph.before}
            {paragraph.highlight && <span>{paragraph.highlight}</span>}
            {paragraph.after}
          </p>
        </Reveal>
      ))}
    </AboutWrapper>
  );
};

export default About;
