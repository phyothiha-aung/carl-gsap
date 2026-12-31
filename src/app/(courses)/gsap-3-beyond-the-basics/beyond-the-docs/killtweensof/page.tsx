"use client";
import Image from "next/image";
import FRED from "@/assets/fred.svg";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import gsap from "gsap";

const KillTweensOf = () => {
  const container = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.to(".square", {
        scale: 0.3,
        rotation: 360,
        repeat: -1,
        yoyo: true,
        duration: 1,
        ease: "none",
      });
    },
    { scope: container },
  );
  return (
    <main
      ref={container}
      className="w-full h-full bg-gray-500 flex flex-col gap-10 justify-center items-center"
    >
      <div className="flex items-center gap-10">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div
            key={item}
            className={`${item % 2 === 0 ? "blue bg-blue-300" : "pink bg-pink-400"} w-20 aspect-square rounded-md square`}
          ></div>
        ))}
      </div>

      <button
        className="bg-blue-500 px-5 py-2 rounded-lg cursor-pointer"
        onClick={() => gsap.killTweensOf(".blue", "rotation")}
      >
        Stop Blue Divs
      </button>
    </main>
  );
};

export default KillTweensOf;
