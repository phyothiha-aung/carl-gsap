"use client";
import Image from "next/image";
import GREEN from "@/assets/fred.svg";
import PURPLE from "@/assets/fred-purple.svg";
import BLUE from "@/assets/fred-blue.svg";
import PINK from "@/assets/fred-pink.svg";
import ORANGE from "@/assets/fred-orange.svg";
import RED from "@/assets/fred-red.svg";
import BACKGROUND from "@/assets/space-background.webp";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import gsap from "gsap";

const Stagger = () => {
  const container = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      // A numeric stagger is shorthand for each: 0.1, spacing tween start times by 0.1 seconds.
      //   gsap.to("#freds img", { y: -200, stagger: 0.1 });

      // The each property explicitly sets the interval between tween start times.
      //   gsap.to("#freds img", { y: -200, stagger: {
      //     each: 0.1
      //   } });

      // amount: 1 spreads the tween start times over a 1-second stagger interval;
      // it does not set the duration of each tween.
      gsap.to("#freds img", {
        y: -200,
        stagger: {
          amount: 1,
          from: "edges",
        },
      });
    },
    { scope: container },
  );
  return (
    <main
      ref={container}
      className="relative w-full h-200 bg-blue-500 overflow-hidden"
    >
      <Image
        src={BACKGROUND}
        className="background absolute inset-0 w-full h-full object-cover"
        alt="background"
        loading="eager"
      />

      <div
        id="freds"
        className="relative w-full h-full flex items-end *:flex-1 *:min-w-0"
      >
        <Image src={GREEN} className="green" alt="green fred" />
        <Image src={PURPLE} className="purple" alt="purple fred" />
        <Image src={BLUE} className="blue" alt="blue fred" />
        <Image src={PINK} className="pink" alt="pink fred" />
        <Image src={ORANGE} className="orange" alt="orange fred" />
        <Image src={RED} className="red" alt="red fred" />
      </div>
    </main>
  );
};

export default Stagger;
