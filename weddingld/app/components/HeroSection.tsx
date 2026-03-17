"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  
  useEffect(() => {
    // Optional pixel reveal or parallax on scroll
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative w-full h-[100svh] flex flex-col justify-center items-center overflow-hidden border-b-8 border-white bg-dark"
    >
      {/* Background Image of the Couple */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-luminosity grayscale"
        style={{ backgroundImage: "url('/assets/13.jpg')" }}
      ></div>
      <div className="absolute inset-0 bg-black/60"></div>
      
      {/* Glitching Title */}
      <h1 
        className="font-bernoru text-[clamp(2.5rem,10vw,8rem)] text-white text-center uppercase tracking-tighter leading-none glitch pointer-events-none z-10 px-2"
        data-text="LOWG X DUONGFYNN"
      >
        LOWG X DUONGFYNN
      </h1>
      
      <div className="mt-6 md:mt-8 z-10 rotate-2 hover:-rotate-1 transition-transform duration-100">
        <p className="font-courier text-white text-sm sm:text-lg md:text-3xl bg-black px-3 py-1.5 md:px-4 md:py-2 brutalist-border text-center">
          LOADING... HÔN LỄ ÁP MÁI
        </p>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce z-10">
        <p className="font-courier text-sm font-bold bg-white text-black px-2">
          [SCROLL DOWN, HOMIE]
        </p>
      </div>
      
      <div className="marquee-container absolute top-4 left-0 w-full overflow-hidden flex whitespace-nowrap bg-white text-black py-1 font-courier font-bold border-y-2 border-black rotate-1">
        <div className="animate-marquee inline-block">
          THE DROP /// 2026 /// THE DROP /// 2026 /// THE DROP /// 2026 /// THE DROP /// 2026 /// THE DROP /// 2026 /// 
        </div>
      </div>
    </section>
  );
}
