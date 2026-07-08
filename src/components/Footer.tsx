/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShieldCheck, Mail, Phone, MapPin, ArrowUp, Github, Linkedin, Twitter, Sparkles, Building } from 'lucide-react';

interface FooterProps {
  onOpenApply: (membershipType: 'general' | 'startup' | 'regular' | 'brochure') => void;
}

export default function Footer({ onOpenApply }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer-section" className="relative bg-slate-950 border-t border-slate-900 pt-16 pb-12 z-10 overflow-hidden">
      {/* Footer background soft radial gradient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-t from-neon-blue/5 to-transparent rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Footer Top Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-900">
          {/* Logo & Vision Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-white px-2.5 py-1.5 rounded-xl flex items-center justify-center shadow-md border border-white/20">
                <img 
                  src="https://www.sw.or.kr/upload/common/3adecdb6-d5a2-4ba6-bb04-7f1142440a08.png" 
                  alt="KOSA Logo" 
                  className="h-6 object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-lg sm:text-xl font-display font-bold tracking-tight text-white flex items-center gap-1.5">
                KOSA <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-cyan font-mono text-xs px-1.5 py-0.5 rounded bg-white/5 border border-white/10 uppercase">AX Hub</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              미래 AI 산업을 강력하게 연결하고, 지속가능한 지능형 기술(Agentic AI) 중심의 
              디지털 전환(AI Transformation) 혁신 생태계를 이끄는 선두주자들의 플랫폼입니다.
            </p>
            {/* Social Links */}
            <div className="flex gap-3 pt-2">
              {[
                { icon: <Linkedin className="w-4.5 h-4.5" />, href: '#', id: 'footer-sn-li' },
                { icon: <Twitter className="w-4.5 h-4.5" />, href: '#', id: 'footer-sn-tw' },
                { icon: <Github className="w-4.5 h-4.5" />, href: '#', id: 'footer-sn-gh' },
              ].map((sn, idx) => (
                <a
                  key={idx}
                  href={sn.href}
                  id={sn.id}
                  className="w-8.5 h-8.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-neon-cyan hover:border-neon-cyan/40 transition-colors"
                >
                  {sn.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Nav & Apply Actions Column */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400">Platform Services</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="#benefits-section" className="hover:text-white transition-colors">주요 핵심 혜택</a>
              </li>
              <li>
                <a href="#membership-section" className="hover:text-white transition-colors">멤버십 프로그램 안내</a>
              </li>
              <li>
                <button 
                  onClick={() => onOpenApply('brochure')} 
                  className="hover:text-white transition-colors text-left"
                >
                  공식 소개서 다운로드 (.txt)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onOpenApply('startup')} 
                  className="text-neon-cyan hover:underline text-left font-medium"
                >
                  스타트업 60% 우대 신청
                </button>
              </li>
            </ul>
          </div>

          {/* Core Hub Address Info */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400">Contact Information</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4.5 h-4.5 text-neon-blue shrink-0 mt-0.5" />
                <span className="leading-relaxed">서울특별시 강남구 테헤란로 AI 밸리 타워 18층 글로벌 비즈니스 라운지</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4.5 h-4.5 text-neon-cyan shrink-0" />
                <span>master@ax-core-hub.org</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4.5 h-4.5 text-indigo-400 shrink-0" />
                <span>02-555-2026 (월~금 09:00 - 18:00)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Metadata Info Row */}
        <div className="mt-12 flex flex-col md:flex-row items-center md:justify-between gap-6 text-xs text-slate-500">
          <div className="space-y-1.5 text-center md:text-left leading-relaxed">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-1">
              <span className="font-semibold text-slate-400">조직명: 한국인공지능·소프트웨어산업협회 (KOSA)</span>
              <span>|</span>
              <span>대표자: 홍길동</span>
              <span>|</span>
              <span>사업자등록번호: 120-82-01926</span>
            </div>
            <div>
              &copy; 2026 한국인공지능·소프트웨어산업협회 (KOSA). All rights reserved.
            </div>
          </div>

          {/* Privacy Policy & Scroll to Top button */}
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-white transition-colors flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> 개인정보처리방침
            </a>
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-neon-blue text-slate-400 hover:text-white transition-all shadow-lg hover:shadow-neon-blue/10 shrink-0 cursor-pointer"
              title="맨 위로 가기"
              id="btn-scroll-top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
