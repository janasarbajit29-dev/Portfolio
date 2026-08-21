import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const TechMarquee = () => {
  const container = useRef();
  const marqueeInner = useRef();

  const technologies = [
    "React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS",
    "MongoDB", "PostgreSQL", "Python", "Docker", "GSAP", "Framer Motion", "AWS"
  ];

  // We duplicate the array to create a seamless loop
  const duplicatedTech = [...technologies, ...technologies];

  useGSAP(() => {
    // Continuous horizontal scrolling marquee
    gsap.to(marqueeInner.current, {
      xPercent: -50,
      ease: "none",
      duration: 20,
      repeat: -1,
    });
  }, { scope: container });

  return (
    <section ref={container} className="py-12 relative z-10 overflow-hidden bg-slate-900 border-y border-slate-700">
      
      {/* Label */}
      <div className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 hidden md:block">
        <div className="text-xs font-bold text-emerald-400 uppercase tracking-widest bg-slate-900 pr-4 shadow-[15px_0_15px_#0a251b]">
          Technologies I Love
        </div>
      </div>

      {/* Marquee Track */}
      <div className="flex w-fit overflow-visible whitespace-nowrap">
        <div ref={marqueeInner} className="flex gap-8 px-4 items-center">
          {duplicatedTech.map((tech, index) => (
            <div 
              key={index}
              className="flex items-center gap-3 px-6 py-3 rounded-xl bg-slate-800 border border-slate-700 hover:border-emerald-400 hover:text-emerald-400 transition-colors duration-300 shadow-md group cursor-default"
            >
              <div className="w-2 h-2 rounded-full bg-[#FBB02D] group-hover:shadow-[0_0_8px_#FBB02D] transition-shadow" />
              <span className="text-lg font-bold text-slate-300 group-hover:text-emerald-400 transition-colors">
                {tech}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Gradient fades on edges */}
      <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-slate-900 to-transparent pointer-events-none z-10" />
      <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-slate-900 to-transparent pointer-events-none z-10" />
      
    </section>
  );
};

export default TechMarquee;
