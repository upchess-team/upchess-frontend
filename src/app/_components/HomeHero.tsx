"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

const PawnScene = dynamic(() => import("./PawnScene"), { ssr: false });

class SceneBoundary extends Component<
  { children: ReactNode; onFailure: () => void },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onFailure();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/** 왼쪽 여백을 비워 두고, 표시 가능한 환경에서만 장식용 폰을 회전시킨다. */
export function HomeHero() {
  const container = useRef<HTMLDivElement>(null);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(false);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [started, setStarted] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const onFailure = useCallback(() => {
    setFailed(true);
    setReady(false);
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => {
      setMotionAllowed(!preference.matches);
      if (preference.matches) setReady(false);
    };
    const updateVisibility = () =>
      setPageVisible(document.visibilityState === "visible");
    updateMotion();
    updateVisibility();
    preference.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    if (container.current) observer.observe(container.current);
    return () => {
      preference.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
      observer.disconnect();
    };
  }, []);

  const active = motionAllowed && visible && pageVisible;
  if (active && !started) setStarted(true);

  return (
    <div
      ref={container}
      aria-hidden="true"
      className="relative -mt-20 h-svh sm:-mt-26 min-h-96 max-h-[64rem] overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-y-0 right-0 w-[88%] select-none sm:w-3/4 lg:-right-[3%] lg:w-[62%]">
        <div
          className={`absolute inset-0 flex items-center justify-center ${ready && motionAllowed && !failed ? "invisible" : "visible"}`}
        >
          <Image
            src="/hero/pawn.webp"
            alt=""
            width={940}
            height={1120}
            preload
            unoptimized
            className="h-[76%] w-[76%] -rotate-[8deg] object-contain"
          />
        </div>
        {started && motionAllowed && !failed && (
          <SceneBoundary onFailure={onFailure}>
            <PawnScene
              active={active}
              onReady={onReady}
              onFailure={onFailure}
            />
          </SceneBoundary>
        )}
      </div>
    </div>
  );
}
