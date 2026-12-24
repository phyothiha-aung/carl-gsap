"use client";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { GSDevTools } from "gsap/GSDevTools";
import type { ReactNode } from "react";

gsap.registerPlugin(useGSAP, GSDevTools);

interface GsapProviderProps {
  children: ReactNode;
}

export default function GsapProvider({ children }: GsapProviderProps) {
  return <>{children}</>;
}
