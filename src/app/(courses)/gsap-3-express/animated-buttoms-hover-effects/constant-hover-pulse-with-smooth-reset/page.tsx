"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

const ConstantHoverPulseWithSmoothReset = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const btn = container.current?.querySelector("button");
      if (!btn) return;

      const scaleTween = gsap.to(btn, {
        scale: 1,
        repeat: -1,
        yoyo: true,
        paused: true,
      });

      btn.addEventListener("mouseenter", () => scaleTween.restart());
      btn.addEventListener("mouseleave", () => {
        scaleTween.pause();
        gsap.to(btn, { scale: 0.7 });
      });
    },
    { scope: container },
  );

  return (
    <main
      ref={container}
      className="w-full h-dvh flex items-center justify-center"
    >
      <div className="w-100 aspect-square bg-blue-200 flex flex-col justify-center items-center relative">
        <span className="text-black text-5xl font-bold">Your Dream</span>
        <span className="text-black text-6xl font-bold">Vacation</span>
        <button className="bg-green-800 text-2xl px-6 py-5 scale-70 font-semibold rounded-2xl absolute bottom-5 right-5 will-change-transform">
          Book Now
        </button>
      </div>
    </main>
  );
};

export default ConstantHoverPulseWithSmoothReset;
