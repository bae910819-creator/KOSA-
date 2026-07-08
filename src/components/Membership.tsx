/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Star, RefreshCw, Sparkles, Building, ChevronRight, Calculator, AlertTriangle, ShieldAlert } from 'lucide-react';
import { MembershipPlan } from '../types';

const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'general',
    name: '일반/준회원 멤버십',
    price: '₩1,200,000',
    period: '년',
    description: 'AI 생태계 편입을 지향하고 트렌드 분석 리포트를 우선 수령하고자 하는 스타트업 및 중견기업 대표',
    features: [
      '월례 세미나 & 초청 강연 우선 참여권 (1인)',
      'AX 산업 트렌드 분석 리포트 매월 무료 배포',
      '회원사 공식 웹 디렉토리 상단 등록 및 노출',
      '협회 공동 제휴사 복지 서비스 혜택 적용',
    ],
    isPopular: false,
    tag: 'Associate',
  },
  {
    id: 'startup',
    name: '스타트업 특별 우대',
    price: '₩480,000',
    period: '년',
    description: '창업 3년 이내의 AI 및 소프트웨어 기술 기반 스타트업의 초고속 성장 지원을 위한 특별 수혜 자격',
    features: [
      '★ 일반 정회원 대비 연회비 60% 즉시 감면',
      '스타트업 특별 전용 네트워킹 & 투자사 IR 참여권',
      '정부 지원 사업 공동 연계 컨설팅 연 2회',
      '대기업/중견기업 공동 기술 PoC 매칭 지원',
    ],
    isPopular: true,
    tag: 'Startup Special',
    discountBadge: '60% Special Discount',
  },
  {
    id: 'regular',
    name: '정회원 멤버십',
    price: '₩3,000,000',
    period: '년',
    description: '최고의 리더들과 강력한 네트워크를 형성하고 총회 의결권을 보유하고자 하는 최고경영자 및 핵심 전문가',
    features: [
      '분기별 고품격 비즈니스 포럼 참여권 (최대 3인)',
      '협회 정기 총회 정회원 투표 및 의결권 위임',
      '협회 전용 오프라인 테크 라운지 무제한 이용',
      '언론 홍보 기사 송출 및 전담 브랜딩 컨설팅',
    ],
    isPopular: false,
    tag: 'Regular Full',
  },
];

interface MembershipProps {
  onOpenApply: (membershipType: 'general' | 'startup' | 'regular') => void;
}

