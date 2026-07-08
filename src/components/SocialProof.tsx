/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Building2, Calendar, Handshake, ShieldCheck, Cpu, Database, Network, BrainCircuit } from 'lucide-react';
import { PartnerLogo } from '../types';

// Fast Counter Component that counts from 0 to target
function Counter({ target, duration = 2000, suffix = "" }: { target: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref as any, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = target;
    if (start === end) return;

    const totalMiliseconds = duration;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 15);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / (totalMiliseconds / incrementTime));
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return (
    <span ref={ref} className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

const PARTNER_LOGOS: PartnerLogo[] = [
  { name: 'K-AI Global', logoText: 'K-AI GLOBAL' },
  { name: 'AX Systems', logoText: 'AX SYSTEMS' },
  { name: 'NeoMind Group', logoText: 'NEOMIND' },
  { name: 'CyberGrid Corp', logoText: 'CYBER GRID' },
  { name: 'Quantum Flow', logoText: 'QUANTUM.F' },
  { name: 'DeepAgent Labs', logoText: 'DEEP AGENT' },
  { name: 'Aegis Intelligent', logoText: 'AEGIS INT' },
  { name: 'GenAI Frontier', logoText: 'GEN AI' },
];

export default function SocialProof() {
  return (
    <section id="metrics-section" className="relative py-24 bg-slate-950/40 border-y border-slate-900 overflow-hidden z-10">
      {/* Visual background lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-[0.03] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Counter Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 text-center" id="metrics-counter-grid">
          {/* Metric 1 */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative p-6 sm:p-8 rounded-2xl glass-card glass-card-hover"
          >
            <div className="mx-auto w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-neon-blue mb-4">
              <Building2 className="w-6 h-6" />
            </div>
            <div className="block min-h-[4rem]">
              <Counter target={185} suffix="+" />
            </div>
            <p className="mt-2 text-sm sm:text-base text-slate-300 font-medium font-sans">함께하는 혁신 AI 기업 회원사</p>
            <p className="mt-1 text-xs text-slate-500 font-sans">대기업, 중견기업, 유망 AI 스타트업 연합</p>
          </motion.div>

          {/* Metric 2 */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="relative p-6 sm:p-8 rounded-2xl glass-card glass-card-hover"
          >
            <div className="mx-auto w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-neon-cyan mb-4">
              <Calendar className="w-6 h-6" />
            </div>
            <div className="block min-h-[4rem]">
              <Counter target={56} suffix="회" />
            </div>
            <p className="mt-2 text-sm sm:text-base text-slate-300 font-medium font-sans">개최된 비즈니스 포럼 & 세미나</p>
            <p className="mt-1 text-xs text-slate-500 font-sans">지능형 AX 트렌드 분석 및 정책 세미나 누적</p>
          </motion.div>

          {/* Metric 3 */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="relative p-6 sm:p-8 rounded-2xl glass-card glass-card-hover"
          >
            <div className="mx-auto w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-indigo-400 mb-4">
              <Handshake className="w-6 h-6" />
            </div>
            <div className="block min-h-[4rem]">
              <Counter target={94} suffix="%" />
            </div>
            <p className="mt-2 text-sm sm:text-base text-slate-300 font-medium font-sans">회원사 매칭 & PoC 실증 만족도</p>
            <p className="mt-1 text-xs text-slate-500 font-sans">스타트업-대기업 연계 시너지 창출 비율</p>
          </motion.div>
        </div>

        {/* Rolling Partners Title */}
        <div className="mt-20 mb-8 text-center">
          <span className="text-xs font-mono tracking-widest text-slate-500 uppercase">
            TRUSTED BY LEADERS IN AI TRANSFORMATION
          </span>
        </div>
      </div>

      {/* Infinite Horizontal Logo Slider */}
      <div className="relative w-full overflow-hidden py-4 border-y border-white/5 bg-white/2" id="infinite-scroll-container">
        {/* Soft edge blur overlays to block sliding cuts */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-dark-bg to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-dark-bg to-transparent z-10 pointer-events-none" />

        {/* Double row marquee to create beautiful seamless infinite effect */}
        <div className="flex w-[200%] gap-8 items-center animate-infinite-scroll">
          {/* First loop group */}
          <div className="flex justify-around items-center min-w-full shrink-0 gap-8">
            {PARTNER_LOGOS.map((logo, i) => (
              <div 
                key={`logo-1-${i}`}
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-white/5 border border-white/10 hover:border-neon-cyan/40 hover:bg-white/10 transition-all duration-300 group"
              >
                {/* Dynamically assigned small visual micro-logos */}
                {i % 4 === 0 && <Cpu className="w-4 h-4 text-neon-blue group-hover:rotate-12 transition-transform" />}
                {i % 4 === 1 && <Database className="w-4 h-4 text-neon-cyan group-hover:scale-110 transition-transform" />}
                {i % 4 === 2 && <Network className="w-4 h-4 text-indigo-400 group-hover:rotate-45 transition-transform" />}
                {i % 4 === 3 && <BrainCircuit className="w-4 h-4 text-cyan-400 group-hover:translate-y-[-1px] transition-transform" />}
                
                <span className="text-xs sm:text-sm font-display font-semibold tracking-wider text-slate-400 group-hover:text-white transition-colors">
                  {logo.logoText}
                </span>
              </div>
            ))}
          </div>

          {/* Second identical loop group to buffer infinite transition */}
          <div className="flex justify-around items-center min-w-full shrink-0 gap-8">
            {PARTNER_LOGOS.map((logo, i) => (
              <div 
                key={`logo-2-${i}`}
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-white/5 border border-white/10 hover:border-neon-cyan/40 hover:bg-white/10 transition-all duration-300 group"
              >
                {i % 4 === 0 && <Cpu className="w-4 h-4 text-neon-blue group-hover:rotate-12 transition-transform" />}
                {i % 4 === 1 && <Database className="w-4 h-4 text-neon-cyan group-hover:scale-110 transition-transform" />}
                {i % 4 === 2 && <Network className="w-4 h-4 text-indigo-400 group-hover:rotate-45 transition-transform" />}
                {i % 4 === 3 && <BrainCircuit className="w-4 h-4 text-cyan-400 group-hover:translate-y-[-1px] transition-transform" />}
                
                <span className="text-xs sm:text-sm font-display font-semibold tracking-wider text-slate-400 group-hover:text-white transition-colors">
                  {logo.logoText}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
