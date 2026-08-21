import React, { useState, useRef, useEffect } from "react";
import { MessageSquareQuote, TrendingUp, Star, Users, Briefcase, Award } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const TestimonialsAndStats = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const container = useRef();
  const quoteRef = useRef();
  const statNumbers = useRef([]);

  const testimonials = [
    {
      quote: "Sarbajit is an exceptional developer! He delivered our project on time with clean code and amazing attention to detail. Highly recommended!",
      name: "Hamza Ali",
      role: "CEO, TechSolutions",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
      rating: 5,
    },
    {
      quote: "Working with Sarbajit was a game changer. His technical expertise and quick communication made our platform launch seamless and stress-free.",
      name: "Sophia Martinez",
      role: "Product Manager, InnovateX",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop",
      rating: 5,
    },
    {
      quote: "Top-notch code quality and outstanding UI design skills! He brought our SaaS vision to life faster than we anticipated.",
      name: "David Chen",
      role: "Founder, CloudPulse",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
      rating: 5,
    },
  ];

  const stats = [
    { icon: Users, value: "20+", label: "Happy Clients" },
    { icon: Briefcase, value: "20+", label: "Projects Completed" },
    { icon: Award, value: "4+", label: "Years Experience" },
    { icon: Star, value: "99%", label: "Satisfaction Rate" },
  ];

  // Fade transition for testimonial change
  useEffect(() => {
    if (quoteRef.current) {
      gsap.fromTo(quoteRef.current, 
        { opacity: 0, y: 10 }, 
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
      );
    }
  }, [activeTestimonial]);

  useGSAP(() => {
    // Stat counters
    statNumbers.current.forEach((el, index) => {
      const targetVal = stats[index].value;
      const numOnly = parseInt(targetVal.replace(/\D/g, ''));
      const suffix = targetVal.replace(/[0-9]/g, '');

      gsap.fromTo(el, 
        { innerText: 0 },
        { 
          innerText: numOnly,
          duration: 2,
          snap: { innerText: 1 },
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
          },
          onUpdate: function() {
            el.innerText = Math.round(this.targets()[0].innerText) + suffix;
          }
        }
      );
    });

    // Fade up sections
    gsap.from(".fade-up-box", {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: container.current,
        start: "top 75%",
      }
    });

  }, { scope: container });

  return (
    <section id="testimonials" ref={container} className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT: WHAT CLIENTS SAY */}
          <div className="fade-up-box lg:col-span-6 bg-slate-800 p-7 sm:p-9 rounded-3xl border border-slate-700 flex flex-col justify-between shadow-xl hover:-translate-y-1 transition-transform duration-300">
            <div>
              {/* Header */}
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-slate-700 border border-slate-600 flex items-center justify-center text-emerald-400">
                  <MessageSquareQuote className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-serif font-bold text-white tracking-tight">What Clients Say</h2>
              </div>

              {/* Current Testimonial Quote */}
              <div ref={quoteRef} className="min-h-[160px] flex flex-col justify-between">
                
                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-4 text-amber-400">
                  {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#FBB02D] text-[#FBB02D]" />
                  ))}
                </div>

                <p className="text-slate-200 text-base sm:text-lg italic leading-relaxed mb-6 font-light">
                  "{testimonials[activeTestimonial].quote}"
                </p>

                {/* Author Info */}
                <div className="flex items-center gap-4">
                  <img
                    src={testimonials[activeTestimonial].image}
                    alt={testimonials[activeTestimonial].name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-emerald-400/40 shadow-lg"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-white leading-tight">
                      — {testimonials[activeTestimonial].name}
                    </h3>
                    <p className="text-xs text-emerald-400 font-medium mt-0.5">
                      {testimonials[activeTestimonial].role}
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Pagination Dots */}
            <div className="flex items-center justify-center gap-2 mt-8 pt-4 border-t border-slate-700">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    activeTestimonial === idx
                      ? "w-8 bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]"
                      : "w-2.5 bg-slate-700 hover:bg-slate-600"
                  }`}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>

          </div>

          {/* RIGHT: BY THE NUMBERS */}
          <div className="fade-up-box lg:col-span-6 bg-slate-800 p-7 sm:p-9 rounded-3xl border border-slate-700 flex flex-col justify-between shadow-xl hover:-translate-y-1 transition-transform duration-300">
            <div>
              {/* Header */}
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-slate-700 border border-slate-600 flex items-center justify-center text-emerald-400">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-serif font-bold text-white tracking-tight">By The Numbers</h2>
              </div>

              {/* 4 Stat Boxes Grid */}
              <div className="grid grid-cols-2 gap-5">
                {stats.map((stat, idx) => {
                  const StatIcon = stat.icon;
                  return (
                    <div
                      key={idx}
                      className="bg-slate-900 p-6 rounded-2xl border border-slate-700 flex flex-col items-center justify-center text-center group hover:border-emerald-400/50 transition-all duration-300 hover:-translate-y-1 shadow-lg"
                    >
                      <StatIcon className="w-5 h-5 text-emerald-400 mb-2 group-hover:scale-110 group-hover:-translate-y-1 transition-transform" />
                      <div 
                        ref={(el) => (statNumbers.current[idx] = el)}
                        className="text-3xl sm:text-4xl font-extrabold text-[#FBB02D] mb-1 group-hover:scale-105 transition-transform tracking-tight"
                      >
                        0
                      </div>
                      <div className="text-xs font-medium text-slate-300">
                        {stat.label}
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>

            <div className="mt-8 pt-4 border-t border-slate-700 text-center text-xs text-slate-400">
              Proven track record of delivering high quality software solutions
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default TestimonialsAndStats;
