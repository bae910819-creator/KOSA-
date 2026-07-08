/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Users, TrendingUp, Rocket, Megaphone, Search, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { BenefitItem } from '../types';

const BENEFITS_DATA: BenefitItem[] = [
  {
    id: 'networking',
    title: '강력한 네트워크 형성',
    description: 'AI 분야 최고경영자(CEO), 임원, 국내외 석학 및 학계 최고의 전문가들이 한자리에 모여 새로운 지식과 가치를 창출하는 고품격 비즈니스 네트워킹 라운지 및 월례 정기 포럼을 정기적으로 개최합니다.',
    highlightText: '인적 자산 강화',
    iconName: 'users',
  },
  {
    id: 'trends',
    title: '트렌드 및 정보 공유',
    description: '급변하는 생성형 AI, Agentic AI, 산업용 AI 등 최신 하이테크 트렌드를 분석하는 전문 인사이트 리포트 및 정기 세미나, 컨퍼런스에 회원사들을 가장 우선적으로 무료 초청하여 시장 주도권을 확보하도록 돕습니다.',
    highlightText: '인사이트 독점권',
    iconName: 'trends',
  },
  {
    id: 'scaleup',
    title: '비즈니스 스케일업 지원',
    description: '정부 과제 연계 컨설팅, 투자 유치를 위한 IR 피칭 기회, 대기업·중견기업과의 오픈 이노베이션 매칭 및 기술 검증(PoC) 실증 환경을 강력히 구축하여 스타트업의 고속 성장 엔진을 달아드립니다.',
    highlightText: '성장 인프라 제공',
    iconName: 'scaleup',
  },
  {
    id: 'branding',
    title: '브랜드 홍보 극대화',
    description: '공식 웹 디렉토리에 회원사의 주요 기술력과 포트폴리오를 등재하여 기업 브랜딩을 강화하고, 온·오프라인 주요 테크 전문 미디어 채널을 통해 공동 보도자료 배포 등 다양한 미디어 노출을 밀착 지원합니다.',
    highlightText: '신뢰 및 인지도 상승',
    iconName: 'branding',
  },
];

// Helper to render lucide icon dynamically
const getIcon = (name: string, className: string) => {
  switch (name) {
    case 'users':
      return <Users className={className} id="icon-users" />;
    case 'trends':
      return <TrendingUp className={className} id="icon-trends" />;
    case 'scaleup':
      return <Rocket className={className} id="icon-scaleup" />;
    case 'branding':
      return <Megaphone className={className} id="icon-branding" />;
    default:
      return <Users className={className} id="icon-default" />;
  }
};

interface BenefitsProps {
  onOpenEvents?: () => void;
}

export default function Benefits({ onOpenEvents }: BenefitsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'startup' | 'enterprise' | 'expert'>('all');

  const filteredBenefits = BENEFITS_DATA.filter((benefit) => {
    const matchesSearch = benefit.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          benefit.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          benefit.highlightText.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Custom filter category matches to make it feel extremely interactive
    if (!matchesSearch) return false;
    if (activeCategory === 'startup') {
      return benefit.id === 'scaleup' || benefit.id === 'trends';
    }
    if (activeCategory === 'enterprise') {
      return benefit.id === 'networking' || benefit.id === 'branding' || benefit.id === 'scaleup';
    }
    if (activeCategory === 'expert') {
      return benefit.id === 'networking' || benefit.id === 'trends';
    }
    return true;
  });

  return (
    <section id="benefits-section" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Background radial soft light for section glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-neon-blue/10 text-neon-blue border border-neon-blue/20 uppercase tracking-widest mb-4">
            <Zap className="w-3.5 h-3.5" /> Key Advantages
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tight leading-tight">
            지능형 혁신을 위한 <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-cyan">네 가지 핵심 혜택</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto">
            [조직명/협회명] 회원사만을 위해 제공되는 전용 인프라와 성장 기회를 통해 
            비즈니스의 가치를 높이고 혁신을 확장하세요.
          </p>
        </motion.div>
      </div>

      {/* Interactive Filter Control Panel */}
      <div className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4 glass-panel border-white/10 rounded-2xl p-4 backdrop-blur-md">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2" id="benefit-tabs">
          {[
            { id: 'all', label: '전체 혜택' },
            { id: 'startup', label: '스타트업 최적화' },
            { id: 'enterprise', label: '대기업/중견 파트너' },
            { id: 'expert', label: '전문가 네트워크' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-neon-blue to-cyan-500 text-slate-950 font-semibold shadow-lg shadow-neon-blue/25 scale-[1.03]'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
              id={`tab-${cat.id}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:max-w-xs">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
          <input
            type="text"
            placeholder="혜택 검색..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-neon-blue focus:border-neon-blue/60 transition-all"
            id="benefit-search-input"
          />
        </div>
      </div>

      {/* Benefits Card Grid */}
      {filteredBenefits.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8" id="benefits-grid">
          {filteredBenefits.map((benefit, index) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                y: -6, 
                scale: 1.015,
                transition: { duration: 0.2, ease: 'easeOut' }
              }}
              className={`group relative flex flex-col justify-between p-6 sm:p-8 rounded-3xl glass-card glass-card-hover ${
                benefit.id === 'networking' ? 'cursor-pointer border-neon-cyan/20 hover:border-neon-cyan/60' : ''
              }`}
              onClick={() => {
                if (benefit.id === 'networking' && onOpenEvents) {
                  onOpenEvents();
                }
              }}
              id={`benefit-card-${benefit.id}`}
            >
              {/* Card Hover Glow Backlight */}
              <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" />

              <div>
                {/* Header Row */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 group-hover:border-neon-blue/30 group-hover:bg-gradient-to-br group-hover:from-white/10 group-hover:to-neon-blue/10 transition-colors duration-300">
                    {getIcon(benefit.iconName, "w-6 h-6 text-neon-blue group-hover:text-neon-cyan transition-colors duration-300")}
                  </div>
                  <span className="text-xs font-mono font-medium tracking-wider px-2.5 py-1 rounded-md bg-white/5 text-neon-cyan border border-white/10">
                    {benefit.highlightText}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-xl sm:text-2xl font-display font-semibold text-white group-hover:text-neon-cyan transition-colors duration-300">
                  {benefit.title}
                </h3>
                <p className="mt-3.5 text-slate-400 text-sm sm:text-base leading-relaxed">
                  {benefit.description}
                </p>
              </div>

              {/* Decorative bottom line */}
              <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-slate-500 group-hover:text-slate-300 transition-colors">
                  {benefit.id === 'networking' ? '클릭하여 행사 정보 확인' : '지능형 AI 생태계 동참 혜택'}
                </span>
                <span className={`inline-flex items-center gap-1 text-xs font-semibold cursor-pointer transition-all duration-300 ${
                  benefit.id === 'networking' 
                    ? 'opacity-100 text-neon-cyan group-hover:translate-x-1.5' 
                    : 'opacity-0 group-hover:opacity-100 group-hover:translate-x-1.5 text-neon-cyan'
                }`}>
                  {benefit.id === 'networking' ? '협회 행사 라운지 이동' : '상세 보기'} <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-slate-900/20 border border-slate-800/50 rounded-2xl backdrop-blur-md">
          <ShieldCheck className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400 font-medium">검색 조건에 부합하는 핵심 혜택을 찾지 못했습니다.</p>
          <button 
            onClick={() => { setSearchTerm(''); setActiveCategory('all'); }}
            className="mt-4 text-xs text-neon-blue hover:underline"
          >
            필터 및 검색 초기화
          </button>
        </div>
      )}
    </section>
  );
}
