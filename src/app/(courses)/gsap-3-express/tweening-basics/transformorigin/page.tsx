"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, useState, type MouseEvent } from "react";

type Transform = "scale" | "rotate";

const TransformOrigin = () => {
  const container = useRef<HTMLElement>(null);
  const [transform, setTransform] = useState<Transform>("scale");
  const [origin, setOrigin] = useState<{ x: number; y: number } | null>(null);

  const { contextSafe } = useGSAP({ scope: container });

  const animateFromOrigin = contextSafe(
    (event: MouseEvent<HTMLButtonElement>) => {
      const stage = event.currentTarget;
      const stageBounds = stage.getBoundingClientRect();
      const clientX =
        event.detail === 0
          ? stageBounds.left + stageBounds.width / 2
          : event.clientX;
      const clientY =
        event.detail === 0
          ? stageBounds.top + stageBounds.height / 2
          : event.clientY;
      const frame = stage.querySelector(".square-frame");
      const square = stage.querySelector(".square-transform");
      if (
        !(frame instanceof HTMLDivElement) ||
        !(square instanceof HTMLDivElement)
      ) {
        return;
      }

      const frameBounds = frame.getBoundingClientRect();
      const x = clientX - frameBounds.left;
      const y = clientY - frameBounds.top;
      setOrigin({
        x: clientX - stageBounds.left,
        y: clientY - stageBounds.top,
      });

      gsap.killTweensOf(square);
      gsap.set(square, {
        transformOrigin: `${x}px ${y}px`,
        scale: 1,
        rotation: 0,
      });
      gsap.to(square, {
        ...(transform === "scale" ? { scale: 0 } : { rotation: 360 }),
        duration: 0.6,
        ease: "power2.inOut",
        repeat: transform === "rotate" ? 0 : 1,
        yoyo: transform === "scale",
      });
    },
  );

  return (
    <main
      ref={container}
      className="flex min-h-screen flex-col items-center justify-center gap-6 bg-blue-500 px-4 py-10 text-white"
    >
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-2xl font-semibold">Transform Origin</h1>
        <p>
          Choose a transform, then click anywhere in the area to set its origin.
        </p>
        <p>
          The origin is the pivot point: X goes left to right, Y goes top to
          bottom, and (0, 0) is the square&apos;s top-left corner.
        </p>
      </div>

      <fieldset className="flex items-center gap-6">
        <legend className="sr-only">Choose a transform</legend>
        {(["scale", "rotate"] as const).map((option) => (
          <label
            key={option}
            className="flex cursor-pointer items-center gap-2"
          >
            <input
              type="radio"
              name="transform"
              value={option}
              checked={transform === option}
              onChange={() => setTransform(option)}
              className="accent-lime-300"
            />
            <span className="capitalize">{option}</span>
          </label>
        ))}
      </fieldset>

      <button
        type="button"
        onClick={animateFromOrigin}
        aria-label="Choose a transform origin and animate the square"
        className="relative flex min-h-[50vh] w-full items-center justify-center cursor-crosshair appearance-none border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        <div className="square-frame relative aspect-square w-72 max-w-[calc(100vw-2rem)]">
          <div className="square-transform absolute inset-0 border-2 border-white bg-purple-500 shadow-xl" />
        </div>
        {origin && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute z-10 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-blue-950 bg-lime-300 shadow"
            style={{ left: origin.x, top: origin.y }}
          />
        )}
      </button>
    </main>
  );
};

export default TransformOrigin;
