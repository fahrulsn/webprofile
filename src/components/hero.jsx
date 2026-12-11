import styled from "styled-components";
import { myData } from "../assets/data";
import { Reveal } from "../utils/Reveal";

const HeroWrap = styled.section`
  padding-top: 4px;
`;

const HeadlineRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 24px;
  margin-bottom: 28px;

  @media (max-width: 900px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
`;

const Eyebrow = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: rgb(140, 156, 160);
  font: 11px var(--mono);
  letter-spacing: 0.11em;
  text-transform: uppercase;
`;

const EyebrowLine = styled.span`
  width: 18px;
  height: 1px;
  background: var(--lime);
  box-shadow: 0 0 6px rgba(181, 237, 104, 0.5);
`;

const DisplayTitle = styled.h1`
  margin: 13px 0 8px;
  color: rgb(226, 233, 229);
  letter-spacing: -0.03em;
  font: 400 clamp(34px, 4.1vw, 54px) / 1.06 var(--serif);

  em {
    color: var(--lime);
    font-style: italic;
  }
`;

const HeadlineSub = styled.p`
  max-width: 660px;
  color: rgb(140, 154, 160);
  font-size: 14px;
  letter-spacing: 0.01em;
`;

const HeadlineAside = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 5px;
  min-width: 240px;
  padding-bottom: 2px;

  span {
    font: 11px var(--mono);
    letter-spacing: 0.09em;
    color: var(--dim);
    text-transform: uppercase;
  }

  strong {
    color: rgb(220, 229, 223);
    font-size: 16px;
    font-weight: 500;
  }

  small {
    color: var(--dim);
    font: 12px var(--mono);
  }

  @media (max-width: 900px) {
    align-items: flex-start;
    min-width: 0;
  }
`;

const ContextStrip = styled.div`
  display: grid;
  grid-template-columns: 1.75fr 1fr 1fr 1fr;
  min-height: 110px;
  margin-bottom: 38px;
  border: 1px solid var(--stroke);
  background: linear-gradient(
    110deg,
    rgba(17, 30, 33, 0.92),
    rgba(11, 20, 26, 0.92)
  );

  @media (max-width: 1020px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const ActiveDeskCell = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 19px;
  border-right: 1px solid var(--stroke);
  overflow: hidden;

  &::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 2px;
    height: 100%;
    background: var(--lime);
  }

  @media (max-width: 1020px) {
    border-bottom: 1px solid var(--stroke);
  }

  @media (max-width: 600px) {
    border-right: 0;
  }
`;

const DeskIcon = styled.div`
  width: 38px;
  height: 38px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  color: var(--lime);
  background: rgba(181, 237, 104, 0.06);
  border: 1px solid rgba(181, 237, 104, 0.24);
`;

const DeskMain = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;

  span:first-child {
    font: 11px var(--mono);
    letter-spacing: 0.08em;
    color: var(--muted);
    text-transform: uppercase;
  }

  strong {
    color: var(--lime);
    font: 600 15px var(--mono);
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }

  span:last-child {
    color: rgb(167, 180, 178);
    font-size: 12px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const MetricCell = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  padding: 15px 18px;
  border-right: 1px solid var(--stroke);

  &:last-child {
    border-right: 0;
  }

  span.label {
    font: 11px var(--mono);
    letter-spacing: 0.08em;
    color: var(--dim);
    text-transform: uppercase;
  }

  strong {
    font: 17px var(--mono);
    color: ${({ $accent }) => ($accent ? "var(--lime)" : "var(--text)")};
  }

  small {
    color: rgb(126, 141, 147);
    font-size: 12px;
  }

  @media (max-width: 1020px) {
    &:nth-child(2) {
      border-right: 0;
      border-bottom: 1px solid var(--stroke);
    }
    &:nth-child(3) {
      border-bottom: 0;
    }
  }

  @media (max-width: 600px) {
    border-right: 0;
    border-bottom: 1px solid var(--stroke);
    &:last-child {
      border-bottom: 0;
    }
  }
`;

const HeroDesk = () => {
  const profile = myData.biodata[0];

  return (
    <HeroWrap id="top">
      <Reveal>
        <HeadlineRow>
          <div>
            <Eyebrow>
              <EyebrowLine aria-hidden="true" />
              <span>
                {profile.name} / {profile.role}
              </span>
            </Eyebrow>
            <DisplayTitle>
              {profile.headlinePrefix}
              <em>{profile.headlineAccent}</em>
              {profile.headlineSuffix}
            </DisplayTitle>
            <HeadlineSub>{profile.desc}</HeadlineSub>
          </div>

          <HeadlineAside>
            <span>CURRENT DESK · {profile.currentPeriod}</span>
            <strong>{profile.currentCompany}</strong>
            <small>{profile.location}</small>
          </HeadlineAside>
        </HeadlineRow>
      </Reveal>

      <Reveal delay={0.08}>
        <ContextStrip>
          <ActiveDeskCell>
            <DeskIcon aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M20 6L9 17l-5-5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="square"
                />
              </svg>
            </DeskIcon>
            <DeskMain>
              <span>ACTIVE ASSIGNMENT · FULL-TIME</span>
              <strong>{profile.currentRole}</strong>
              <span>
                {profile.currentCompany} · {profile.currentMode}
              </span>
            </DeskMain>
          </ActiveDeskCell>

          {myData.telemetry.map((item) => (
            <MetricCell key={item.label} $accent={item.accent}>
              <span className="label">{item.label}</span>
              <strong>{item.value}</strong>
              <small>{item.sub}</small>
            </MetricCell>
          ))}
        </ContextStrip>
      </Reveal>
    </HeroWrap>
  );
};

export default HeroDesk;
