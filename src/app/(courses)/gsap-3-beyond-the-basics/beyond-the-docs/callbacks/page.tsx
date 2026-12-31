"use client";
import Image from "next/image";
import FRED from "@/assets/fred.svg";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import gsap from "gsap";

const Callbacks = () => {
  const container = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.to(".fred", {
        scale: 3,
        onComplete: () => console.log("completed"),
      });
    },
    { scope: container },
  );
  return (
    <main
      ref={container}
      className="w-full h-full bg-blue-500 flex justify-center items-center"
    >
      <Image src={FRED} className="fred" alt="fred" loading="eager" />
    </main>
  );
};

export default Callbacks;
