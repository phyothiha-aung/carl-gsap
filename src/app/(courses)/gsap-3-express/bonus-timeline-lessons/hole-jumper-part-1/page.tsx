"use client";
import gsap from "gsap";
import HERMAN from "@/assets/herman.svg";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import Image from "next/image";
import { GSDevTools } from "gsap/GSDevTools";

const HoleJumper = () => {
  const container = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.set(".demo", { autoAlpha: 1 });
      const tl = gsap.timeline();
      tl.from(".hole", { scale: 0, repeat: 1, yoyo: true })
        .fromTo(".herman", { y: 110 }, { y: -180, ease: "power1.out" }, 0.2)
        .to(".herman", { y: 0, ease: "power1.in" }, ">");

      GSDevTools.create();
    },
    { scope: container },
  );
  return (
    <main
      ref={container}
      className="h-dvh flex flex-col gap-5 justify-center items-center bg-gray-700"
    >
      <div className="demo invisible relative w-100 aspect-square bg-gray-300 overflow-hidden">
        <div className="hermanWrapper w-full h-75 relative z-1 overflow-hidden">
          <Image
            className="herman absolute w-25 h-auto bottom-0 left-37.5 will-change-transform"
            src={HERMAN}
            alt="Herman"
          />
        </div>
        <div className="hole absolute w-37.5 h-5 rounded-[50%] bg-black left-31.25 top-72.5 z-0"></div>
      </div>
    </main>
  );
};

export default HoleJumper;
