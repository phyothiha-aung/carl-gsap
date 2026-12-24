"use client";
import gsap from "gsap";
import SLIME from "@/assets/slime.svg";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

const BenefitsDownsidesAndChallenges = () => {
  const container = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const playBtn = container.current?.querySelector("#play");
      const tl = gsap.timeline();
      tl.from("h1", { x: 100, opacity: 0 }).to(".slime", {
        keyframes: {
          "25%": { y: 0 },
          "50%": { y: -100, ease: "sine" },
          "75%": { y: 0, ease: "sine.in" },
          "100%": { x: 400, ease: "none" },
        },
        duration: 2,
        stagger: 0.4,
      });

      playBtn?.addEventListener("click", () => tl.restart());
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
          className={`slime w-20 h-12.5 bg-cover absolute top-25 -translate-x-full`}
        ></div>
        <div
          style={{ backgroundImage: `url(${SLIME.src})` }}
          className={`slime w-20 h-12.5 bg-cover absolute top-25 -translate-x-full`}
        ></div>
        <div
          style={{ backgroundImage: `url(${SLIME.src})` }}
          className={`slime w-20 h-12.5 bg-cover absolute top-25 -translate-x-full`}
        ></div>
        <div
          style={{ backgroundImage: `url(${SLIME.src})` }}
          className={`slime w-20 h-12.5 bg-cover absolute top-25 -translate-x-full`}
        ></div>
        <div
          style={{ backgroundImage: `url(${SLIME.src})` }}
          className={`slime w-20 h-12.5 bg-cover absolute top-25 -translate-x-full`}
        ></div>
        <div
          style={{ backgroundImage: `url(${SLIME.src})` }}
          className={`slime w-20 h-12.5 bg-cover absolute top-25 -translate-x-full`}
        ></div>
        <div
          style={{ backgroundImage: `url(${SLIME.src})` }}
          className={`slime w-20 h-12.5 bg-cover absolute top-25 -translate-x-full`}
        ></div>
      </div>
      <div className="buttonNav p-5">
        <button
          id="play"
          className="mr-2.5 px-5 py-2.5 bg-white text-gray-950 rounded-lg cursor-pointer"
        >
          play
        </button>
      </div>
    </main>
  );
};

export default BenefitsDownsidesAndChallenges;
