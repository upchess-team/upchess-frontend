"use client";

import { useQuery } from "@tanstack/react-query";
import { sessionQuery } from "@/domains/session/api/queries";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/shared/ui/button";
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

/** 클럽 소개와 세션별 이동 링크를 표시하고, 가능한 환경에서만 장식용 폰을 회전시킨다. */
export function HomeHero() {
  const session = useQuery(sessionQuery);
  const container = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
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

  useEffect(() => {
    const hero = container.current;
    const text = copy.current;
    if (!hero || !text) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(text.children, {
        y: -32,
        stagger: 0.08,
        duration: 0.65,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 0.35,
        },
      });
    });
    return () => media.revert();
  }, []);

  const active = motionAllowed && visible && pageVisible;
  if (active && !started) setStarted(true);

  return (
    <div className="relative -mt-20 before:pointer-events-none before:absolute before:inset-y-0 before:left-1/2 before:w-[100cqw] before:-translate-x-1/2 before:bg-hero-dots before:bg-size-[23px_23px] sm:-mt-26">
      <div
        ref={container}
        className="relative flex min-h-[44rem] flex-col overflow-hidden pt-28 sm:pt-36 lg:h-svh lg:min-h-[36rem] lg:max-h-[64rem] lg:justify-center lg:pt-0"
      >
        <div ref={copy} className="relative z-10 lg:w-1/2">
          <h1 className="aspect-[4236/715] w-52 max-w-full bg-foreground mask-[url('/hero/upchess.svg')] mask-contain mask-left mask-no-repeat sm:w-80 lg:w-104">
            <span className="sr-only">UPCHESS</span>
          </h1>
          <p className="mt-5 text-xl leading-relaxed break-keep sm:text-2xl">
            부산 금정구의 주말 체스 클럽
          </p>
          <Link
            href={session.data ? "/rankings" : "/login"}
            className={buttonVariants({ size: "lg", className: "mt-8" })}
          >
            {session.data ? "클럽 랭킹 보기" : "로그인"}
          </Link>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none relative ml-auto h-96 w-[88%] select-none sm:h-[28rem] sm:w-3/4 lg:absolute lg:inset-y-0 lg:-right-[3%] lg:h-auto lg:w-[62%]"
        >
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
    </div>
  );
}
