import React, { useRef } from "react";
import { ArrowUp } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useGSAP(() => {
    gsap.from(footerRef.current, {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: footerRef.current,
        start: "top 95%",
      }
    });
  }, { scope: footerRef });

  return (
    <footer ref={footerRef} className="relative z-10 border-t border-slate-700 bg-slate-900 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* LOGO */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FBB02D] flex items-center justify-center font-bold text-slate-950 text-base shadow-[0_0_15px_rgba(251,176,45,0.4)]">
              SJ
            </div>
            <span className="text-lg font-serif font-bold text-white tracking-tight">
              Sarbajit Jana
            </span>
          </div>

          {/* COPYRIGHT */}
          <div className="text-xs text-slate-400 font-medium text-center">
            © {new Date().getFullYear()} Sarbajit Jana. All rights reserved.
          </div>

          {/* QUICK LINKS & BACK TO TOP */}
          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center gap-4 text-xs font-medium text-slate-400">
              <a href="#home" className="hover:text-emerald-400 transition-colors">Home</a>
              <a href="#about" className="hover:text-emerald-400 transition-colors">About</a>
              <a href="#projects" className="hover:text-emerald-400 transition-colors">Projects</a>
              <a href="#contact" className="hover:text-emerald-400 transition-colors">Contact</a>
            </div>

            {/* Back to top button */}
            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full border border-slate-700 bg-slate-800 flex items-center justify-center text-emerald-400 hover:bg-emerald-400 hover:text-slate-950 transition-all duration-300 shadow-lg cursor-pointer"
              title="Back to Top"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
