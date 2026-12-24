"use client";
import Image from "next/image";
import FRED from "@/assets/fred.svg";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import gsap from "gsap";

const FromAndFromTo = () => {
  const container = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.fromTo(
        ".fred",
        { x: 700, y: 400, opacity: 0 },
        {
          x: 400,
          y: 200,
          scale: 3,
          opacity: 1,
          rotation: 360,
          duration: 3,
        },
      );
    },
    { scope: container },
  );
  return (
    <main ref={container} className="w-full h-full bg-blue-500">
      <Image src={FRED} className="fred" alt="fred" />
    </main>
  );
};

export default FromAndFromTo;
