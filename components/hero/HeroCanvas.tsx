"use client";

import {
  Component,
  useCallback,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";

import { useMediaQuery } from "@/lib/useMediaQuery";
import styles from "./HeroCanvas.module.css";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

class SceneBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function InteractiveScene({
  stage,
}: {
  stage: RefObject<HTMLDivElement | null>;
}) {
  const { resolvedTheme } = useTheme();
  const [ready, setReady] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const onUnavailable = useCallback(() => setUnavailable(true), []);

  if (unavailable) return null;

  return (
    <SceneBoundary>
      <div className={styles.interactive} data-ready={ready}>
        <HeroScene
          stage={stage}
          theme={resolvedTheme === "light" ? "light" : "dark"}
          onReady={onReady}
          onUnavailable={onUnavailable}
        />
      </div>
    </SceneBoundary>
  );
}

export default function HeroCanvas() {
  const stage = useRef<HTMLDivElement>(null);
  const canAnimate = useMediaQuery(
    "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  );

  return (
    <div ref={stage} aria-hidden="true" className={styles.stage}>
      <div className={styles.fallback}>
        <div className={styles.stack}>
          <div className={styles.board} />
          <div className={styles.board} />
          <div className={styles.board} />
          <div className={styles.board}>
            <span className={styles.chip}>AA</span>
          </div>
        </div>
      </div>
      {canAnimate && <InteractiveScene stage={stage} />}
    </div>
  );
}
