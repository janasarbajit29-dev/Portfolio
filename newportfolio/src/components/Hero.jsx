import React, { useRef, useEffect } from "react";
import { ArrowRight, MessageSquare, Mail, Briefcase, Layers, Star } from "lucide-react";
import profileImage from "../assets/picture.png";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const Hero = () => {
  const container = useRef();
  const titleRef = useRef();
  const subtextRef = useRef();
  const imageRef = useRef();
  const card1Ref = useRef();
  const card2Ref = useRef();
  const card3Ref = useRef();
  const codeCardRef = useRef();

  useGSAP(() => {
    gsap.from(titleRef.current, { y: 50, opacity: 0, duration: 1.2, ease: "power3.out" });
    gsap.from(subtextRef.current, { y: 30, opacity: 0, duration: 1, delay: 0.3, ease: "power2.out" });
    
    gsap.fromTo(imageRef.current, { scale: 1.05, opacity: 0 }, { scale: 1, opacity: 1, duration: 2, ease: "power2.out" });
    gsap.to(imageRef.current, { y: -15, duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut" });

    gsap.from([card1Ref.current, card2Ref.current, card3Ref.current, codeCardRef.current], {
      x: 50, opacity: 0, duration: 1, stagger: 0.15, delay: 0.6, ease: "back.out(1.2)"
    });
  }, { scope: container });

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!container.current) return;
      const xPos = (e.clientX / window.innerWidth - 0.5) * 2;
      const yPos = (e.clientY / window.innerHeight - 0.5) * 2;

      gsap.to(card1Ref.current, { x: xPos * 15, y: yPos * 15, duration: 1, ease: "power2.out" });
      gsap.to(card2Ref.current, { x: xPos * 30, y: yPos * 30, duration: 1, ease: "power2.out" });
      gsap.to(card3Ref.current, { x: xPos * -20, y: yPos * -20, duration: 1, ease: "power2.out" });
      gsap.to(codeCardRef.current, { x: xPos * 10, y: yPos * -15, duration: 1, ease: "power2.out" });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" ref={container} className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT CONTENT COLUMN */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Developer Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800 border border-slate-700 mb-8">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#FBB02D]" />
              <span className="text-xs font-medium text-slate-300 tracking-wide">
                Full Stack Developer
              </span>
            </div>

            {/* Main Headline */}
            <h1 ref={titleRef} className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-white leading-[1.1] mb-6 drop-shadow-2xl">
              I build <span className="text-white">digital</span><br />
              <span className="text-emerald-400 italic">web experiences</span><br />
               that stand out.
            </h1>

            {/* Subtitle / Bio */}
            <p ref={subtextRef} className="text-base sm:text-lg text-slate-400 font-normal leading-relaxed max-w-xl mb-10">
              I'm <span className="text-white font-semibold">Sarbajit Jana</span> , a passionate Full Stack Developer who turns ideas into modern, scalable, and engaging web applications.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-12 w-full sm:w-auto">
              <button
                onClick={() => scrollToSection("projects")}
                className="bg-emerald-400 hover:bg-emerald-500 text-slate-950 px-7 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 text-sm transition-all duration-300 shadow-xl shadow-emerald-400/20"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => scrollToSection("contact")}
                className="px-7 py-3.5 rounded-xl border border-slate-600 bg-transparent text-slate-300 hover:text-white hover:border-slate-400 font-medium flex items-center justify-center gap-2.5 text-sm transition-all duration-300"
              >
                <span>Let's Talk</span>
                <MessageSquare className="w-4 h-4" />
              </button>
            </div>

            {/* Social Icons Row */}
            <div className="flex items-center gap-3">
              {/* GitHub */}
              <a
                href="https://github.com/janasarbajit29-dev"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-xl border border-slate-800 bg-slate-900 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-600 transition-all duration-300"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/sarbajit-jana-713809361"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-xl border border-slate-800 bg-slate-900 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-600 transition-all duration-300"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>

               
              {/* <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="w-10 h-10 rounded-xl border border-slate-800 bg-slate-900 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-600 transition-all duration-300"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a> */}

              {/* Email */}
              <a
                href="https://mail.google.com/"
                aria-label="Email"
                className="w-10 h-10 rounded-xl border border-slate-800 bg-slate-900 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-600 transition-all duration-300"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* RIGHT HERO GRAPHIC & USER PHOTO */}
          <div className="lg:col-span-5 relative flex items-center justify-center mt-12 lg:mt-0">
            
            {/* Note: Background gradients are now handled globally in App.jsx */}

            <div className="relative w-full max-w-[900px] flex items-center justify-center z-10 pb-30">
              
              {/* USER PHOTO */}
              <div ref={imageRef} className="relative z-10 flex justify-center w-full">
                <img
                  src={profileImage}
                  alt="Sarbajit Jana"
                  className="w-auto h-[400px] md:h-[550px] object-contain object-bottom drop-shadow-[0_15px_25px_rgba(0,0,0,0.6)]"
                  onError={(e) => {
                    e.target.src = "/profile.jpeg";
                  }}
                />
              </div>

              {/* FLOATING BADGE 1: 4+ Years Experience (Top Right) */}
              <div ref={card1Ref} className="absolute top-16 -right-2 sm:-right-8 z-20 bg-slate-700 border border-slate-600/50 px-4 py-3 rounded-xl flex flex-col justify-center shadow-2xl shadow-slate-950/80 min-w-[130px]">
                <div className="flex items-center justify-between w-full">
                   <div className="text-[28px] font-bold text-slate-100 leading-none">4+</div>
                   <Briefcase className="w-5 h-5 text-emerald-400" />
                </div>
                <div className="text-[11px] text-slate-400 font-medium leading-tight mt-0.5">Years of<br/>Experience</div>
              </div>
              
              {/* FLOATING BADGE 2: 20+ Projects Completed (Middle Right) */}
              <div ref={card2Ref} className="absolute top-1/2 -right-6 sm:-right-12 -translate-y-1/2 z-20 bg-slate-700 border border-slate-600/50 px-4 py-3 rounded-xl flex flex-col justify-center shadow-2xl shadow-slate-950/80 min-w-[130px]">
                <div className="flex items-center justify-between w-full">
                   <div className="text-[28px] font-bold text-slate-100 leading-none">20+</div>
                   <Layers className="w-5 h-5 text-emerald-400" />
                </div>
                <div className="text-[11px] text-slate-400 font-medium leading-tight mt-0.5">Projects<br/>Completed</div>
              </div>

              {/* FLOATING BADGE 3: 99% Client Satisfaction (Bottom Right) */}
              <div ref={card3Ref} className="absolute bottom-20 -right-2 sm:-right-8 z-20 bg-slate-700 border border-slate-600/50 px-4 py-3 rounded-xl flex flex-col justify-center shadow-2xl shadow-slate-950/80 min-w-[130px]">
                <div className="flex items-center justify-between w-full">
                   <div className="text-[28px] font-bold text-slate-100 leading-none">99%</div>
                   <Star className="w-5 h-5 text-emerald-400" />
                </div>
                <div className="text-[11px] text-slate-400 font-medium leading-tight mt-0.5">Client<br/>Satisfaction</div>
              </div>

              {/* FLOATING CODE SNIPPET CARD (Bottom Left) */}
              <div ref={codeCardRef} className="absolute bottom-8 -left-4 sm:-left-12 z-20 bg-slate-700 border border-slate-600/50 px-5 py-4 rounded-xl shadow-2xl shadow-slate-950/80 flex items-start gap-4">
                <div className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#FBB02D] animate-pulse"></div>
                <div className="text-cyan-400 font-mono font-bold text-xl mt-1">
                  &lt;/&gt;
                </div>
                <div className="text-left flex flex-col gap-1.5 pr-4">
                  <div className="text-xs text-slate-100 font-semibold w-full">Clean Code</div>
                  <div className="text-[11px] text-slate-400">Scalable Solutions</div>
                  <div className="text-[11px] text-slate-400">Pixel Perfect</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;