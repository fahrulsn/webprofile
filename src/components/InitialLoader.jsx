/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import styled from "styled-components";
import { EASE_INK, STAMP_SPRING } from "../utils/motion";
import { DryBrushStroke } from "./InkSplashMarks";

const LoaderBackdrop = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 120;
  display: grid;
  place-items: center;
  padding: 24px;
  background: var(--night);
  border-top: 3px solid var(--cinnabar);
  border-bottom: 3px solid var(--cinnabar);
  box-shadow: inset 0 5px 0 var(--night), inset 0 6px 0 var(--stroke-strong),
    inset 0 -5px 0 var(--night), inset 0 -6px 0 var(--stroke-strong);
  overflow: hidden;
  pointer-events: ${({ $exiting }) => ($exiting ? "none" : "auto")};
`;

const LoaderGrid = styled.div`
  position: absolute;
  inset: 0;
  background-image: url("/img/ooorganize.svg");
  opacity: var(--grid-opacity);
  filter: var(--grid-filter);
  pointer-events: none;
`;

const LoaderPlate = styled(motion.div)`
  position: relative;
  z-index: 2;
  width: min(520px, 92vw);
  padding: clamp(24px, 4.4vw, 40px);
  border: 1.5px solid var(--stroke-strong);
  background: var(--panel);
  box-shadow: var(--hard-shadow);
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const PlateMeta = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--stroke);
  font: 700 10.5px var(--mono);
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted);

  span.pct {
    color: var(--cinnabar);
  }
`;

const BrandRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
`;

const BrandTitle = styled.div`
  font-family: var(--serif);
  font-weight: 700;
  font-size: clamp(28px, 4.6vw, 40px);
  line-height: 1;
  letter-spacing: -0.02em;
  color: var(--text-strong);

  em {
    font-style: italic;
    font-weight: 600;
    color: var(--cinnabar);
  }
`;

const SealMark = styled(motion.div)`
  flex-shrink: 0;
  padding: 6px 10px;
  border: 2px solid var(--cinnabar);
  outline: 1px solid rgba(var(--cinnabar-rgb), 0.36);
  outline-offset: 2px;
  background: rgba(var(--cinnabar-rgb), 0.06);
  transform: rotate(-3deg);
  font: 700 11px var(--mono);
  letter-spacing: 0.14em;
  color: var(--cinnabar);
  user-select: none;
`;

const ProgressTrack = styled.div`
  position: relative;
  width: 100%;
  height: 3px;
  background: var(--stroke);
  overflow: hidden;
`;

const ProgressFill = styled.div`
  height: 100%;
  width: 100%;
  background: var(--cinnabar);
  transform-origin: left center;
  transition: transform 0.08s linear;
`;

const StatusRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font: 10.5px var(--mono);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--dim);
`;

const MIN_LOADER_MS = 850;
const MAX_WAIT_MS = 2200;

const InitialLoader = ({ lang = "en", onFinish }) => {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !prefersReducedMotion);
  const [exiting, setExiting] = useState(false);
  const [progress, setProgress] = useState(() =>
    prefersReducedMotion ? 100 : 0
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      onFinish?.();
      return undefined;
    }

    let cancelled = false;
    let rafId = 0;
    let exitTimer = 0;
    let doneTimer = 0;
    let assetsReady = document.readyState === "complete";
    const startTime = performance.now();

    const markAssetsReady = () => {
      assetsReady = true;
    };

    const fontPromise = document.fonts?.ready
      ? document.fonts.ready.catch(() => {})
      : Promise.resolve();

    const loadPromise =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise((resolve) => {
            window.addEventListener("load", resolve, { once: true });
          });

    Promise.all([fontPromise, loadPromise]).then(markAssetsReady);

    const maxGuard = window.setTimeout(markAssetsReady, MAX_WAIT_MS);

    const finishLoading = () => {
      if (cancelled) return;
      setProgress(100);
      exitTimer = window.setTimeout(() => {
        if (cancelled) return;
        setExiting(true);
        onFinish?.();
        doneTimer = window.setTimeout(() => {
          if (!cancelled) setVisible(false);
        }, 420);
      }, 110);
    };

    const tick = (now) => {
      if (cancelled) return;
      const elapsed = now - startTime;
      const timeRatio = Math.min(1, elapsed / MIN_LOADER_MS);
      const eased = 1 - Math.pow(1 - timeRatio, 3);

      if (elapsed >= MIN_LOADER_MS && assetsReady) {
        finishLoading();
        return;
      }

      const cap = assetsReady ? 99 : 88;
      setProgress(Math.min(cap, Math.round(eased * cap)));
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(maxGuard);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [prefersReducedMotion, onFinish]);

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {visible ? (
        <LoaderBackdrop
          key="initial-archive-loader"
          role="status"
          aria-live="polite"
          aria-label={
            lang === "id"
              ? "Memuat halaman portofolio"
              : "Loading portfolio archive"
          }
          $exiting={exiting}
          initial={{ clipPath: "inset(0% 0 0% 0)", opacity: 1 }}
          animate={
            exiting
              ? { clipPath: "inset(0 0 100% 0)", opacity: 0.96 }
              : { clipPath: "inset(0% 0 0% 0)", opacity: 1 }
          }
          transition={{ duration: 0.42, ease: EASE_INK }}
        >
          <LoaderGrid aria-hidden="true" />
          <LoaderPlate
            initial={{ opacity: 0, y: 14 }}
            animate={exiting ? { opacity: 0, y: -18 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: EASE_INK }}
          >
            <PlateMeta>
              <span>
                {lang === "id"
                  ? "CH.00 · EDISI ARSIP"
                  : "CH.00 · ARCHIVE EDITION"}
              </span>
              <span className="pct">{String(progress).padStart(2, "0")}%</span>
            </PlateMeta>

            <BrandRow>
              <BrandTitle>
                Fahrul <em>Setiawan</em>
              </BrandTitle>
              <SealMark
                aria-hidden="true"
                initial={{ scale: 1.25, rotate: -10, opacity: 0 }}
                animate={{ scale: 1, rotate: -3, opacity: 1 }}
                transition={{ ...STAMP_SPRING, delay: 0.08 }}
              >
                F·S
              </SealMark>
            </BrandRow>

            <DryBrushStroke height={14} />

            <ProgressTrack aria-hidden="true">
              <ProgressFill
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </ProgressTrack>

            <StatusRow>
              <span>
                {lang === "id" ? "MEMBUKA ARSIP KARYA" : "OPENING ARCHIVE"}
              </span>
              <span>IT GENERALIST</span>
            </StatusRow>
          </LoaderPlate>
        </LoaderBackdrop>
      ) : null}
    </AnimatePresence>
  );
};

export default InitialLoader;
