/* eslint-disable react/prop-types */
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import styled from "styled-components";
import { myData } from "../assets/data";
import { pickLang } from "../utils/i18n";

const Section = styled.section`
  position: relative;
  display: flex;
  flex-direction: column;
  padding: clamp(64px, 8.5vh, 108px) 0;
`;

const HeadingRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 18px;
  flex-wrap: wrap;
  padding-bottom: clamp(18px, 2.5vh, 26px);
  border-bottom: 1px solid var(--stroke);
`;

const Eyebrow = styled.div`
  color: var(--muted);
  font: 11px var(--mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;

const Title = styled.h2`
  color: var(--text-strong);
  margin-top: 4px;
  font: 400 clamp(24px, 2.6vw, 32px) var(--serif);

  em {
    font-style: italic;
    color: var(--lime);
  }
`;

const Hint = styled.span`
  font: 11.5px var(--mono);
  color: var(--dim);
`;

const List = styled.div`
  display: flex;
  flex-direction: column;
`;

const Item = styled.div`
  border-bottom: 1px solid var(--stroke);

  &:last-child {
    border-bottom: 0;
  }
`;

const QuestionBtn = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 22px 4px;
  border: 0;
  background: transparent;
  text-align: left;
  cursor: pointer;
  color: ${({ $open }) => ($open ? "var(--lime)" : "var(--text-strong)")};
  transition: color 0.18s ease;

  &:hover {
    color: var(--lime);
  }
`;

const QLeft = styled.span`
  display: inline-flex;
  align-items: baseline;
  gap: 14px;

  span.num {
    font: 11.5px var(--mono);
    color: var(--teal);
    flex-shrink: 0;
  }

  span.text {
    font: 500 clamp(15px, 1.35vw, 18px) / 1.35 var(--sans);
    letter-spacing: -0.01em;
  }
`;

const PlusIcon = styled.span`
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  border-radius: 999px;
  border: 1px solid
    ${({ $open }) =>
      $open ? "rgba(var(--gold-rgb), 0.45)" : "var(--stroke-strong)"};
  background: ${({ $open }) =>
    $open ? "rgba(var(--gold-rgb), 0.1)" : "transparent"};
  display: grid;
  place-items: center;
  font: 15px/1 var(--mono);
  color: ${({ $open }) => ($open ? "var(--lime)" : "var(--muted)")};
  transform: rotate(${({ $open }) => ($open ? "45deg)" : "0deg")});
  transition: transform 0.22s ease, border-color 0.2s ease,
    background-color 0.2s ease, color 0.2s ease;
`;

const AnswerWrap = styled(motion.div)`
  overflow: hidden;
`;

const AnswerBody = styled.p`
  padding: 0 42px 20px 36px;
  max-width: 72ch;
  font-size: 14.5px;
  line-height: 1.75;
  color: var(--text-soft);

  @media (max-width: 600px) {
    padding: 0 8px 18px 28px;
  }
`;

const FaqSection = ({ lang = "en" }) => {
  const [openIndex, setOpenIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section id="faq" aria-label="Frequently asked questions">
      <HeadingRow>
        <div>
          <Eyebrow>
            {lang === "id" ? "PERTANYAAN UMUM" : "QUICK ANSWERS"}
          </Eyebrow>
          <Title>
            {lang === "id" ? (
              <>
                Pertanyaan yang sering <em>ditanyakan</em>.
              </>
            ) : (
              <>
                What teams usually <em>ask</em>.
              </>
            )}
          </Title>
        </div>
        <Hint>
          {lang === "id"
            ? `${myData.faq.length} topik · Klik untuk buka`
            : `${myData.faq.length} topics · Click to expand`}
        </Hint>
      </HeadingRow>

      <List>
        {myData.faq.map((entry, idx) => {
          const isOpen = openIndex === idx;
          return (
            <Item key={idx}>
              <QuestionBtn
                type="button"
                aria-expanded={isOpen}
                $open={isOpen}
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              >
                <QLeft>
                  <span className="num">{String(idx + 1).padStart(2, "0")}</span>
                  <span className="text">{pickLang(entry.q, lang)}</span>
                </QLeft>
                <PlusIcon $open={isOpen} aria-hidden="true">
                  +
                </PlusIcon>
              </QuestionBtn>

              <AnimatePresence initial={false}>
                {isOpen ? (
                  <AnswerWrap
                    initial={
                      prefersReducedMotion
                        ? false
                        : { height: 0, opacity: 0 }
                    }
                    animate={{ height: "auto", opacity: 1 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { height: 0, opacity: 0 }
                    }
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <AnswerBody>{pickLang(entry.a, lang)}</AnswerBody>
                  </AnswerWrap>
                ) : null}
              </AnimatePresence>
            </Item>
          );
        })}
      </List>
    </Section>
  );
};

export default FaqSection;
