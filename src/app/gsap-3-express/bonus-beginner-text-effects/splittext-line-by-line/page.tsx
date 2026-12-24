"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useRef } from "react";

const SplitTextLineByLine = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const animation = gsap.timeline();
      const split = new SplitText("p", { type: "lines" });
      gsap.set(".wrapper", { autoAlpha: 1 });

      animation.from(split.lines, {
        opacity: 0,
        rotationX: -90,
        rotationY: -45,
        transformOrigin: "50% 50% -200",
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.1,
      });
    },
    { scope: container },
  );

  return (
    <main
      ref={container}
      className="h-dvh p-5 text-white flex justify-center items-center"
    >
      <div className="wrapper w-80 invisible">
        <p className="text-lg perspective-normal">
          line by line animation with split text Lorem ipsum dolor sit amet
          consectetur adipisicing elit. Dignissimos, rerum corrupti ea
          voluptatibus ex earum sunt laborum nihil dicta facere laboriosam,
          obcaecati natus impedit eius asperiores doloribus voluptate
          recusandae, optio quidem architecto? Ipsum vitae sequi, ad dolorem
          mollitia vel qui?
        </p>
      </div>
    </main>
  );
};

export default SplitTextLineByLine;
