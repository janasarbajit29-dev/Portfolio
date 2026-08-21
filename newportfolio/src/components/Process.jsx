import React, { useRef } from "react";
import { Search, FileText, Edit3, Code, ShieldCheck, Rocket, GitCommit } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const Process = () => {
  const container = useRef();
  const lineRef = useRef();
  const stepCards = useRef([]);

  const steps = [
    {
      num: "01",
      title: "Discover",
      icon: Search,
      desc: "Understanding goals, requirements and project scope.",
    },
    {
      num: "02",
      title: "Plan",
      icon: FileText,
      desc: "Planning architecture, tech stack and project roadmap.",
    },
    {
      num: "03",
      title: "Design",
      icon: Edit3,
      desc: "Creating wireframes and beautiful UI/UX designs.",
    },
    {
      num: "04",
      title: "Develop",
      icon: Code,
      desc: "Writing clean, scalable and efficient code with best practices.",
    },
    {
      num: "05",
      title: "Test",
      icon: ShieldCheck,
      desc: "Testing for bugs, performance and cross-browser issues.",
    },
    {
      num: "06",
      title: "Deploy",
      icon: Rocket,
      desc: "Deploying to production and ensuring smooth launch.",
    },
  ];

  useGSAP(() => {
    // Animate connecting line
    gsap.fromTo(lineRef.current,
      { width: "0%" },
      { 
        width: "100%", 
        duration: 2, 
        ease: "power2.out",
        scrollTrigger: {
          trigger: container.current,
          start: "top 70%",
        }
      }
    );

    // Stagger step cards sliding in
    gsap.fromTo(stepCards.current, 
      { x: -50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container.current,
          start: "top 85%",
        }
      }
    );
  }, { scope: container });

  return (
    <section id="process" ref={container} className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="flex items-center gap-3 mb-16">
          <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-emerald-400">
            <GitCommit className="w-5 h-5" />
          </div>
          <h2 className="text-3xl font-serif font-bold text-white tracking-tight">My Work Process</h2>
        </div>

        {/* CONNECTING LINE & 6 STEPS CONTAINER */}
        <div className="relative">
          
          {/* Horizontal Glowing Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-[44px] left-8 right-8 h-0.5 bg-slate-800 z-0 overflow-hidden rounded-full">
             <div ref={lineRef} className="h-full bg-gradient-to-r from-emerald-400/20 via-emerald-400 to-emerald-400/20 shadow-[0_0_15px_rgba(251,176,45,0.6)] w-0" />
          </div>

          {/* 6 Steps Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 relative z-10">
            {steps.map((step, index) => {
              const StepIcon = step.icon;
              return (
                <div
                  key={index}
                  ref={(el) => (stepCards.current[index] = el)}
                  className="bg-slate-800 p-6 rounded-3xl border border-slate-700 flex flex-col items-center text-center group shadow-xl hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-400/10 transition-all duration-300"
                >
                  {/* Glowing Node Icon Circle */}
                  <div className="w-16 h-16 rounded-full bg-slate-900 border-2 border-slate-700 flex items-center justify-center text-slate-400 mb-5 group-hover:border-emerald-400 group-hover:text-emerald-400 transition-all duration-300 shadow-lg">
                    <StepIcon className="w-7 h-7 group-hover:-translate-y-1 group-hover:rotate-12 transition-transform duration-300" />
                  </div>

                  {/* Step Number */}
                  <div className="text-xs font-extrabold text-emerald-400 tracking-wider mb-1">
                    {step.num}
                  </div>

                  {/* Step Title */}
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                    {step.title}
                  </h3>

                  {/* Step Description */}
                  <p className="text-slate-300 text-xs leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Process;
