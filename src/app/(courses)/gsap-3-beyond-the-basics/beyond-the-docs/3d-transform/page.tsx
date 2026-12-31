"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import gsap from "gsap";
import { GSDevTools } from "gsap/GSDevTools";
import { SplitText } from "gsap/SplitText";

const ThreeDTransfrom = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.set(".square", { transformPerspective: 400 });
      const animation = gsap.timeline();

      animation.to(".square, .box", {
        rotateY: 360,
        duration: 8,
        ease: "none",
        transformOrigin: "50% 50%",
      });

      const split = new SplitText("h1", { type: "chars" });
      gsap.set(split.chars, { transformPerspective: 400 });
      gsap.to(split.chars, {
        duration: 1.2,
        rotationY: 360,
        rotationX: 360,
        ease: "back(2)",
        stagger: { amount: 1, ease: "power2.in" },
      });

      GSDevTools.create({ animation });
    },
    { scope: container },
  );

  return (
    <main
      ref={container}
      className="w-full h-full bg-gray-500 flex flex-col gap-10 justify-center items-center"
    >
      <div className="flex items-center gap-10 perspective-midrange">
        {Array.from({ length: 7 }).map((_, index) => (
          <div
            key={index}
            className={`h-30 aspect-square rounded-md box bg-pink-300`}
          ></div>
        ))}
      </div>
      <div className="flex items-center gap-10">
        {Array.from({ length: 7 }).map((_, index) => (
          <div
            key={index}
            className={`h-30 aspect-square rounded-md square bg-pink-300`}
          ></div>
        ))}
      </div>

      <h1 className="text-3xl font-bold tracking-wide">
        Animating with Code is Fun
      </h1>
    </main>
  );
};

export default ThreeDTransfrom;
