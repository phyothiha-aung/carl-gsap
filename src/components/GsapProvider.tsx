"use client";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { GSDevTools } from "gsap/GSDevTools";
import { TextPlugin } from "gsap/TextPlugin";
import { SplitText } from "gsap/SplitText";
import MotionPathPlugin from "gsap/MotionPathPlugin";
import type { ReactNode } from "react";

gsap.registerPlugin(
  useGSAP,
  TextPlugin,
  MotionPathPlugin,
  SplitText,
  GSDevTools,
);

interface GsapProviderProps {
  children: ReactNode;
}

export default function GsapProvider({ children }: GsapProviderProps) {
  return <>{children}</>;
}
