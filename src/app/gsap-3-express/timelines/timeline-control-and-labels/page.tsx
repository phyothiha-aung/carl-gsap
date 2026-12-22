"use client";
import Image from "next/image";
import GREEN from "@/assets/fred.svg";
import PURPLE from "@/assets/fred-purple.svg";
import BLUE from "@/assets/fred-blue.svg";
import PINK from "@/assets/fred-pink.svg";
import ORANGE from "@/assets/fred-orange.svg";
import RED from "@/assets/fred-red.svg";
import BACKGROUND from "@/assets/space-background.webp";
import INTRO from "@/assets/meet-the-freds.webp";
import TIME from "@/assets/time.webp";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import gsap from "gsap";

const TimelineControlAndLabels = () => {
  const container = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      gsap.set("#demo", { scale: 0.7 });

      timeline.current = gsap
        .timeline()
        .from("#demo", { opacity: 0, duration: 1 })
        .from("#title", { opacity: 0, duration: 1, scale: 0, ease: "back" })
        .from(
          "#freds img",
          { y: 160, stagger: 0.5, duration: 0.8, ease: "back" },
          "+=2",
        )
        .add("test")
        .from("#time", { xPercent: 100, duration: 1, ease: "bounce" });
    },
    { scope: container },
  );
  return (
    <main ref={container} className="w-full">
      <div id="demo" className="w-full h-150 relative overflow-hidden">
        <Image
          src={BACKGROUND}
          className="background absolute inset-0 w-full h-full object-cover"
          alt="background"
          loading="eager"
        />

        <div className="w-full absolute bg-blue-400 top-2/5 flex items-center justify-center">
          <Image
            src={INTRO}
            id="title"
            className="background absolute w-4/5"
            alt="background"
            loading="eager"
          />
        </div>
        <Image
          src={TIME}
          id="time"
          className="background absolute top-10 right-0 mx-auto"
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
      </div>

      <div className="flex gap-3 p-4">
        <button
          type="button"
          className="rounded-md bg-white px-4 py-2 font-medium text-blue-700 shadow-sm transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          onClick={() => timeline.current?.play()}
        >
          Play
        </button>
        <button
          type="button"
          className="rounded-md bg-white px-4 py-2 font-medium text-blue-700 shadow-sm transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          onClick={() => timeline.current?.pause()}
        >
          Pause
        </button>
        <button
          type="button"
          className="rounded-md bg-white px-4 py-2 font-medium text-blue-700 shadow-sm transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          onClick={() => timeline.current?.reverse()}
        >
          Reverse
        </button>
        <button
          type="button"
          className="rounded-md bg-white px-4 py-2 font-medium text-blue-700 shadow-sm transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          onClick={() => timeline.current?.restart()}
        >
          Restart
        </button>
        <button
          type="button"
          className="rounded-md bg-white px-4 py-2 font-medium text-blue-700 shadow-sm transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          onClick={() => timeline.current?.play("test")}
        >
          Test
        </button>
      </div>
    </main>
  );
};

export default TimelineControlAndLabels;