export default function Membership({ onOpenApply }: MembershipProps) {
  // Diagnostic Calculator state
  const [showDiagnostic, setShowDiagnostic] = useState(false);
  const [companyAge, setCompanyAge] = useState<number>(1);
  const [isAiBased, setIsAiBased] = useState<boolean>(true);
  const [teamSize, setTeamSize] = useState<number>(5);

  // Extension Check State
  const [showExtensionCheck, setShowExtensionCheck] = useState(false);
  const [searchCompany, setSearchCompany] = useState('');
  const [searchResult, setSearchResult] = useState<any>(null);

  // Simple extension mock database lookup for real-time validation
  const handleExtensionCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchCompany.trim()) return;

    // Simulate looking up database
    const companies: Record<string, { status: string; dues: string; nextPayment: string; incentive: string }> = {
      '에이아이': { status: '정상 회원', dues: '정납 완료', nextPayment: '2027-04-12', incentive: '연장 시 조기 연장 10% 추가 감면 혜택 대상' },
      '네오텍': { status: '미납 상태', dues: '연회비 ₩1,200,000 미납 (기한 만료)', nextPayment: '즉시 연장 필요', incentive: '7월 내 납부 시 연체금 전액 면제 및 20% 보석금 특별 공제 지원' },
      '사이언스': { status: '정상 회원', dues: '정납 완료', nextPayment: '2026-11-20', incentive: '우수 파트너 회원사 등재 예정' },
    };

    const foundKey = Object.keys(companies).find(k => searchCompany.toLowerCase().includes(k) || k.includes(searchCompany.toLowerCase()));
    if (foundKey) {
      setSearchResult({
        name: foundKey,
        ...companies[foundKey]
      });
    } else {
      setSearchResult({
        name: searchCompany,
        status: '신규 기업',
        dues: '미가입',
        nextPayment: 'N/A',
        incentive: '스타트업 우대 감면 제도 또는 상생 파트너 가입 즉시 가능'
      });
    }
  };

  // Calculate recommendation
  const getRecommendation = () => {
    if (companyAge <= 3 && isAiBased) {
      return {
        plan: MEMBERSHIP_PLANS.find(p => p.id === 'startup')!,
        reason: '창업 3년 이내의 AI 혁신 스타트업 조건을 완벽히 충족하여 60% 특별 세제 혜택이 추천됩니다.'
      };
    }
    if (teamSize >= 30) {
      return {
        plan: MEMBERSHIP_PLANS.find(p => p.id === 'regular')!,
        reason: '중견 및 대형 조직에 해당하며 오프라인 라운지 이용권과 분기별 포럼 최대 3인 참가가 가능한 정회원 자격이 권장됩니다.'
      };
    }
    return {
      plan: MEMBERSHIP_PLANS.find(p => p.id === 'general')!,
      reason: '합리적인 비용으로 AI 최신 트렌드를 독점 수령하고 웹 디렉토리에 우선 등록할 수 있는 일반 준회원이 권장됩니다.'
    };
  };

  const recommendation = getRecommendation();

  return (
    <section id="membership-section" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      <div className="absolute bottom-1/4 right-0 w-[450px] h-[450px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Section Header */}
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/20 uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Premium Memberships
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tight leading-tight">
            혁신 가치 동참을 위한 <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-cyan-400">맞춤 멤버십 플랜</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto">
            귀사의 사업 역량과 비즈니스 규모에 알맞은 멤버십 플랜을 선택하여 
            미래 AX 지향적 리더십을 확보하세요.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => { setShowDiagnostic(!showDiagnostic); setShowExtensionCheck(false); }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neon-blue/30 text-neon-blue text-xs sm:text-sm font-medium hover:bg-neon-blue/10 transition-colors"
              id="btn-toggle-diagnostic"
            >
              <Calculator className="w-4 h-4" /> 나의 최적 멤버십 진단하기
            </button>
            <button
              onClick={() => { setShowExtensionCheck(!showExtensionCheck); setShowDiagnostic(false); }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-700 hover:border-slate-500 text-slate-300 text-xs sm:text-sm font-medium hover:bg-slate-800/40 transition-colors"
              id="btn-toggle-extension"
            >
              <RefreshCw className="w-3.5 h-3.5" /> 기존 회원 미납/연장 조회
            </button>
          </div>
        </motion.div>
      </div>

      {/* Interactive Tool - Diagnostic Calculator */}
      {showDiagnostic && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mb-14 overflow-hidden glass-premium-card rounded-3xl p-6 sm:p-8 backdrop-blur-md max-w-3xl mx-auto"
          id="diagnostic-panel"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-neon-blue/10 text-neon-blue">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-semibold text-white">최적의 멤버십 솔루션 진단기</h3>
              <p className="text-xs text-slate-400">간단한 조건 선택으로 기업에 맞는 플랜과 감면율을 확인해 보세요.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            {/* Input Form */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-slate-400 uppercase mb-1.5">1. 설립 년수</label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={companyAge}
                    onChange={(e) => setCompanyAge(Number(e.target.value))}
                    className="w-full accent-neon-blue bg-white/5 h-1.5 rounded-lg appearance-none cursor-pointer"
                    id="range-company-age"
                  />
                  <span className="text-sm font-mono text-white min-w-[3rem] text-right font-bold">{companyAge}년차</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 uppercase mb-1.5">2. 인공지능(AI) 및 소프트웨어 기술 기반 여부</label>
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setIsAiBased(true)}
                    className={`flex-1 py-2 rounded-xl text-xs font-medium border transition-colors ${
                      isAiBased 
                        ? 'bg-neon-blue/15 border-neon-blue text-neon-blue'
                        : 'border-white/10 text-slate-400 bg-white/5 hover:bg-white/10'
                    }`}
                    id="btn-ai-true"
                  >
                    네, 그렇습니다
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAiBased(false)}
                    className={`flex-1 py-2 rounded-xl text-xs font-medium border transition-colors ${
                      !isAiBased 
                        ? 'bg-white/15 border-white/20 text-slate-200'
                        : 'border-white/10 text-slate-400 bg-white/5 hover:bg-white/10'
                    }`}
                    id="btn-ai-false"
                  >
                    아니요, 일반 테크/기타
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 uppercase mb-1.5">3. 예상 총임직원 수</label>
                <div className="flex gap-2">
                  {[5, 15, 30, 50].map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setTeamSize(size)}
                      className={`flex-1 py-2 rounded-lg text-xs font-mono transition-colors ${
                        teamSize === size 
                          ? 'bg-neon-cyan/15 border border-neon-cyan text-neon-cyan font-bold'
                          : 'bg-white/5 border border-white/10 text-slate-500 hover:text-slate-300'
                      }`}
                      id={`btn-team-${size}`}
                    >
                      {size === 5 ? '5명 미만' : size === 50 ? '50명 이상' : `${size}명형`}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Diagnostic Result */}
            <div className="bg-slate-950/40 border border-white/10 rounded-2xl p-5 relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-neon-cyan/10 rounded-full blur-xl pointer-events-none" />
              <div className="text-xs text-neon-cyan font-mono tracking-widest uppercase mb-1">RECOMMENDED SOLUTION</div>
              <h4 className="text-lg font-bold text-white flex items-center gap-1.5">
                {recommendation.plan.name}
                <span className="text-xs px-2 py-0.5 rounded bg-white/5 text-slate-300 border border-white/10">
                  {recommendation.plan.tag}
                </span>
              </h4>
              <p className="mt-2 text-xs text-slate-400 leading-relaxed font-sans">
                {recommendation.reason}
              </p>

              <div className="mt-4 pt-4 border-t border-white/10 flex items-baseline justify-between">
                <span className="text-xs text-slate-400">연회비 적용가:</span>
                <span className="text-xl font-bold text-neon-cyan font-display">
                  {recommendation.plan.price}
                  <span className="text-xs text-slate-500 font-normal"> / {recommendation.plan.period}</span>
                </span>
              </div>

              <button
                onClick={() => {
                  onOpenApply(recommendation.plan.id as any);
                  setShowDiagnostic(false);
                }}
                className="mt-4 w-full py-2.5 rounded-xl bg-gradient-to-r from-neon-blue to-cyan-500 text-slate-950 font-bold text-xs hover:opacity-90 transition-opacity flex items-center justify-center gap-1"
                id="btn-diagnostic-apply"
              >
                진단 결과로 즉시 지원하기 <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Interactive Tool - Extension Lookup */}
      {showExtensionCheck && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mb-14 overflow-hidden glass-card rounded-3xl p-6 sm:p-8 backdrop-blur-md max-w-md mx-auto"
          id="extension-panel"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-white/5 text-neon-cyan border border-white/10">
              <RefreshCw className="w-4 h-4 animate-spin-slow" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-semibold text-white">회원 연장 및 미납 상생 조회</h3>
              <p className="text-xs text-slate-400">회원사의 가입 갱신일 및 납부 세부 사항을 확인하세요.</p>
            </div>
          </div>

          <form onSubmit={handleExtensionCheck} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase mb-1.5">회원사명 입력 (예: 에이아이, 네오텍)</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  placeholder="기업명을 입력하세요..."
                  value={searchCompany}
                  onChange={(e) => setSearchCompany(e.target.value)}
                  className="flex-1 px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-neon-cyan focus:border-neon-cyan/50"
                  id="input-extension-company"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-white/10 hover:bg-white/15 text-white border border-white/10 rounded-xl text-xs font-medium transition-all cursor-pointer"
                  id="btn-submit-extension"
                >
                  조회하기
                </button>
              </div>
            </div>
          </form>

          {searchResult && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-4 rounded-xl bg-slate-950/40 border border-white/10 space-y-3"
            >
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500">조회 대상:</span>
                <span className="text-sm font-bold text-white">{(searchResult.name)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500">회원 지위:</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  searchResult.status.includes('정상') 
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                    : searchResult.status.includes('미납')
                    ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                    : 'bg-white/5 text-slate-400 border border-white/10'
                }`}>
                  {searchResult.status}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500">회비 현황:</span>
                <span className="text-xs text-slate-300 font-mono">{searchResult.dues}</span>
              </div>
              {searchResult.nextPayment !== 'N/A' && (
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-500">갱신 예정일:</span>
                  <span className="text-xs text-slate-300 font-mono">{searchResult.nextPayment}</span>
                </div>
              )}
              <div className="pt-2 border-t border-white/10">
                <span className="text-[11px] font-mono text-neon-cyan flex items-start gap-1">
                  <Building className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>{searchResult.incentive}</span>
                </span>
              </div>

              {searchResult.status.includes('미납') && (
                <button
                  onClick={() => onOpenApply('general')}
                  className="mt-2 w-full py-2 bg-gradient-to-r from-rose-500 to-amber-500 text-slate-950 font-bold text-xs rounded-lg hover:opacity-90 transition-opacity"
                  id="btn-unpaid-extension-pay"
                >
                  미납 회비 연장 및 자격 보전 즉시 처리하기
                </button>
              )}
            </motion.div>
          )}
        </motion.div>
      )}

      {/* Membership Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch" id="membership-grid">
        {MEMBERSHIP_PLANS.map((plan, index) => {
          // Special border styling for Startup Plan
          const isStartup = plan.id === 'startup';

          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`flex flex-col justify-between p-6 sm:p-8 rounded-3xl backdrop-blur-xl transition-all duration-300 relative ${
                isStartup
                  ? 'glass-premium-card glow-border-animate scale-[1.03] z-20'
                  : 'glass-card glass-card-hover'
              }`}
              id={`membership-card-${plan.id}`}
            >
              {/* Special startup badge glow effects */}
              {isStartup && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-neon-blue to-neon-cyan text-slate-950 text-[10px] font-mono font-bold uppercase tracking-widest flex items-center gap-1 shadow-lg shadow-neon-blue/30">
                  <Star className="w-3 h-3 fill-slate-950 text-slate-950 animate-pulse" /> {plan.discountBadge} <Star className="w-3 h-3 fill-slate-950 text-slate-950 animate-pulse" />
                </div>
              )}

              <div>
                {/* Header info */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
                      {plan.tag}
                    </span>
                    {isStartup && (
                      <span className="text-xs px-2 py-0.5 rounded bg-neon-cyan/20 text-neon-cyan font-bold font-mono border border-neon-cyan/30">
                        인기 추천
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                    {plan.name}
                  </h3>
                  <p className="mt-2.5 text-xs text-slate-400 leading-relaxed min-h-[3rem] font-sans">
                    {plan.description}
                  </p>
                </div>

                {/* Price Display */}
                <div className="my-6 py-4 border-y border-white/10 flex items-baseline gap-1.5">
                  {isStartup ? (
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-500 line-through">₩1,200,000</span>
                        <span className="text-[10px] bg-rose-500/15 text-rose-400 border border-rose-500/20 px-1.5 py-0.5 rounded font-mono font-bold">
                          -60% 감면
                        </span>
                      </div>
                      <span className="text-3xl sm:text-4xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-cyan">
                        {plan.price}
                      </span>
                      <span className="text-xs text-slate-400 font-mono"> / {plan.period}</span>
                    </div>
                  ) : (
                    <div>
                      <span className="text-3xl sm:text-4xl font-display font-bold text-white">
                        {plan.price}
                      </span>
                      <span className="text-xs text-slate-500 font-mono"> / {plan.period}</span>
                    </div>
                  )}
                </div>

                {/* Features List */}
                <ul className="space-y-3.5 mb-8">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <div className={`mt-1 shrink-0 p-0.5 rounded-full ${
                        isStartup ? 'bg-neon-cyan/20 text-neon-cyan' : 'bg-white/5 text-slate-400 border border-white/10'
                      }`}>
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className={feat.startsWith('★') ? 'text-neon-cyan font-semibold' : 'font-sans'}>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onOpenApply(plan.id as any)}
                className={`w-full py-3.5 rounded-2xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                  isStartup
                    ? 'bg-gradient-to-r from-neon-blue to-cyan-500 hover:opacity-90 text-slate-950 shadow-lg shadow-neon-blue/20 scale-[1.01] hover:scale-[1.03]'
                    : 'bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 hover:border-neon-cyan/30'
                }`}
                id={`btn-apply-plan-${plan.id}`}
              >
                {isStartup ? '스타트업 감면 우대 신청하기' : '멤버십 가입 지원하기'}
                <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
