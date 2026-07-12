import React from 'react';
import { skillsData } from '../data';

export default function Skills() {
  return (
    <section id="skills" className="py-16 border-t border-white/5">
      <div className="text-left mb-12">
        <h2 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight text-gradient uppercase">
          Skills & Technologies
        </h2>
        <div className="h-[2px] bg-primary-container w-[100px] mt-3"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillsData.map((category) => (
          <div
            key={category.title}
            className="glass-panel rounded-2xl p-6 flex flex-col gap-4 text-left hover:border-white/10 transition-colors"
          >
            <h3 className="font-display text-lg font-bold text-white tracking-wide border-b border-white/5 pb-2">
              {category.title}
            </h3>
            
            <div className="flex flex-wrap gap-2 pt-1">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 bg-[#1e1f23]/60 rounded-full text-xs font-semibold text-text-secondary border border-white/5 hover:border-primary/30 hover:text-primary transition-all cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
