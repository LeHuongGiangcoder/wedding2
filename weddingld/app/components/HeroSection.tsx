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
        <p className="font-courier text-white text-2xl sm:text-5xl md:text-8xl bg-black px-4 py-2 md:px-6 md:py-3 brutalist-border text-center tracking-widest">
          LOADING... HÔN LỄ ÁP MÁI
        </p>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce z-10">
        <p className="font-courier text-2xl md:text-4xl bg-white text-black px-4 py-2 shadow-[4px_4px_0_0_rgba(0,0,0,1)] tracking-wider">
          [SCROLL DOWN, HOMIE]
        </p>
      </div>
      
      <div className="marquee-container absolute top-4 left-0 w-full overflow-hidden flex whitespace-nowrap bg-white text-black py-2 font-courier text-4xl border-y-2 border-black rotate-1 tracking-wider">
        <div className="animate-marquee inline-block">
          THE DROP /// 2026 /// THE DROP /// 2026 /// THE DROP /// 2026 /// THE DROP /// 2026 /// THE DROP /// 2026 /// 
        </div>
      </div>
    </section>
  );
}
