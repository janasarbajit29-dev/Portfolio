import React from "react";

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="py-24 from-black via-indigo-950 to-black bg-gray-800"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* ===== LET'S CONNECT ===== */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-cyan-400">
            Let's Connect
          </h2>
          <p className="mt-3 text-gray-400">
            I'm always open to discussing new opportunities and exciting projects
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">

          {/* EMAIL */}
          <a
            href="https://mail.google.com/mail/u/0/#inbox"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 
            p-8 text-center shadow-xl hover:border-cyan-400 transition"
          >
            <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-cyan-500/20 
            flex items-center justify-center text-cyan-400 text-2xl">
              <i className="fa-regular fa-envelope"></i>
            </div>
            <h3 className="text-lg font-semibold text-white">Email</h3>
            <p className="text-gray-400 mt-1">
              janasarbajit29@gmail.com
            </p>
          </a>

          {/* LINKEDIN */}
          <a
            href="https://www.linkedin.com/in/sarbajit-jana-713809361"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 
            p-8 text-center shadow-xl hover:border-cyan-400 transition"
          >
            <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-cyan-500/20 
            flex items-center justify-center text-cyan-400 text-2xl">
              <i className="fa-brands fa-linkedin-in"></i>
            </div>
            <h3 className="text-lg font-semibold text-white">LinkedIn</h3>
            <p className="text-gray-400 mt-1">
              linkedin.com/in/sarbajit-jana
            </p>
          </a>

          {/* GITHUB */}
          <a
            href="https://github.com/janasarbajit29-dev"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 
            p-8 text-center shadow-xl hover:border-cyan-400 transition"
          >
            <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-cyan-500/20 
            flex items-center justify-center text-cyan-400 text-2xl">
              <i className="fa-brands fa-github"></i>
            </div>
            <h3 className="text-lg font-semibold text-white">GitHub</h3>
            <p className="text-gray-400 mt-1">
              github.com/janasarbajit29-dev
            </p>
          </a>

        </div>

        {/* ===== READY TO WORK TOGETHER ===== */}
        <div
          className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 
          p-12 text-center shadow-xl"
        >
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-cyan-500/20 
          flex items-center justify-center text-cyan-400 text-2xl">
            <i className="fa-regular fa-paper-plane"></i>
          </div>

          <h3 className="text-2xl md:text-3xl font-bold text-white">
            Ready to work together?
          </h3>

          <p className="text-gray-400 max-w-2xl mx-auto mt-4">
            Whether you have a project in mind, need a team member, or just want to connect,
            I'd love to hear from you. Let's create something amazing together!
          </p>

          <a
            href="mailto:sarbajit.jana@email.com"
            className="inline-flex items-center gap-2 mt-8 px-8 py-4 rounded-xl 
            bg-cyan-500 hover:bg-cyan-600 text-white shadow-lg"
          >
            <i className="fa-regular fa-envelope"></i>
            Get In Touch
          </a>
        </div>

        {/* ===== FOOTER ===== */}
        <p className="text-center text-gray-500 text-sm mt-10">
          © 2025 Sarbajit Jana. Built with React & Tailwind CSS.
        </p>

      </div>
    </section>
  );
};

export default ContactSection;
