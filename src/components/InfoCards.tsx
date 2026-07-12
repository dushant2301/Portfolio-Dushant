import React from 'react';
import { Target, Brain, Cpu } from 'lucide-react';

export default function InfoCards() {
  const cards = [
    {
      icon: Target,
      title: 'Mission',
      desc: 'I enjoy building modern applications that combine clean architecture, performance, and exceptional user experience. Every project is an opportunity to solve meaningful problems through technology.',
      colorClass: 'text-primary bg-primary/10 border-primary/25',
    },
    {
      icon: Brain,
      title: 'Philosophy',
      desc: 'I believe great software is simple, scalable, and user-focused. I strive to write clean code, continuously learn new technologies, and create digital products that people genuinely enjoy using.',
      colorClass: 'text-tertiary bg-tertiary/10 border-tertiary/25',
    },
    {
      icon: Cpu,
      title: 'Focus Array',
      desc: 'Currently exploring modern frontend development, backend integration, Firebase services, responsive design, and creating polished user interfaces with attention to detail.',
      colorClass: 'text-secondary bg-secondary/10 border-secondary/25',
    },
  ];

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6 py-12 md:py-16">
      {cards.map((card, i) => {
        const IconComponent = card.icon;
        return (
          <div
            key={card.title}
            className="glass-panel rounded-[24px] p-6 md:p-8 hover-glow flex flex-col items-start gap-4 text-left group"
          >
            {/* Animated Icon Circle */}
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center border transition-all duration-300 group-hover:scale-110 ${card.colorClass}`}
            >
              <IconComponent className="w-5 h-5 transition-transform group-hover:rotate-12" />
            </div>
            
            <h3 className="font-display text-2xl font-bold text-white tracking-tight mt-1">
              {card.title}
            </h3>
            
            <p className="font-sans text-sm md:text-base text-text-secondary leading-relaxed">
              {card.desc}
            </p>
          </div>
        );
      })}
    </section>
  );
}
