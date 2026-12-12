import { useState } from "react";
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

const FilterRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;

const FilterBtn = styled.button`
  padding: 5px 11px;
  border-radius: 3px;
  border: 1px solid
    ${({ $active }) =>
      $active ? "rgba(181, 237, 104, 0.4)" : "var(--stroke-strong)"};
  background: ${({ $active }) =>
    $active ? "rgba(181, 237, 104, 0.08)" : "transparent"};
  color: ${({ $active }) => ($active ? "var(--lime)" : "var(--muted)")};
  font: 11px var(--mono);
  cursor: pointer;
  transition: color 0.15s ease, border-color 0.15s ease, background 0.15s ease;

  &:hover {
    color: var(--lime);
    border-color: rgba(181, 237, 104, 0.4);
  }
`;

const Panel = styled.div`
  border: 1px solid var(--stroke);
  background: rgba(12, 20, 26, 0.88);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.12);
`;

const TableHead = styled.div`
  display: grid;
  grid-template-columns: 165px 255px minmax(0, 1fr) 110px;
  gap: 14px;
  align-items: center;
  height: 38px;
  padding: 0 22px;
  border-bottom: 1px solid var(--stroke);
  background: rgba(255, 255, 255, 0.012);
  color: rgb(110, 127, 135);
  font: 11px var(--mono);
  letter-spacing: 0.08em;

  span:last-child {
    text-align: right;
  }

  @media (max-width: 960px) {
    display: none;
  }
`;

const ExpList = styled.div`
  &:hover .onHover:not(:hover) {
    opacity: 0.38;
  }

  @media (max-width: 960px) {
    &:hover .onHover:not(:hover) {
      opacity: 1;
    }
  }
`;

const ExpRow = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: 165px 255px minmax(0, 1fr) 110px;
  gap: 14px;
  align-items: start;
  padding: 22px;
  border-bottom: 1px solid rgba(157, 178, 183, 0.08);
  cursor: pointer;
  transition: background 0.2s ease, opacity 0.25s ease;
  background: ${({ $selected }) =>
    $selected ? "rgba(181, 237, 104, 0.03)" : "transparent"};

  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 2px;
    background: ${({ $active, $selected }) =>
      $active ? "var(--lime)" : $selected ? "var(--teal)" : "transparent"};
  }

  &:last-child {
    border-bottom: 0;
  }

  &:hover {
    background: rgba(255, 255, 255, 0.03);
  }

  &:hover h3 {
    color: var(--lime);
  }

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    gap: 10px;
  }
`;

const PeriodCol = styled.div`
  font: 12px var(--mono);
  color: ${({ $active }) => ($active ? "var(--lime)" : "rgb(180, 192, 189)")};
  padding-top: 2px;
`;

const RoleCol = styled.div`
  h3 {
    color: var(--text);
    font-size: 15px;
    font-weight: 600;
    line-height: 1.35;
  }

  .company {
    color: var(--teal);
    font: 12px var(--mono);
    margin-top: 3px;
  }

  .loc {
    color: var(--dim);
    font: 11px var(--mono);
    margin-top: 2px;
  }
`;

const DetailCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;

  p {
    color: rgb(189, 201, 200);
    font-size: 13.5px;
    line-height: 1.6;
  }
`;

const Skills = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;

  span {
    padding: 3px 8px;
    border: 1px solid rgba(157, 178, 183, 0.18);
    background: rgba(255, 255, 255, 0.025);
    color: rgb(186, 204, 201);
    font: 11px var(--mono);
  }
`;

const StatusCol = styled.div`
  display: flex;
  justify-content: flex-end;

  @media (max-width: 960px) {
    justify-content: flex-start;
  }
`;

const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 8px;
  font: 600 10px var(--mono);
  letter-spacing: 0.06em;
  border: 1px solid
    ${({ $active }) =>
      $active ? "rgba(181, 237, 104, 0.35)" : "var(--stroke)"};
  background: ${({ $active }) =>
    $active ? "rgba(181, 237, 104, 0.07)" : "rgba(255, 255, 255, 0.02)"};
  color: ${({ $active }) => ($active ? "var(--lime)" : "var(--dim)")};
`;

const PanelFoot = styled.div`
  border-top: 1px solid var(--stroke);
  min-height: 44px;
  padding: 0 22px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: rgb(117, 134, 141);
  font: 12px var(--mono);
`;

const FILTERS = ["All", "Engineering", "Cloud & IT", "IT & Design"];

const Experience = () => {
  const [filter, setFilter] = useState("All");
  const [selectedIdx, setSelectedIdx] = useState(0);

  const items =
    filter === "All"
      ? myData.exper
      : myData.exper.filter((item) => item.category === filter);

  return (
    <Section id="experience">
      <Reveal>
        <SectionHeading>
          <HeadingLeft>
            <SectionIndex>02</SectionIndex>
            <div>
              <Eyebrow>WORK LOG · 2018 → PRESENT</Eyebrow>
              <Title>Experience Screener</Title>
            </div>
          </HeadingLeft>

          <FilterRow role="tablist" aria-label="Filter experience by domain">
            {FILTERS.map((tab) => (
              <FilterBtn
                key={tab}
                type="button"
                role="tab"
                aria-selected={filter === tab}
                $active={filter === tab}
                onClick={() => {
                  setFilter(tab);
                  setSelectedIdx(0);
                }}
              >
                {tab}
              </FilterBtn>
            ))}
          </FilterRow>
        </SectionHeading>
      </Reveal>

      <Reveal delay={0.06}>
        <Panel>
          <TableHead>
            <span>PERIODE</span>
            <span>ROLE &amp; COMPANY</span>
            <span>RESPONSIBILITIES &amp; STACK</span>
            <span>STATUS</span>
          </TableHead>

          <ExpList>
            {items.map((exp, index) => {
              const isActive = exp.status === "ACTIVE";
              return (
                <ExpRow
                  key={exp.comp + exp.year}
                  className="onHover"
                  $active={isActive}
                  $selected={selectedIdx === index}
                  onClick={() => setSelectedIdx(index)}
                >
                  <PeriodCol $active={isActive}>{exp.year}</PeriodCol>
                  <RoleCol>
                    <h3>{exp.pos}</h3>
                    <div className="company">{exp.comp}</div>
                    <div className="loc">{exp.location}</div>
                  </RoleCol>
                  <DetailCol>
                    <p>{exp.desc}</p>
                    <Skills>
                      {exp.skills.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </Skills>
                  </DetailCol>
                  <StatusCol>
                    <StatusBadge $active={isActive}>{exp.status}</StatusBadge>
                  </StatusCol>
                </ExpRow>
              );
            })}
          </ExpList>

          <PanelFoot>
            <span>Chronological desk log · Surabaya &amp; Remote</span>
            <span>{items.length} entries</span>
          </PanelFoot>
        </Panel>
      </Reveal>
    </Section>
  );
};

export default Experience;
