"use client";
import { useRef } from "react";
import gsap from "gsap";

const TweenControl = () => {
  const container = useRef<HTMLDivElement>(null);

  return (
    <main
      ref={container}
      className="w-full h-full bg-blue-500 flex items-center justify-center gap-10"
    >
      <div className="flex flex-col items-center gap-3">
        <span className="font-medium text-white">gsap.from()</span>
        <button
          onMouseEnter={() =>
            gsap.from(".bg", { scale: 0, duration: 1, ease: "circ" })
          }
          className="relative cursor-pointer rounded-full w-30 aspect-square bg-white border border-black flex items-center justify-center"
        >
          <div className="bg rounded-full inset-0 bg-purple-500 absolute z-0"></div>
          <span className="text-black z-1">hover</span>
        </button>
      </div>

      <div className="flex flex-col items-center gap-3">
        <span className="font-medium text-white">gsap.fromTo()</span>
        <button
          onMouseEnter={() =>
            gsap.fromTo(
              ".bg",
              { scale: 0, duration: 1, ease: "circ" },
              { scale: 1, ease: "circ" },
            )
          }
          className="relative cursor-pointer rounded-full w-30 aspect-square bg-white border border-black flex items-center justify-center"
        >
          <div className="bg rounded-full inset-0 bg-purple-500 absolute z-0"></div>
          <span className="text-black z-1">hover</span>
        </button>
      </div>
    </main>
  );
};

export default TweenControl;
