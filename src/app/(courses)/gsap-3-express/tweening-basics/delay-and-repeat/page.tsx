"use client";
import Image from "next/image";
import GREEN from "@/assets/fred.svg";
import PINK from "@/assets/fred-pink.svg";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import gsap from "gsap";

const DelayAndRepeat = () => {
  const container = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.to(".green", { duration: 2, x: 600, repeat: -1, yoyo: true });
      gsap.to(".pink", { duration: 2, x: 600, delay: 1 });
    },
    { scope: container },
  );
  return (
    <main ref={container} className="w-full h-full bg-blue-500">
      <Image src={GREEN} className="green" alt="fred" />
      <Image src={PINK} className="pink" alt="fred" />
    </main>
  );
};

export default DelayAndRepeat;
