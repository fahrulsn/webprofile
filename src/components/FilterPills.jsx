/* eslint-disable react/prop-types */
import { motion, useReducedMotion } from "framer-motion";
import styled from "styled-components";

const FilterRow = styled.div`
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  max-width: 100%;
  box-sizing: border-box;
  gap: 4px;
  padding: 4px;
  border-radius: 18px;
  background: var(--surface-subtle);
  border: 1px solid var(--stroke);

  @media (max-width: 520px) {
    border-radius: 14px;
  }
`;

const FilterTab = styled.button`
  position: relative;
  flex: 0 0 auto;
  max-width: 100%;
  padding: 6px 12px;
  border: 0;
  border-radius: 14px;
  background: transparent;
  color: ${({ $active }) => ($active ? "var(--lime)" : "var(--dim)")};
  font: 11px var(--mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
  cursor: pointer;
  z-index: 1;
  transition: color 0.16s ease;

  span.lbl {
    position: relative;
    z-index: 2;
  }

  &:hover {
    color: ${({ $active }) => ($active ? "var(--lime)" : "var(--text-strong)")};
  }

  @media (max-width: 520px) {
    padding: 6px 10px;
    border-radius: 10px;
    font-size: 10.5px;
    letter-spacing: 0.05em;
  }
`;

const FilterActiveBg = styled(motion.span)`
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--nav-pill-bg);
  border: 1px solid var(--nav-pill-border);
  z-index: 1;
`;

const FilterPills = ({ options, value, onChange, layoutId, ariaLabel }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <FilterRow role="tablist" aria-label={ariaLabel}>
      {options.map((tab) => {
        const active = value === tab;
        return (
          <FilterTab
            key={tab}
            type="button"
            role="tab"
            aria-selected={active}
            $active={active}
            onClick={() => onChange(tab)}
          >
            {active ? (
              <FilterActiveBg
                layoutId={layoutId}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 380, damping: 30 }
                }
              />
            ) : null}
            <span className="lbl">{tab}</span>
          </FilterTab>
        );
      })}
    </FilterRow>
  );
};

export default FilterPills;
