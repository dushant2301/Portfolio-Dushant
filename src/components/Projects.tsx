import React from 'react';
import { Github, ExternalLink } from 'lucide-react';
import { projectsData } from '../data';

export default function Projects() {
  return (
    <section id="projects" className="py-16 md:py-20 border-t border-white/5">
      {/* Section Header */}
      <div className="text-left mb-12">
        <h2 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight text-gradient uppercase">
          Featured Projects
        </h2>
        <div className="h-[2px] bg-primary-container w-[100px] mt-3"></div>
      </div>

      {/* Grid of Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projectsData.map((project) => (
          <div
            key={project.id}
            className="glass-panel rounded-[24px] p-6 sm:p-8 flex flex-col justify-between group hover:border-white/15 transition-all duration-300 hover-glow text-left"
          >
            <div className="flex flex-col gap-4">
              <h3 className="font-display text-2xl font-bold text-white tracking-tight group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              
              <p className="font-sans text-sm md:text-base text-text-secondary leading-relaxed min-h-[72px]">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 bg-primary/10 text-primary border border-primary/20 rounded text-xs font-semibold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col mt-6">
              <div className="h-[1px] bg-white/10 w-full mb-4"></div>
              
              <div className={`grid ${project.liveUrl ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'} gap-3`}>
                <a
                  href={project.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/25 py-3 rounded-xl text-sm font-semibold transition-all duration-300 group/btn"
                >
                  <Github className="w-4 h-4 transition-transform group-hover/btn:scale-110" />
                  <span>GitHub Repository</span>
                </a>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 hover:border-primary/30 py-3 rounded-xl text-sm font-semibold transition-all duration-300 group/demoBtn"
                  >
                    <ExternalLink className="w-4 h-4 transition-transform group-hover/demoBtn:scale-110" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
