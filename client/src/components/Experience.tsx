"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { experiences } from '@/data/experiences';
import { motion } from 'framer-motion';

interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  location: string;
  logo?: string;
  mockup?: string;
  liveUrl?: string;
  badge: string;
  badgeColor: string;
  achievements: string[];
  techs: string[];
}

const ExperienceCard = ({ exp, index }: { exp: ExperienceItem; index: number }) => {
  const isLeft = index % 2 === 0;
  const [hovered, setHovered] = useState(false);
  const [mouseY, setMouseY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMouseY(e.clientY - rect.top);
  };

  return (
    <div
      className="relative h-full"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
    >
      {/* Floating Side Time-Period Tooltip (desktop hover) */}
      <div
        className={`hidden xl:block absolute z-50 pointer-events-none transition-opacity duration-200 ${
          isLeft ? 'right-full mr-4' : 'left-full ml-4'
        }`}
        style={{
          top: `${mouseY}px`,
          transform: `translateY(-50%) scale(${hovered ? 1 : 0.9})`,
          opacity: hovered ? 1 : 0,
        }}
      >
        <div className="relative bg-[#1a1f2e]/95 backdrop-blur-md border border-cyan-500/30 px-4 py-2.5 rounded-xl shadow-2xl whitespace-nowrap">
          <span className="text-cyan-400 font-bold text-[10px] block uppercase tracking-wider">
            {exp.duration}
          </span>
          <span className="text-white text-xs font-semibold">{exp.location}</span>
          {/* Arrow pointing toward the card */}
          <div
            className={`absolute top-1/2 -translate-y-1/2 w-0 h-0 border-y-[6px] border-y-transparent ${
              isLeft
                ? 'right-[-6px] border-l-[6px] border-l-cyan-500/30'
                : 'left-[-6px] border-r-[6px] border-r-cyan-500/30'
            }`}
          />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{
          y: -6,
          borderColor: 'rgba(232, 121, 249, 0.35)',
          backgroundColor: 'rgba(255, 255, 255, 0.07)',
          boxShadow: '0 10px 40px rgba(217, 70, 239, 0.1)',
        }}
        className="h-full flex flex-col justify-between bg-white/5 border border-white/10 rounded-3xl p-8 transition-all duration-500 relative group/card overflow-hidden text-left"
      >
      {/* Subtle Watermark Logo */}
      {exp.logo && (
        <div className="absolute -top-10 -right-10 opacity-5 transform rotate-12 group-hover/card:scale-110 transition-transform duration-700 pointer-events-none">
          <Image src={exp.logo} alt="" width={180} height={180} />
        </div>
      )}

      <div>
        {/* Header Row */}
        <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
          <div className="flex items-center gap-4">
            {exp.logo && (
              <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/10 bg-white/5 shrink-0 shadow-lg">
                <Image src={exp.logo} alt={exp.company} width={48} height={48} className="w-full h-full object-cover" />
              </div>
            )}
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-white leading-tight">{exp.role}</h3>
              <p className="text-cyan-400 font-bold text-sm mt-1">{exp.company}</p>
            </div>
          </div>

          <span className={`px-3.5 py-1 text-[10px] font-black uppercase tracking-widest rounded-full border shrink-0 ${exp.badgeColor}`}>
            {exp.badge}
          </span>
        </div>

        {/* Duration & Location (visible on smaller screens without side hover space) */}
        <p className="xl:hidden text-xs font-semibold uppercase tracking-wider text-gray-400 mb-6">
          {exp.duration} &bull; {exp.location}
        </p>

        {/* Achievements */}
        <ul className="space-y-3 mb-8">
          {exp.achievements.map((achievement: string, i: number) => (
            <li key={i} className="flex items-start gap-3 text-gray-300 text-sm leading-relaxed">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-500 shrink-0 shadow-[0_0_8px_rgba(217,70,239,0.9)]" />
              <span>{achievement}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tech Stack Pills */}
      <div className="flex flex-wrap gap-2 justify-start pt-2 border-t border-white/5">
        {exp.techs.map((tech: string) => (
          <motion.span
            key={tech}
            whileHover={{ scale: 1.08, color: '#e879f9', borderColor: 'rgba(232, 121, 249, 0.4)' }}
            className="px-3 py-1 text-[10px] font-bold rounded-lg border border-white/5 bg-white/5 text-gray-400 transition-colors duration-300 uppercase tracking-tighter cursor-default"
          >
            {tech}
          </motion.span>
        ))}
      </div>
      </motion.div>
    </div>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="w-full py-24 px-6 md:px-12 bg-transparent text-white font-sans overflow-visible">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-bold tracking-[0.3em] text-cyan-500 uppercase mb-3">Career Path</p>
          <h2 className="text-4xl md:text-6xl font-extrabold">
            Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Experience</span>
          </h2>
        </div>

        {/* 2x2 Box Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {experiences.map((exp, index) => (
            <ExperienceCard key={index} exp={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
