"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { GSDevTools } from "gsap/GSDevTools";
import { SplitText } from "gsap/SplitText";
import { useRef } from "react";

const GettingStartedWithSplitText = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const animation = gsap.timeline();
      gsap.set(".wrapper", { autoAlpha: 1 });

      const split = new SplitText("h1", { type: "chars" });

      animation.from(split.chars, {
        opacity: 0,
        y: 30,
        ease: "back(4)",
        stagger: 0.05,
      });

      GSDevTools.create({ animation });
    },
    { scope: container },
  );

  return (
    <main ref={container} className="h-dvh p-5 text-white">
      <div className="wrapper invisible">
        <h1>Letter by letter animation with split text</h1>
      </div>
    </main>
  );
};

export default GettingStartedWithSplitText;
