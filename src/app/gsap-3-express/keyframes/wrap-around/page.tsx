"use client";
import gsap from "gsap";
import SLIME from "@/assets/slime.svg";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

const MID = 200;

const WrapAround = () => {
  const container = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      gsap.set(".slime", { xPercent: -50, x: 0, scale: 0 });

      tlRef.current = gsap.timeline().to(".slime", {
        keyframes: {
          "0%": { scale: 0, x: 0 },
          "40%": { scale: 1, x: MID + 100 },
          "50%": { scale: 1.4, x: MID },
          "60%": { scale: 1, x: MID - 100 },
          "100%": { scale: 0, x: 400 },
          easeEach: "none",
        },
        duration: 5,
      });
    },
    { scope: container },
  );

  return (
    <main
      ref={container}
      className="main h-dvh flex flex-col gap-5 justify-center items-center bg-gray-700"
    >
      <h1 className="text-gray-300 font-semibold text-2xl">
        Keyframes Simple Jump
      </h1>
      <div className="demo relative w-100 h-62.5 bg-gray-900 overflow-hidden">
        <div
          style={{ backgroundImage: `url(${SLIME.src})` }}
          className="slime w-20 h-12.5 bg-cover absolute top-25 will-change-transform"
        ></div>
      </div>
      <div className="buttonNav p-5">
        <button
          onClick={() => tlRef.current?.restart()}
          className="mr-2.5 px-5 py-2.5 bg-white text-gray-950 rounded-lg cursor-pointer"
        >
          play
        </button>
      </div>
    </main>
  );
};

export default WrapAround;
