"use client";

import { useState } from "react";

export default function RSVPSection() {
  const [formState, setFormState] = useState("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("loading");
    setTimeout(() => {
      setFormState("success");
    }, 1500);
  };

  return (
    <section className="relative w-full min-h-screen py-20 px-4 bg-zinc-900 text-white flex flex-col items-center justify-center border-b-8 border-bg-light overflow-hidden">
      
      <div className="z-10 w-full max-w-3xl">
        <h2 className="font-bernoru text-5xl md:text-8xl lg:text-9xl uppercase text-center mb-8 md:mb-12 relative">
          <span className="relative z-10 glitch inline-block" data-text="CHỐT ĐƠN">CHỐT ĐƠN</span>
        </h2>
        
        {formState === "success" ? (
          <div className="bg-dark text-white p-6 md:p-10 brutalist-border border-white shadow-[8px_8px_0_0_#fff] md:shadow-[12px_12px_0_0_#fff] text-center">
            <h3 className="font-bernoru text-2xl md:text-4xl mb-4">TÍN HIỆU ĐÃ NHẬN!</h3>
            <p className="font-courier text-2xl md:text-3xl">&gt; Hẹn gặp homie tại Hôn Lễ Áp Mái.</p>
            <p className="font-courier text-2xl md:text-3xl animate-pulse mt-4">_</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-bg-light text-text-main p-4 md:p-12 brutalist-border shadow-[8px_8px_0_0_var(--text-main)] md:shadow-[16px_16px_0_0_var(--text-main)] transform hover:-rotate-1 transition-transform">
            
            {/* Terminal header */}
            <div className="bg-dark text-white px-3 md:px-4 py-3 mb-6 md:mb-8 font-courier text-lg md:text-2xl flex justify-between items-center border-b-4 border-neo-yellow">
              <span>rsvp.exe</span>
              <div className="flex space-x-2">
                <div className="w-3 h-3 bg-neo-red rounded-none cursor-pointer hover:bg-white"></div>
                <div className="w-3 h-3 bg-neo-yellow rounded-none cursor-pointer hover:bg-white"></div>
                <div className="w-3 h-3 bg-neo-green rounded-none cursor-pointer hover:bg-white"></div>
              </div>
            </div>

            <div className="space-y-4 md:space-y-6">
              <div>
                <label className="block font-bernoru text-xl md:text-3xl mb-2 uppercase">Tên người anh em</label>
                <input 
                  type="text" 
                  required
                  placeholder="AKA / Tên thật..."
                  className="w-full bg-white border-4 border-dark p-3 md:p-4 font-sans text-2xl md:text-3xl outline-none focus:border-neo-blue focus:bg-neo-yellow/10 transition-colors"
                />
              </div>

              <div>
                <label className="block font-bernoru text-xl md:text-3xl mb-2 uppercase">Đi một mình hay có cạ?</label>
                <select className="w-full bg-white border-4 border-dark p-3 md:p-4 font-sans text-2xl md:text-3xl outline-none focus:border-neo-blue appearance-none cursor-pointer">
                  <option>Solo mode (1 người)</option>
                  <option>Mang theo cạ cứng (+1)</option>
                </select>
              </div>

              <div>
                <label className="block font-bernoru text-xl md:text-3xl mb-2 uppercase">Lời chúc cho homie</label>
                <textarea 
                  rows={4}
                  placeholder="Thả một câu chúc cực cháy..."
                  className="w-full bg-white border-4 border-dark p-3 md:p-4 font-sans text-2xl md:text-3xl outline-none focus:border-neo-blue focus:bg-neo-yellow/10 transition-colors resize-none"
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full brutalist-button text-lg md:text-2xl py-4 md:py-6 bg-neo-red text-white border-dark hover:bg-dark hover:text-neo-red mt-2 md:mt-4 relative overflow-hidden group cursor-pointer text-center"
                disabled={formState === "loading"}
              >
                <span className="relative z-10 font-sans tracking-widest text-center uppercase">
                  {formState === "loading" ? "UPLOADING..." : "GỬI TÍN HIỆU"}
                </span>
                <div className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-in-out mix-blend-difference pointer-events-none"></div>
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Decorative texts */}
      <div className="absolute top-10 left-10 hidden md:block">
        <p className="font-courier text-4xl text-black opacity-30 rotate-90 origin-left pointer-events-none">NO CAP</p>
      </div>
    </section>
  );
}
