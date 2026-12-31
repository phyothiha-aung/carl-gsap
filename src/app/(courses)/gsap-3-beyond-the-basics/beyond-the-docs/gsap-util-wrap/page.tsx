"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { GSDevTools } from "gsap/GSDevTools";
import { SplitText } from "gsap/SplitText";
import { useRef } from "react";

const GsapUtilWrap = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const animation = gsap.timeline();
      gsap.set(".wrapper", { autoAlpha: 1 });

      const split = new SplitText("h1", { type: "chars" });

      const startY = gsap.utils.wrap([-100, 100]);
      const rotation = gsap.utils.wrap([-100, 100]);
      const colors = gsap.utils.wrapYoyo(["pink", "yellow", "aqua"]);
      const endY = gsap.utils.wrap([-50, -50, -50, 50, 50, 50]);

      animation
        .from(split.chars, {
          opacity: 0,
          y: startY,
          rotation: rotation,
          stagger: {
            each: 0.05,
            from: "center",
          },
        })
        .to(split.chars, {
          color: colors,
        })
        .to(split.chars, {
          y: endY,
        });

      GSDevTools.create({ animation });
    },
    { scope: container },
  );

  return (
    <main
      ref={container}
      className="h-dvh p-5 text-white flex items-center justify-center"
    >
      <div className="wrapper invisible">
        <h1 className="text-4xl">alternate direction</h1>
      </div>
    </main>
  );
};

export default GsapUtilWrap;
