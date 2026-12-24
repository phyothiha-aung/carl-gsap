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
      const tl = gsap.timeline({ repeat: 1, yoyo: true, repeatDelay: 1 });
      tl.from(".hole", { scale: 0, repeat: 1, yoyo: true })
        .fromTo(
          ".herman",
          { y: 156, scaleY: 2 },
          { y: -180, scaleY: 1, ease: "power1.out" },
          0.2,
        )
        .to(".herman", { y: -3, ease: "power1.in" }, ">")
        .to(".herman", {
          scaleY: 0.7,
          scaleX: 1.3,
          transformOrigin: "center bottom",
          repeat: 1,
          yoyo: true,
          duration: 0.2,
        })
        .to("#shadow", { opacity: 1, duration: 0.2 }, 0.7)
        .to("#shadow", { scaleX: 0.7, ease: "power1.in" }, ">");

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
        <div className="hermanWrapper w-full h-76 relative z-1 overflow-hidden rounded-[46%]">
          <Image
            className="herman absolute w-25 h-auto bottom-0 left-37.5 will-change-transform"
            src={HERMAN}
            alt="Herman"
          />
        </div>
        <div
          id="shadow"
          className="opacity-0 absolute w-37.5 h-5 rounded-[50%] left-31.25 top-72.5 z-0 bg-radial from-[rgba(100,100,100,0.6)] from-25% to-[rgba(0,0,0,0)] to-75% bg-no-repeat"
        ></div>
        <div className="hole absolute w-37.5 h-5 rounded-[50%] bg-black left-31.25 top-72.5 z-0"></div>
      </div>
    </main>
  );
};

export default HoleJumper;
