/* eslint-disable react/prop-types */
import styled from "styled-components";

const Rail = styled.aside`
  position: fixed;
  left: 26px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 25;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px 10px;
  border-left: 1px solid var(--stroke);

  @media (max-width: 1599px) {
    display: none;
  }
`;

const RailItem = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font: 11px var(--mono);
  letter-spacing: 0.08em;
  color: ${({ $active }) => ($active ? "var(--lime)" : "var(--dim)")};
  transition: color 0.18s ease, transform 0.18s ease;
  transform: ${({ $active }) => ($active ? "translateX(4px)" : "none")};

  &:hover {
    color: var(--lime);
  }
`;

const Dot = styled.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({ $active }) => ($active ? "var(--lime)" : "var(--stroke-strong)")};
  box-shadow: ${({ $active }) =>
    $active ? "0 0 8px rgba(var(--gold-rgb), 0.8)" : "none"};
  transition: background 0.18s ease, box-shadow 0.18s ease;
`;

const ScrollStoryRail = ({ chapters, activeSection }) => {
  return (
    <Rail aria-label="Story chapter indicator">
      {chapters.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <RailItem key={item.id} href={`#${item.id}`} $active={isActive}>
            <Dot $active={isActive} aria-hidden="true" />
            <span>{item.index}</span>
          </RailItem>
        );
      })}
    </Rail>
  );
};

export default ScrollStoryRail;
