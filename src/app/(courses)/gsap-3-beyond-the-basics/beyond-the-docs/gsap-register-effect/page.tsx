"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { GSDevTools } from "gsap/GSDevTools";
import { SplitText } from "gsap/SplitText";
import { useRef } from "react";

interface RainbowConfig {
  y?: number;
  stagger?: number;
  colors: string[];
}

gsap.registerEffect({
  name: "rainbow",
  extendTimeline: true,
  defaults: {
    y: -100,
    stagger: 0.05,
    colors: ["aqua", "pink", "yellow"],
  },
  effect: (target: gsap.TweenTarget, config: RainbowConfig) => {
    const split = new SplitText(target as gsap.DOMTarget, { type: "chars" });
    const tl = gsap.timeline();

    tl.from(split.chars, {
      opacity: 0,
      y: config.y,
      stagger: config.stagger,
    }).to(
      split.chars,
      { color: gsap.utils.wrap(config.colors), stagger: 0.05 },
      0,
    );
    return tl;
  },
});

const GsapRegisterEffecct = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.set(".wrapper", { autoAlpha: 1 });

      const animation = gsap.timeline();

      animation.rainbow("h1").rainbow(
        "h2",
        {
          y: 50,
          colors: ["#0275db", "#5cb85c", "#5bc0de", "#f0ad4e", "#d9534f"],
        },
        0,
      );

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
        <h1 className="text-4xl font-bold text-center">Bob&apos;s Ice Cream</h1>
        <h2 className="text-2xl font-bold tracking-widest text-center">
          A rainbow of flavors
        </h2>
      </div>
    </main>
  );
};

export default GsapRegisterEffecct;
