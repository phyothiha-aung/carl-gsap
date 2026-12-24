"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

const TypewriterEffect = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.to("p", {
        text: "typewriter effect with GSAP 3",
        duration: 2,
        ease: "power1.in",
      });
    },
    { scope: container },
  );

  return (
    <main ref={container} className="h-dvh p-5">
      <p>I love pancakes so much!!!</p>
    </main>
  );
};

export default TypewriterEffect;
