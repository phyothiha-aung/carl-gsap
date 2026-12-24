"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { GSDevTools } from "gsap/GSDevTools";
import { SplitText } from "gsap/SplitText";
import { useRef } from "react";

const SplitTextWordByWord = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const animation = gsap.timeline();
      const split = new SplitText("h1", { type: "words" });
      gsap.set(".wrapper", { autoAlpha: 1 });

      animation.from(split.words, {
        opacity: 0,
        rotation: -40,
        scale: 0.4,
        ease: "back",
        stagger: 0.1,
      });

      GSDevTools.create({ animation });
    },
    { scope: container },
  );

  return (
    <main ref={container} className="h-dvh p-5 text-white">
      <div className="wrapper invisible">
        <h1>Word by word animation with split text</h1>
      </div>
    </main>
  );
};

export default SplitTextWordByWord;
