import React, { useState, useRef } from "react";
import { Send, Mail, Phone, MapPin, CheckCircle2, MessageSquare, Sparkles } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const container = useRef();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 4000);
  };

  useGSAP(() => {
    gsap.from(container.current, {
      y: 80,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: container.current,
        start: "top 80%",
      }
    });
  }, { scope: container });

  return (
    <section id="contact" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div ref={container} className="bg-slate-800 rounded-3xl border border-slate-700 p-8 sm:p-12 overflow-hidden relative shadow-2xl">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            
            {/* LEFT COLUMN */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full">
              <div>
                
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-700 text-emerald-400 text-xs font-semibold mb-6 shadow-lg">
                  <Sparkles className="w-4 h-4 text-[#FBB02D]" />
                  <span>Get In Touch</span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-white tracking-tight mb-4 leading-tight">
                  Let's Build Something Great
                </h2>

                <p className="text-slate-300 text-base leading-relaxed mb-8">
                  Have a project in mind or want to collaborate? I'd love to hear from you.
                </p>

                {/* Contact List */}
                <div className="space-y-5 mb-8">
                  
                  {/* Email */}
                  <div className="flex items-center gap-4 group">
                    <div className="w-11 h-11 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center text-emerald-400 shrink-0 group-hover:scale-110 transition-transform shadow-lg">
                      <Mail className="w-5 h-5 group-hover:animate-pulse" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 font-medium">Email</div>
                      <a href="mailto:hello@sarbajit.dev" className="text-sm font-semibold text-white hover:text-emerald-400 transition-colors">
                        hello@sarbajit.dev
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center gap-4 group">
                    <div className="w-11 h-11 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center text-emerald-400 shrink-0 group-hover:scale-110 transition-transform shadow-lg">
                      <Phone className="w-5 h-5 group-hover:animate-pulse" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 font-medium">Phone</div>
                      <a href="tel:+919876543210" className="text-sm font-semibold text-white hover:text-emerald-400 transition-colors">
                        +91 98765 43210
                      </a>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-4 group">
                    <div className="w-11 h-11 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center text-emerald-400 shrink-0 group-hover:scale-110 transition-transform shadow-lg">
                      <MapPin className="w-5 h-5 group-hover:animate-pulse" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 font-medium">Location</div>
                      <div className="text-sm font-semibold text-white">
                        Kolkata, India
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              <div className="pt-4 border-t border-slate-700 text-xs text-slate-400">
                Typically responds within 24 hours
              </div>
            </div>

            {/* RIGHT COLUMN: CONTACT FORM */}
            <div className="lg:col-span-7">
              <form onSubmit={handleSubmit} className="bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-700 space-y-5 shadow-xl">
                
                {submitted && (
                  <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-sm font-medium flex items-center gap-2 animate-in fade-in">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    Thank you! Your message has been sent successfully.
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name Input */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-all duration-300"
                    />
                  </div>

                  {/* Email Input */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">Your Email</label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-all duration-300"
                    />
                  </div>
                </div>

                {/* Subject Input */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Subject</label>
                  <input
                    type="text"
                    required
                    placeholder="Project Inquiry"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-all duration-300"
                  />
                </div>

                {/* Message Input */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Your Message</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell me about your project or idea..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-all duration-300 resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-[#FBB02D] hover:bg-amber-400 text-slate-950 font-bold text-base flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 hover:shadow-[0_0_20px_rgba(251,176,45,0.6)]"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4" />
                </button>

              </form>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
