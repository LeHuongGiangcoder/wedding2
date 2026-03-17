"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    // Initially position the cursor off-screen to avoid flash
    gsap.set(cursor, { x: -100, y: -100 });

    const onMouseMove = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", onMouseMove);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="custom-cursor hidden md:block mix-blend-difference pointer-events-none fixed top-0 left-0 w-8 h-8 border-2 border-neo-yellow bg-transparent z-[9999] rounded-none will-change-transform"
      style={{ transform: "translate(-50%, -50%)" }}
    >
      <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-neo-red -translate-x-1/2 -translate-y-1/2"></div>
    </div>
  );
}
