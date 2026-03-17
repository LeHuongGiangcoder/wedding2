"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function EventDetailsSection() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Optional timeline animations can be added here
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative w-full min-h-screen py-20 px-4 bg-white text-dark flex flex-col items-center justify-center border-b-8 border-black overflow-hidden"
    >
      {/* Background brutalist grid */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" 
           style={{ backgroundImage: `linear-gradient(var(--text-main) 2px, transparent 2px), linear-gradient(90deg, var(--text-main) 2px, transparent 2px)`, backgroundSize: '50px 50px' }}>
      </div>

      <div className="z-10 w-full max-w-5xl">
        <h2 className="font-bernoru text-6xl md:text-9xl uppercase text-center mb-16 relative">
          <span className="relative z-10 text-dark" style={{ textShadow: "4px 4px 0 var(--neo-red)" }}>TỌA ĐỘ BÁY</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {/* Timeline Block */}
          <div className="bg-white brutalist-border p-6 md:p-10 shadow-[8px_8px_0_0_var(--text-main)] transform -rotate-1 hover:rotate-1 transition-transform border-4 border-black">
            <h3 className="font-bernoru text-3xl md:text-4xl mb-6 border-b-4 border-dark pb-2 inline-block">TIMELINE</h3>
            
            <ul className="space-y-6 md:space-y-8 font-courier text-base md:text-lg font-bold">
              <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 border-b-2 border-dashed border-dark pb-3">
                <span className="w-fit bg-black text-white px-2 py-1">17:00</span>
                <span className="text-right sm:text-left">CHILL & ĐÓN KHÁCH</span>
              </li>
              <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 border-b-2 border-dashed border-dark pb-3">
                <span className="w-fit bg-black text-white px-2 py-1">18:00</span>
                <span className="text-right sm:text-left">NGHI LỄ CHÍNH THỨC</span>
              </li>
              <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 border-b-2 border-dashed border-dark pb-3">
                <span className="w-fit bg-neo-green text-dark px-2 py-1 border-2 border-black">18:30</span>
                <span className="text-right sm:text-left">LÊN NHẠC & NHẬP TIỆC</span>
              </li>
              <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 pt-3 text-neo-red text-lg md:text-xl">
                <span className="w-fit">[?] TILL LATE</span>
                <span className="text-right sm:text-left">AFTER PARTY</span>
              </li>
            </ul>
          </div>

          {/* Location Block */}
          <div className="bg-dark text-white brutalist-border border-4 border-white p-6 md:p-10 shadow-[8px_8px_0_0_#fff] transform rotate-1 hover:-rotate-1 transition-transform">
            <h3 className="font-bernoru text-4xl mb-6 text-white border-b-4 border-white pb-2 inline-block">LOCATION</h3>
            
            <div className="font-sans text-xl mb-8 space-y-4">
              <p className="font-bold border-l-4 border-neo-red pl-4">Ngày gõ nhịp: <br/><span className="text-white font-courier text-2xl">25 . 12 . 2026</span></p>
              <br/>
              <p className="font-bold text-2xl uppercase">Hội trường Thống Nhất</p>
              <p className="text-gray-400 text-base">Tầng 69, Landmark Lofi, Thành phố Hà Nội</p>
            </div>
            
            <a 
              href="#" 
              className="inline-block mt-4 brutalist-button w-full text-center py-4 bg-white text-dark text-xl font-bernoru hover:bg-neo-red hover:text-white transition-colors cursor-pointer"
            >
              MỞ BẢN ĐỒ
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
