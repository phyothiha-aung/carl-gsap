"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

const SimpleRolloverHoverEffects = () => {
  const container = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      gsap.defaults({ duration: 0.3 });
      tl.current = gsap
        .timeline({ paused: true })
        .to(".text", { color: "white", x: 10 })
        .to(".dot", { backgroundColor: "#f93", scale: 1.5 }, 0);
    },
    { scope: container },
  );

  return (
    <main ref={container} className="p-5">
      <div
        onMouseEnter={() => {
          tl.current?.play();
        }}
        onMouseLeave={() => {
          tl.current?.reverse();
        }}
        className="item flex items-center cursor-pointer"
      >
        <div className="dot w-5 aspect-square rounded-full mr-3 bg-[#4a5565]"></div>
        <div className="text text-[#6a7282] font-bold uppercase m-1 text-4xl text-nowrap">
          Home
        </div>
      </div>
    </main>
  );
};

export default SimpleRolloverHoverEffects;
