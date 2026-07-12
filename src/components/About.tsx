import React from 'react';

export default function About() {
  return (
    <section id="about" className="py-16 md:py-20 border-t border-white/5">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
        {/* About Photo Container */}
        <div className="lg:w-1/2 w-full flex justify-center">
          <div className="relative w-full max-w-md aspect-square rounded-[32px] overflow-hidden bg-surface-container border border-white/10 p-2 shadow-2xl group">
            <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-300 z-10 rounded-[24px]"></div>
            <img
              className="w-full h-full object-cover rounded-[24px] shadow-inner hover:scale-[1.03] transition-transform duration-500"
              src="/hero-photo.jpg"
              alt="Dushant Developer Portrait"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Narrative Bio */}
        <div className="lg:w-1/2 w-full flex flex-col gap-6 text-left">
          <div className="flex items-center gap-4">
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight text-gradient uppercase">
              About Me
            </h2>
            <div className="h-[2px] bg-primary-container flex-grow max-w-[80px]"></div>
          </div>
          
          <p className="font-sans text-base md:text-lg text-text-secondary leading-relaxed">
            Hi, I'm Dushant Sewatkar, a B.Tech Computer Science Engineering student from Nagpur, Maharashtra with a passion for building software that solves real-world problems. I enjoy creating clean, responsive, and user-friendly web applications while writing code that is simple, scalable, and maintainable.
          </p>


          <p className="font-sans text-base md:text-lg text-text-secondary leading-relaxed">
            Beyond coding, I'm always looking for opportunities to grow through internships, hackathons, and open-source contributions. I enjoy taking on new challenges, working with teams, and continuously improving as a developer while building projects that create real impact.
          </p>
        </div>
      </div>
    </section>
  );
}
