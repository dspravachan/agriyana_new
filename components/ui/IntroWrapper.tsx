"use client";

import { useState } from "react";
import SunriseIntro from "@/components/ui/SunriseIntro";

export default function IntroWrapper({ children }: { children: React.ReactNode }) {
  const [introDone, setIntroDone] = useState(false);

  return (
    <>
      <SunriseIntro onComplete={() => setIntroDone(true)} />
      <div
        style={{
          opacity: introDone ? 1 : 0,
          transition: "opacity 0.6s ease",
        }}
      >
        {children}
      </div>
    </>
  );
}
