"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import gsap from "gsap";

const ClearProps = () => {
  const container = useRef<HTMLDivElement>(null);

  return (
    <main
      ref={container}
      className="w-full h-full bg-gray-500 flex flex-col gap-10 justify-center items-center"
    >
      <div className="flex flex-col items-center gap-10">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div
            key={item}
            onClick={(e) =>
              gsap.to(e.target, { backgroundColor: "gray", width: "75%" })
            }
            className={`${item % 2 === 0 ? "blue bg-blue-300" : "pink bg-pink-400"} h-10 w-30 rounded-md square`}
          ></div>
        ))}
      </div>

      <button
        className="bg-blue-500 px-5 py-2 rounded-lg cursor-pointer"
        onClick={() =>
          // gsap.set(".square", { clearProps: "backgroundColor,width" })
          gsap.set(".square", { clearProps: "all" })
        }
      >
        Clear
      </button>
    </main>
  );
};

export default ClearProps;
