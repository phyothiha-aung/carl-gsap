"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

const nav = ["home", "about", "portfolio", "contact us"];

const RolloverHoverEffectsForMultipleElements = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.defaults({ duration: 0.3 });
      const items = gsap.utils.toArray<HTMLDivElement>(".item");

      items.forEach((item) => {
        const q = gsap.utils.selector(item);

        const tl = gsap
          .timeline({ paused: true })
          .to(q(".text"), {
            color: "white",
            x: 10,
            scale: 1.3,
            transformOrigin: "0% 50%",
          })
          .to(q(".dot"), { backgroundColor: "#f93", scale: 1.5 }, 0);

        item.addEventListener("mouseenter", () => tl.play());
        item.addEventListener("mouseleave", () => tl.reverse());
      });
    },
    { scope: container },
  );

  return (
    <main ref={container} className="p-5">
      {nav.map((item) => (
        <div key={item} className="item flex items-center cursor-pointer mt-1">
          <div className="dot w-5 aspect-square rounded-full mr-3 bg-[#4a5565]"></div>
          <div className="text text-[#6a7282] font-bold uppercase m-1 text-4xl text-nowrap">
            {item}
          </div>
        </div>
      ))}
    </main>
  );
};

export default RolloverHoverEffectsForMultipleElements;
