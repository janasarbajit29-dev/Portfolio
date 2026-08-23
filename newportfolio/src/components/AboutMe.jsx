import React, { useRef } from "react";
import { User, Code, MapPin, Mail, CheckCircle2, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const AboutMe = () => {
  const container = useRef();
  const leftCard = useRef();
  const rightCard = useRef();
  const progressBars = useRef([]);

  const skills = [
    { name: "JavaScript / TypeScript", level: 95 },
    { name: "React / Next.js", level: 90 },
    { name: "Node.js / Express", level: 85 },
    { name: "Python / Django", level: 75 },
    { name: "SQL / MongoDB", level: 80 },
    { name: "HTML / CSS / Tailwind", level: 95 },
  ];

  useGSAP(() => {
    // Reveal Cards
    gsap.from([leftCard.current, rightCard.current], {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: container.current,
        start: "top 80%",
      }
    });

    // Animate Progress Bars and Numbers
    progressBars.current.forEach((bar, index) => {
      const fill = bar.querySelector(".progress-fill");
      const number = bar.querySelector(".progress-number");
      const targetLevel = skills[index].level;
      
      gsap.to(fill, {
        width: `${targetLevel}%`,
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: rightCard.current,
          start: "top 75%",
        }
      });

      // Count up animation
      gsap.fromTo(number, 
        { innerText: 0 },
        { 
          innerText: targetLevel,
          duration: 1.5,
          snap: { innerText: 1 },
          ease: "power2.out",
          scrollTrigger: {
            trigger: rightCard.current,
            start: "top 75%",
          },
          onUpdate: function() {
            number.innerText = Math.round(this.targets()[0].innerText) + "%";
          }
        }
      );
    });
  }, { scope: container });

  return (
    <section id="about" ref={container} className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* LEFT CARD: ABOUT ME */}
          <div ref={leftCard} className="bg-slate-800 border border-slate-700 p-7 sm:p-9 rounded-3xl flex flex-col justify-between shadow-xl hover:-translate-y-1 transition-transform duration-300">
            <div>
              {/* Card Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-slate-700 border border-slate-600 flex items-center justify-center text-emerald-400">
                  <User className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-serif font-bold text-white tracking-tight">About Me</h2>
              </div>

              {/* Bio Description */}
              <p className="text-slate-300 text-base leading-relaxed mb-8">
                I'm a full-stack developer with a strong focus on building modern, responsive and user-friendly web applications. I enjoy solving complex problems and continuously learning new technologies.
              </p>

              {/* Details Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
                
                {/* Name */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-medium">Name</div>
                    <div className="text-sm font-semibold text-white">Sarbajit Jana</div>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-medium">Location</div>
                    <div className="text-sm font-semibold text-white">Kolkata, India</div>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-medium">Email</div>
                    <div className="text-sm font-semibold text-emerald-400 truncate max-w-[180px]">janasarbajit29@gmail.com</div>
                  </div>
                </div>

                {/* Availability */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-medium">Availability</div>
                    <div className="text-sm font-semibold text-emerald-400 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      Open to Work
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Action Button */}
            <div>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl border border-slate-600 bg-slate-700 text-emerald-400 hover:text-slate-950 hover:bg-emerald-400 font-semibold text-sm transition-all duration-300 shadow-lg"
              >
                <span>More About Me</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* RIGHT CARD: MY EXPERTISE / SKILLS */}
          <div ref={rightCard} id="skills" className="bg-slate-800 border border-slate-700 p-7 sm:p-9 rounded-3xl flex flex-col justify-between shadow-xl hover:-translate-y-1 transition-transform duration-300">
            <div>
              {/* Card Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-slate-700 border border-slate-600 flex items-center justify-center text-emerald-400">
                  <Code className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-serif font-bold text-white tracking-tight">My Expertise</h2>
              </div>

              {/* Progress Bars */}
              <div className="space-y-5">
                {skills.map((skill, index) => (
                  <div 
                    key={index} 
                    className="space-y-2"
                    ref={(el) => (progressBars.current[index] = el)}
                  >
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-semibold text-slate-200">{skill.name}</span>
                      <span className="progress-number font-bold text-emerald-400">0%</span>
                    </div>

                    {/* Progress Track */}
                    <div className="h-2.5 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                      <div className="progress-fill h-full bg-emerald-400 rounded-full w-0 shadow-[0_0_12px_rgba(251,176,45,0.4)]" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Subtext info */}
            <div className="mt-8 pt-4 border-t border-slate-700 flex items-center justify-between text-xs text-slate-400">
              <span>Continuously learning & adopting new tech</span>
              <span className="text-emerald-400 font-medium">99.9% Code Quality</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutMe;
