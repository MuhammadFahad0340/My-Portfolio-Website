"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const stats = [
  { value: '6+', label: 'Production iOS Apps Shipped' },
  { value: '10–15', label: 'Languages Localized (incl. RTL)' },
  { value: 'NUST', label: 'BS Computer Science (2022–2026)' },
];

const certifications = [
  {
    title: 'Internship Certificate — Dzine Media',
    year: '2026',
    detail: 'Completed 4-month iOS Development internship shipping 6 production SwiftUI apps; promoted to Full-Time iOS Developer.',
  },
  {
    title: 'Internship Certificate — Al Raheem Technologies',
    year: '2025',
    detail: 'Rated "Brilliant and Exceptional" for building the M&H Advocates full-stack web platform from scratch.',
  },
  {
    title: 'Networking Basics — Cisco Networking Academy',
    year: '2024',
    detail: 'Foundational computer networking, protocols, and network security.',
  },
];

const coreSkills = [
  'Swift',
  'SwiftUI',
  'UIKit',
  'Core Data',
  'StoreKit 2',
  'Apple Vision OCR',
  'Next.js',
  'React.js',
  'TypeScript',
  'Node.js',
  'PostgreSQL',
  'Supabase',
  'Firebase',
  'Tailwind CSS',
  'Flutter',
];

const About = () => {
  return (
    <section id="about" className="w-full flex flex-col items-center justify-start bg-transparent text-white py-20 px-6 md:px-12 font-sans relative">
      <div className="max-w-6xl w-full flex flex-col gap-16">
        
        {/* Top Row: Bio + Portrait */}
        <div className="flex flex-col md:flex-row gap-12 items-start justify-between">
          
          {/* Left Side: Detailed Bio */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1"
          >
            <p className="text-xs font-bold tracking-[0.3em] text-cyan-400 uppercase mb-3">Who I Am</p>
            <h2 className="text-4xl md:text-5xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 tracking-tight">
              About Me
            </h2>

            <h3 className="text-lg md:text-xl text-gray-200 font-semibold mb-6">
              iOS Developer &amp; Full-Stack Web Developer &bull; CS Graduate — NUST
            </h3>

            <div className="space-y-5 text-gray-400 leading-relaxed font-medium text-sm md:text-base">
              <p>
                I am a Computer Science graduate from the <span className="text-white font-semibold">National University of Sciences and Technology (NUST), Islamabad</span>, currently working full-time as an <span className="text-white font-semibold">iOS Developer at Dzine Media</span>. Following a high-impact internship where I built and shipped <span className="text-white font-semibold">6 production iOS apps</span>, I now own end-to-end feature development, performance optimization, and App Store releases.
              </p>
              <p>
                On the mobile side, I specialize in <span className="text-white font-semibold">Swift, SwiftUI, UIKit, Core Data, and StoreKit 2</span>—building 60fps interfaces with <code className="text-cyan-400">async/await</code> &amp; <code className="text-cyan-400">@MainActor</code> concurrency, native Apple Vision OCR, AVFoundation, MapKit, and deep 10–15 language localization including full RTL Arabic support.
              </p>
              <p>
                On the web side, I architect full-stack applications with <span className="text-white font-semibold">Next.js, React, TypeScript, Node.js, PostgreSQL, and Supabase</span>. Previously, I built a complete production law firm web platform at <span className="text-white font-semibold">Al Raheem Technologies</span>—rated <span className="text-cyan-400 font-semibold">&ldquo;Brilliant and Exceptional&rdquo;</span>—complete with Firebase Auth, Row Level Security, and GitHub Actions CI/CD.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/5 border border-white/10 rounded-2xl p-4 text-left hover:border-cyan-500/30 transition-colors"
                >
                  <p className="text-2xl font-black text-cyan-400">{stat.value}</p>
                  <p className="text-xs text-gray-400 font-medium mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Core Competencies */}
            <div className="mt-10">
              <h4 className="text-sm text-white font-bold mb-4 uppercase tracking-[0.2em]">Core Competencies</h4>
              <div className="flex flex-wrap gap-2.5">
                {coreSkills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.06, borderColor: 'rgba(232, 121, 249, 0.6)', backgroundColor: 'rgba(217, 70, 239, 0.15)' }}
                    transition={{ type: 'spring', stiffness: 350, damping: 14 }}
                    className="px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-semibold cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Side: Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="w-full md:w-80 flex justify-center lg:sticky lg:top-32 shrink-0"
          >
            <div className="relative w-72 h-96 rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_40px_rgba(217,70,239,0.15)] group">
              <Image
                src="/hero-photos/fahad.jpeg"
                alt="Muhammad Fahad"
                fill
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b031b] via-transparent to-transparent pointer-events-none opacity-80" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-[10px] font-black uppercase tracking-widest text-cyan-400">Islamabad, Pakistan</p>
                <p className="text-lg font-bold text-white">Muhammad Fahad</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Row: Education & Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-white/10"
        >
          {/* Education Card */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <p className="text-xs font-bold tracking-[0.25em] text-cyan-400 uppercase mb-3">Education</p>
            <h3 className="text-2xl font-bold text-white mb-2">BS Computer Science</h3>
            <p className="text-sm font-semibold text-gray-300">
              National University of Sciences and Technology (NUST), Islamabad
            </p>
            <p className="text-xs uppercase tracking-wider text-gray-400 mt-2 mb-6">
              September 2022 – 2026
            </p>
            <div className="pt-4 border-t border-white/10">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Languages</p>
              <div className="flex gap-3">
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300 font-semibold">
                  Urdu — Native
                </span>
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300 font-semibold">
                  English — Fluent
                </span>
              </div>
            </div>
          </div>

          {/* Certifications Card */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <p className="text-xs font-bold tracking-[0.25em] text-cyan-400 uppercase mb-4">Certifications</p>
            <div className="space-y-5">
              {certifications.map((cert) => (
                <div key={cert.title} className="border-l-2 border-cyan-500/40 pl-4">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-white">{cert.title}</h4>
                    <span className="text-[10px] font-black text-cyan-400 uppercase tracking-widest shrink-0">
                      {cert.year}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed">{cert.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
