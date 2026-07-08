/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Sparkles, ArrowRight, Download, Users, BrainCircuit, ShieldAlert, Cpu, Check } from 'lucide-react';
import InteractiveNetworkBg from './components/InteractiveNetworkBg';
import Benefits from './components/Benefits';
import Membership from './components/Membership';
import SocialProof from './components/SocialProof';
import RegistrationModal from './components/RegistrationModal';
import Footer from './components/Footer';
import NetworkEvents from './components/NetworkEvents';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalPreset, setModalPreset] = useState<'general' | 'startup' | 'regular' | 'brochure'>('general');
  const [scrolled, setScrolled] = useState(false);
  const [view, setView] = useState<'main' | 'network'>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('view') === 'network') {
        return 'network';
      }
    }
    return 'main';
  });

  // Handle popstate for back/forward navigation support
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      if (params.get('view') === 'network') {
        setView('network');
      } else {
        setView('main');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleOpenNetworkEvents = () => {
    setView('network');
    window.history.pushState({ view: 'network' }, '', '?view=network');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleBackToMain = () => {
    setView('main');
    window.history.pushState({ view: 'main' }, '', window.location.pathname);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Monitor scroll for sticky navbar styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Top Progress Bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const handleOpenModalWithPreset = (preset: 'general' | 'startup' | 'regular' | 'brochure') => {
    setModalPreset(preset);
    setModalOpen(true);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (view === 'network') {
    return (
      <div className="min-h-screen bg-[#070b19] selection:bg-neon-blue/30 selection:text-white relative font-sans overflow-x-hidden">
        {/* Interactive Global Network Background */}
        <div className="fixed inset-0 w-full h-full z-0 pointer-events-none">
          <InteractiveNetworkBg />
        </div>

        <NetworkEvents 
          onBack={handleBackToMain} 
          onOpenApply={handleOpenModalWithPreset} 
        />

        {/* Interactive Registration & Document Downloader Modal */}
        <RegistrationModal 
          isOpen={modalOpen} 
          onClose={() => setModalOpen(false)} 
          initialType={modalPreset} 
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg selection:bg-neon-blue/30 selection:text-white relative font-sans overflow-x-hidden">
      {/* Interactive Global Network Background */}
      <div className="fixed inset-0 w-full h-full z-0 pointer-events-none">
        <InteractiveNetworkBg />
      </div>

      {/* Top Page Scroll Progress Indicator */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-neon-blue via-indigo-500 to-neon-cyan z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Sticky Navigation Bar */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled 
            ? 'glass-panel border-x-0 border-t-0 border-b border-white/5 py-4' 
            : 'bg-transparent py-6'
        }`}
        id="navbar-hub"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="bg-white px-2.5 py-1.5 rounded-xl flex items-center justify-center shadow-lg shadow-white/5 border border-white/20">
              <img 
                src="https://www.sw.or.kr/upload/common/3adecdb6-d5a2-4ba6-bb04-7f1142440a08.png" 
                alt="KOSA Logo" 
                className="h-6 sm:h-7 object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-base sm:text-lg font-display font-bold tracking-tight text-white flex items-center gap-1.5">
              KOSA <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-cyan font-mono text-xs px-1.5 py-0.5 rounded bg-white/5 border border-white/10 uppercase">AX Hub</span>
            </span>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <button onClick={() => scrollToSection('benefits-section')} className="hover:text-neon-cyan transition-colors">핵심 혜택</button>
            <button onClick={() => scrollToSection('membership-section')} className="hover:text-neon-cyan transition-colors">멤버십 프로그램</button>
            <button onClick={() => scrollToSection('metrics-section')} className="hover:text-neon-cyan transition-colors">상생 실적</button>
            <button onClick={() => handleOpenModalWithPreset('brochure')} className="hover:text-neon-cyan transition-colors flex items-center gap-1 font-mono text-xs">
              <Download className="w-3.5 h-3.5 text-neon-blue" /> 소개서 다운로드
            </button>
          </div>

          {/* Nav CTA Button */}
          <div>
            <button
              onClick={() => handleOpenModalWithPreset('general')}
              className="px-4.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-neon-cyan/40 text-slate-200 hover:text-white font-semibold text-xs sm:text-sm transition-all shadow-lg hover:shadow-neon-blue/10 cursor-pointer"
              id="btn-nav-join"
            >
              가입상담신청
            </button>
          </div>
        </div>
      </nav>

      {/* Section 1: Main Hero (Interactive AI neural network display) */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 z-10 overflow-hidden">
        {/* Soft atmospheric gradient maps */}
        <div className="absolute top-1/3 left-1/4 w-[350px] h-[350px] bg-neon-blue/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/3 right-1/4 w-[350px] h-[350px] bg-neon-cyan/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center space-y-8 relative py-12">
          {/* Badge micro-interaction */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm shadow-xl"
          >
            <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
            <span className="text-[11px] font-mono font-semibold tracking-wider text-slate-300 uppercase">
              The Next Stage of AI Transformation Hub
            </span>
          </motion.div>

          {/* Main Display Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold text-white tracking-tight leading-[1.12]"
          >
            AI로 연결되는 혁신,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-indigo-400 to-neon-cyan">
              비즈니스의 미래를 바꾸다
            </span>
          </motion.h1>

          {/* Sub Copy */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed"
          >
            AI 산업의 중심에서 지능형 기술(Agentic AI)과 디지털 전환을 주도하는 리더들의 네트워크,{' '}
            <span className="text-neon-cyan font-semibold">한국인공지능·소프트웨어산업협회 (KOSA)</span>가 함께합니다. 
            상생의 시너지와 비즈니스 스케일업의 모든 가치를 독점적으로 경험하세요.
          </motion.p>

          {/* Glowing CTA Buttons Row */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4"
            id="hero-cta-buttons"
          >
            {/* Primary Membership Link with spread neon glow */}
            <button
              onClick={() => scrollToSection('benefits-section')}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-neon-blue to-cyan-500 text-slate-950 font-bold text-sm sm:text-base transition-all duration-300 hover:scale-[1.03] active:scale-95 shadow-lg shadow-neon-blue/30 hover:shadow-neon-cyan/40 hover:shadow-xl cursor-pointer flex items-center justify-center gap-2 group"
            >
              정회원 혜택 바로가기
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </button>

            {/* Secondary Brochure Downloader with hover border neon flare */}
            <button
              onClick={() => handleOpenModalWithPreset('brochure')}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-neon-cyan/50 text-slate-200 hover:text-white font-semibold text-sm sm:text-base transition-all duration-300 hover:shadow-lg hover:shadow-neon-cyan/5 cursor-pointer flex items-center justify-center gap-2"
            >
              <Download className="w-4.5 h-4.5 text-neon-cyan" />
              소개서 다운로드
            </button>
          </motion.div>

          {/* Trust Footprint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ duration: 1.0, delay: 0.8 }}
            className="pt-10 flex flex-wrap justify-center items-center gap-y-3 gap-x-8 text-xs text-slate-400 font-mono"
          >
            <div className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-neon-blue" />
              <span>180+ Active Tech Members</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-neon-cyan" />
              <span>Full-Stack AX Ecosystem</span>
            </div>
          </motion.div>
        </div>

        {/* Bottom subtle scroll-down micro-indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer" onClick={() => scrollToSection('benefits-section')}>
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">SCROLL DOWN</span>
          <div className="w-5 h-8.5 rounded-full border-2 border-slate-800 flex justify-center p-1">
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
              className="w-1 h-1.5 bg-neon-cyan rounded-full"
            />
          </div>
        </div>
      </section>

      {/* Section 2: Key Benefits */}
      <Benefits onOpenEvents={handleOpenNetworkEvents} />

      {/* Section 3: Membership Program & Special Startup promotion */}
      <Membership onOpenApply={handleOpenModalWithPreset} />

      {/* Section 4: Social Proof / Metric Counters & Partner Sliding Marquee */}
      <SocialProof />

      {/* Section 5: Footer */}
      <Footer onOpenApply={handleOpenModalWithPreset} />

      {/* Interactive Registration & Document Downloader Modal */}
      <RegistrationModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        initialType={modalPreset} 
      />
    </div>
  );
}
