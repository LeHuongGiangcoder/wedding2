"use client";

import { useRef } from "react";

export default function DressCodeSection() {
  const containerRef = useRef<HTMLElement>(null);
  
  return (
    <section 
      ref={containerRef}
      className="relative w-full py-20 px-4 flex flex-col items-center bg-dark overflow-hidden border-b-8 border-bg-light"
    >
      <div className="max-w-4xl w-full z-20">
        <h2 className="font-bernoru text-5xl md:text-8xl text-white mb-8 md:mb-12 uppercase text-center"
            style={{ textShadow: "4px 4px 0 var(--text-main), -4px -4px 0 var(--neo-magenta)" }}>
          LÊN ĐỒ
        </h2>
        
        <div className="bg-bg-light text-text-main p-6 md:p-8 brutalist-border mb-8 md:mb-12 transform -rotate-1 max-w-3xl mx-auto shadow-[8px_8px_0_0_rgba(255,255,255,0.2)] md:shadow-[12px_12px_0_0_rgba(255,255,255,0.2)] hover:rotate-0 transition-transform mx-4 md:mx-auto">
          <p className="font-sans text-base md:text-xl leading-relaxed font-bold text-center">
            Dress code: Black, White & Rebel. <br/><br/>
            <span className="bg-neo-yellow text-dark px-2 block sm:inline mt-2 sm:mt-0">Mặc gì cũng được, miễn là bạn thấy cháy.</span> <br className="hidden sm:block"/><br className="hidden sm:block"/>
            Slide vào tiệc với outfit swagger nhất của homie.
          </p>
        </div>

        {/* Color Swatches */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-6 mt-8 md:mt-12 px-2">
          {/* Black */}
          <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 bg-black brutalist-border border-white hover:-translate-y-4 hover:scale-105 transition-all flex items-end p-2 cursor-crosshair rotate-2">
            <span className="font-courier text-white font-bold bg-white/20 px-1 text-xs md:text-base">#BLACK</span>
          </div>
          {/* White */}
          <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 bg-white brutalist-border border-black hover:-translate-y-4 hover:scale-105 transition-all flex items-end p-2 cursor-crosshair -rotate-2">
            <span className="font-courier text-black font-bold bg-black/20 px-1 text-xs md:text-base">#WHITE</span>
          </div>
          {/* Rebel Accent */}
          <div className="relative w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 bg-zinc-800 brutalist-border border-white hover:-translate-y-4 hover:scale-105 transition-all flex items-end p-2 cursor-crosshair rotate-3 overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-neo-red via-neo-magenta to-neo-blue opacity-80 group-hover:opacity-100 transition-opacity"></div>
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--color-bg-light)_2px,_transparent_2px)] bg-[size:10px_10px]"></div>
            <span className="font-courier text-white font-bold bg-black/50 px-1 relative z-20 text-xs md:text-base">#REBEL</span>
          </div>
        </div>
      </div>
    </section>
  );
}
