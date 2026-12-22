"use client";
import Image from "next/image";
import FRED from "@/assets/fred.svg";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import gsap from "gsap";

const TweenControl = () => {
  const container = useRef<HTMLDivElement>(null);
  const tween = useRef<gsap.core.Tween | null>(null);

  useGSAP(
    () => {
      tween.current = gsap.to(".fred", {
        duration: 3,
        x: 600,
        ease: "none",
        paused: true,
      });
    },
    { scope: container },
  );

  return (
    <main ref={container} className="w-full h-full bg-blue-500">
      <Image src={FRED} className="fred" alt="fred" loading="eager" />

      <div className="flex gap-3 p-4">
        <button
          type="button"
          className="rounded-md bg-white px-4 py-2 font-medium text-blue-700 shadow-sm transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          onClick={() => tween.current?.play()}
        >
          Play
        </button>
        <button
          type="button"
          className="rounded-md bg-white px-4 py-2 font-medium text-blue-700 shadow-sm transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          onClick={() => tween.current?.pause()}
        >
          Pause
        </button>
        <button
          type="button"
          className="rounded-md bg-white px-4 py-2 font-medium text-blue-700 shadow-sm transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          onClick={() => tween.current?.reverse()}
        >
          Reverse
        </button>
        <button
          type="button"
          className="rounded-md bg-white px-4 py-2 font-medium text-blue-700 shadow-sm transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          onClick={() => tween.current?.restart()}
        >
          Restart
        </button>
      </div>
    </main>
  );
};

export default TweenControl;
