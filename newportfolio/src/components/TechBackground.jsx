import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const TechBackground = () => {
  const container = useRef();
  
  useGSAP(() => {
    gsap.to(".bg-grid", {
      opacity: 0.08,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
    
    gsap.to(".flow-line", {
      y: window.innerHeight * 1.5,
      opacity: 0,
      duration: 8,
      stagger: {
        each: 2.5,
        repeat: -1
      },
      ease: "none"
    });
  }, { scope: container });

  return (
    <div ref={container} className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Grid Pattern Overlay */}
      <div 
        className="bg-grid absolute inset-0 opacity-[0.03]" 
        style={{
          backgroundImage: `linear-gradient(rgba(251, 176, 45, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(251, 176, 45, 0.2) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Floating flow lines */}
      <div className="absolute left-[20%] top-[-50%] w-[1px] h-[30%] bg-gradient-to-b from-transparent via-emerald-400 to-transparent flow-line opacity-50" />
      <div className="absolute left-[50%] top-[-50%] w-[1px] h-[40%] bg-gradient-to-b from-transparent via-emerald-400 to-transparent flow-line opacity-50" />
      <div className="absolute left-[80%] top-[-50%] w-[1px] h-[25%] bg-gradient-to-b from-transparent via-emerald-400 to-transparent flow-line opacity-50" />
    </div>
  );
};

export default TechBackground;
