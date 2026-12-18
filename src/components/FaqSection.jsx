/* eslint-disable react/prop-types */
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import styled from "styled-components";
import { myData } from "../assets/data";
import { pickLang } from "../utils/i18n";
import { EASE_INK, VIEWPORT_ONCE } from "../utils/motion";

const Section = styled.section`
  position: relative;
  display: flex;
  flex-direction: column;
  padding: clamp(56px, 8vh, 96px) 0;
`;

const HeadingRow = styled(motion.div)`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 18px;
  flex-wrap: wrap;
  padding-bottom: clamp(18px, 2.5vh, 26px);
  border-bottom: 2px solid var(--text-strong);
  box-shadow: 0 3px 0 var(--night), 0 4px 0 var(--stroke);
`;

const Eyebrow = styled.div`
  color: var(--cinnabar);
  font: 600 10.5px var(--mono);
  letter-spacing: 0.16em;
  text-transform: uppercase;
`;

const Title = styled.h2`
  color: var(--text-strong);
  margin-top: 6px;
  font: 500 clamp(28px, 3vw, 38px) / 1.05 var(--serif);

  em {
    font-style: italic;
    color: var(--cinnabar);
  }
`;

const Hint = styled.span`
  font: 11px var(--mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--dim);
`;

const List = styled.div`
  display: flex;
  flex-direction: column;
`;

const Item = styled(motion.div)`
  border-bottom: 1px solid var(--stroke);

  &:last-child {
    border-bottom: 1.5px solid var(--text-strong);
  }
`;

const QuestionBtn = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 4px;
  border: 0;
  background: transparent;
  text-align: left;
  cursor: pointer;
  color: ${({ $open }) => ($open ? "var(--text-strong)" : "var(--text-soft)")};
  transition: color 0.18s ease;

  &:hover {
    color: var(--text-strong);
  }
`;

const QLeft = styled.span`
  display: inline-flex;
  align-items: baseline;
  gap: 16px;

  span.num {
    font: 600 11px var(--mono);
    color: var(--cinnabar);
    flex-shrink: 0;
  }

  span.text {
    font-family: var(--serif);
    font-weight: 600;
    font-size: clamp(19px, 1.8vw, 24px);
    line-height: 1.25;
  }
`;

const PlusBox = styled.span`
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  border: 1.5px solid
    ${({ $open }) => ($open ? "var(--cinnabar)" : "var(--stroke-strong)")};
  background: ${({ $open }) =>
    $open ? "rgba(var(--cinnabar-rgb), 0.14)" : "var(--panel)"};
  box-shadow: var(--hard-shadow-sm);
  display: grid;
  place-items: center;
  font: 700 15px/1 var(--mono);
  color: ${({ $open }) => ($open ? "var(--cinnabar)" : "var(--muted)")};
  transform: rotate(${({ $open }) => ($open ? "45deg)" : "0deg")});
  transition: transform 0.2s ease, border-color 0.2s ease,
    background-color 0.2s ease, color 0.2s ease;
`;

const AnswerWrap = styled(motion.div)`
  overflow: hidden;
`;

const AnswerBody = styled.p`
  padding: 0 42px 20px 38px;
  max-width: 72ch;
  font-size: 14px;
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
      <HeadingRow
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.48, ease: EASE_INK }}
      >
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
            <Item
              key={idx}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: 0.42,
                delay: idx * 0.05,
                ease: EASE_INK,
              }}
            >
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
                <PlusBox $open={isOpen} aria-hidden="true">
                  +
                </PlusBox>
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
                    transition={{ duration: 0.22 }}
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
