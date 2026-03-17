"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/all";
import Image from "next/image";

// Ensure GSAP registers the plugin only on the client side
if (typeof window !== "undefined") {
  gsap.registerPlugin(Draggable);
}

// Using actual couple photos from the assets directory
const photos = [
  { id: 1, src: "/assets/4.jpg", rotation: -5, x: -30, y: -60 },
  { id: 2, src: "/assets/5.jpg", rotation: 8, x: 20, y: 10 },
  { id: 3, src: "/assets/8.jpg", rotation: -12, x: 40, y: -40 },
  { id: 4, src: "/assets/20.jpg", rotation: 4, x: -20, y: 60 },
];

export default function StorySection() {
  const containerRef = useRef<HTMLElement>(null);
  
  useEffect(() => {
    // Initialize Draggable for all scrapbook items
    if (typeof window !== "undefined") {
      Draggable.create(".scrapbook-item", {
        type: "x,y",
        edgeResistance: 0.65,
        bounds: containerRef.current,
        inertia: true,
        onDragStart: function() {
          gsap.to(this.target, { scale: 1.05, zIndex: 99, duration: 0.2 });
        },
        onDragEnd: function() {
          gsap.to(this.target, { scale: 1, zIndex: 10, duration: 0.2 });
        }
      });
    }
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative w-full min-h-screen py-20 px-4 flex flex-col items-center justify-center bg-dark overflow-hidden border-b-8 border-white"
    >
      <div className="max-w-4xl w-full z-20 pointer-events-none mb-32 md:mb-0">
        <h2 
          className="font-bernoru text-5xl md:text-8xl text-white mb-8 md:mb-12 uppercase text-center md:text-left"
          style={{ textShadow: "4px 4px 0 var(--text-main), -4px -4px 0 #555" }}
        >
          TẬP 1: BỌN MÌNH
        </h2>
        
        <div className="bg-white text-black p-6 md:p-10 brutalist-border border-black rotate-1 max-w-2xl transform transition-transform duration-200 pointer-events-auto shadow-[12px_12px_0_0_#333]">
          <p className="font-sans text-lg md:text-xl leading-relaxed font-bold">
            Từ những con beat lofi đến những đêm cháy máy trên stage. <br /><br />
            Bọn mình tìm thấy nhau giữa cái nhịp điệu xô bồ của Hà Nội. Không khoa trương, chỉ cần đi cùng nhau là đủ bật mode on. 
          </p>
        </div>
      </div>

      {/* Draggable Scrapbook Elements */}
      <div className="absolute inset-0 pointer-events-none touch-none">
        {photos.map((photo, i) => (
          <div 
            key={photo.id}
            className="scrapbook-item absolute top-1/2 left-1/2 w-48 h-64 md:w-64 md:h-80 bg-white p-2 md:p-3 border-2 border-dashed border-gray-400 pointer-events-auto cursor-grab active:cursor-grabbing shadow-xl"
            style={{ 
              transform: `translate(-50%, -50%) translate(${photo.x}px, ${photo.y}px) rotate(${photo.rotation}deg)`,
              zIndex: 10 + i
            }}
          >
            <div className="relative w-full h-[85%] bg-zinc-200 overflow-hidden flex items-center justify-center">
              <Image 
                src={photo.src}
                alt="Couple"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-300"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="mt-3 text-center font-courier font-bold text-sm text-black">
              <span className="bg-gray-200 px-2 py-1 italic">TAPE {photo.id}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
