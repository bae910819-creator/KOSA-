/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Download, FileText, CheckCircle2, ListFilter, Trash2, ShieldAlert } from 'lucide-react';
import { RegistrationSubmission } from '../types';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialType?: 'general' | 'startup' | 'regular' | 'brochure';
}

export default function RegistrationModal({ isOpen, onClose, initialType = 'general' }: RegistrationModalProps) {
  const [activeTab, setActiveTab] = useState<'form' | 'submissions'>('form');
  const [membershipType, setMembershipType] = useState<'general' | 'startup' | 'regular'>(
    initialType === 'brochure' ? 'general' : initialType
  );

  // Form states
  const [companyName, setCompanyName] = useState('');
  const [representative, setRepresentative] = useState('');
  const [position, setPosition] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [startupYears, setStartupYears] = useState<number>(1);
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionId, setSubmissionId] = useState('');

  // Local Storage state
  const [submissions, setSubmissions] = useState<RegistrationSubmission[]>([]);

  useEffect(() => {
    if (initialType && initialType !== 'brochure') {
      setMembershipType(initialType);
    }
  }, [initialType, isOpen]);

  // Load submissions on mount
  useEffect(() => {
    const saved = localStorage.getItem('ax_membership_submissions');
    if (saved) {
      try {
        setSubmissions(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved submissions', e);
      }
    }
  }, []);

  // Form Submit handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newId = `AX-${2026}-${Math.floor(1000 + Math.random() * 9000)}`;
    const newSubmission: RegistrationSubmission = {
      id: newId,
      companyName,
      representative,
      position,
      email,
      phone,
      membershipType,
      startupYears: membershipType === 'startup' ? startupYears : undefined,
      message,
      status: 'pending',
      submittedAt: new Date().toLocaleString('ko-KR'),
    };

    const updated = [newSubmission, ...submissions];
    setSubmissions(updated);
    localStorage.setItem('ax_membership_submissions', JSON.stringify(updated));

    setSubmissionId(newId);
    setIsSubmitted(true);

    // Reset Form fields (except critical ones if they want to review)
    setCompanyName('');
    setRepresentative('');
    setPosition('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  // Delete submission
  const handleDeleteSubmission = (id: string) => {
    const updated = submissions.filter(sub => sub.id !== id);
    setSubmissions(updated);
    localStorage.setItem('ax_membership_submissions', JSON.stringify(updated));
  };

  // Simulate Approve/Reject for interactive fun
  const handleSimulateStatus = (id: string, status: 'approved' | 'rejected' | 'pending') => {
    const updated = submissions.map(sub => {
      if (sub.id === id) {
        return { ...sub, status };
      }
      return sub;
    });
    setSubmissions(updated);
    localStorage.setItem('ax_membership_submissions', JSON.stringify(updated));
  };

  // Handle Introduction Brochure Download (simulated with a beautiful client-side generated Text file)
  const handleDownloadBrochure = () => {
    const content = `========================================================================
             KOSA (한국인공지능·소프트웨어산업협회) AX PLATFORM BROCHURE
========================================================================

지능형 혁신을 이끌고 대한민국 AI 및 소프트웨어 산업을 연결하는 한국인공지능·소프트웨어산업협회 (KOSA) AX 허브 플랫폼에 오신 것을 환영합니다.

[ 목차 ]
1. 플랫폼 비전 & 핵심 인프라
2. 등급별 회원 혜택 안내
3. 스타트업 특별 우대 프로그램 (60% 감면 가이드라인)
4. 정기 포럼 및 오프라인 네트워킹 스케줄
5. 가입 신청 및 연장 심사 가이드

------------------------------------------------------------------------
1. 플랫폼 비전: KOSA (한국인공지능·소프트웨어산업협회)
------------------------------------------------------------------------
본 플랫폼은 한국인공지능·소프트웨어산업협회 (KOSA)가 주관하여 생성형 AI, Agentic AI 기술의 산업 전환을 주도하며 최고의 최고경영자,
선구적인 학계 석학, 그리고 파괴적 혁신을 이끄는 테크 스타트업 리더들을 강력하게
연결합니다. 고유한 휴먼 네트워크와 사업적 PoC 환경을 구축하여 AX 비즈니스의 성공적인
성장 엔진을 지원합니다.

------------------------------------------------------------------------
2. 회원 등급 및 연간 회비 요약
------------------------------------------------------------------------
■ 준회원 / 일반 멤버십 (연 ₩1,200,000)
   - 트렌드 및 지식 분석 리포트 매월 무료 배포
   - 공식 웹 디렉토리 회원사 등재
   - 월례 테크 세미나 우선 참여권 (1인)

■ 스타트업 특별 우대 (연 ₩480,000) [60% 세제 혜택 즉시 감면]
   - 대상: 창업 3년 이내의 유망 AI/소프트웨어 혁신 스타트업
   - 투자사(VC/AC) 상생 매칭 정기 데모데이 참관 및 피칭 기회 제공
   - 대기업, 중견기업 매칭 원천 기술 검증(PoC) 실증 환경 구축 지원

■ 정회원 / 프리미엄 멤버십 (연 ₩3,000,000)
   - 분기별 프라이빗 비즈니스 최고 포럼 초청 참여권 (최대 3인 무료)
   - 전용 하이테크 오프라인 테크 라운지 무제한 대여 및 예약 이용권
   - 협회 공식 총회 참석 및 투표 의결권 행사

------------------------------------------------------------------------
3. 스타트업 특별 우대 감면 자격 요건
------------------------------------------------------------------------
- 기술 요건: 자체 LLM 튜닝, 지능형 에이전트, 컴퓨터 비전, AI 반도체 설계, 
            MaaS, 혹은 혁신적 데이터 처리 솔루션을 비즈니스 코어로 하는 기업.
- 기간 요건: 개인 및 법인 사업자등록 기준 창업 3년 이내 (신규 기업 우선 배정)`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'AX_Platform_Brochure.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-lg"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 180 }}
            className="relative w-full max-w-2xl glass-panel border border-white/10 rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col"
            id="registration-modal"
          >
            {/* Header Glowing Accent */}
            <div className="h-1.5 w-full bg-gradient-to-r from-neon-blue via-indigo-500 to-neon-cyan" />

            {/* Modal Header */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/5">
              <div>
                <h3 className="text-xl sm:text-2xl font-display font-bold text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-neon-blue" />
                  {initialType === 'brochure' ? 'AX 플랫폼 소개서 다운로드' : '온라인 가입 상담 센터'}
                </h3>
                <p className="text-xs text-slate-400 mt-1">AX(AI Transformation) 허브 일원이 되기 위한 첫 단추, 가입 상담을 받아보세요.</p>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
                id="btn-close-modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Nav Tabs (Show only if not strictly requesting brochure only) */}
            {initialType !== 'brochure' && (
              <div className="flex bg-white/2 border-b border-white/5 px-6 py-2.5 gap-2" id="modal-tabs">
                <button
                  onClick={() => setActiveTab('form')}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    activeTab === 'form'
                      ? 'bg-white/10 text-neon-cyan border border-white/10'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                  }`}
                  id="modal-tab-form"
                >
                  온라인 가입 상담 신청서 작성
                </button>
                <button
                  onClick={() => setActiveTab('submissions')}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeTab === 'submissions'
                      ? 'bg-white/10 text-neon-cyan border border-white/10'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                  }`}
                  id="modal-tab-submissions"
                >
                  나의 신청 기록 확인
                  {submissions.length > 0 && (
                    <span className="bg-neon-cyan/20 text-neon-cyan text-[10px] px-1.5 py-0.2 rounded-full font-bold">
                      {submissions.length}
                    </span>
                  )}
                </button>
              </div>
            )}

            {/* Scrollable Modal Content */}
            <div className="p-6 overflow-y-auto flex-1 space-y-6" id="modal-scroll-content">
              {initialType === 'brochure' ? (
                /* Brochure Only Download Layout */
                <div className="space-y-6 text-center py-8">
                  <div className="w-16 h-16 bg-white/5 border border-white/10 text-neon-blue rounded-full flex items-center justify-center mx-auto mb-4">
                    <FileText className="w-8 h-8" />
                  </div>
                  <h4 className="text-lg font-bold text-white font-display">THE CORE OF AX 소개서 다운로드</h4>
                  <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                    본 소개서 파일은 협회 고유의 가치, 연간 포럼 및 세미나 정기 어젠다, 등급별 혜택과 
                    가입 구비 서류 가이드를 매우 세부적으로 담고 있습니다. (.TXT 형식)
                  </p>
                  <div className="pt-4 flex justify-center gap-4">
                    <button
                      onClick={handleDownloadBrochure}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-neon-blue to-cyan-500 text-slate-950 font-bold text-sm hover:opacity-90 shadow-lg shadow-neon-blue/20 cursor-pointer"
                      id="btn-download-brochure-direct"
                    >
                      <Download className="w-4 h-4" /> 브로셔 즉시 다운로드 (.txt)
                    </button>
                    <button
                      onClick={onClose}
                      className="px-6 py-3 rounded-2xl border border-white/10 text-slate-300 hover:text-white hover:bg-white/5 text-sm font-medium transition-colors cursor-pointer"
                    >
                      창 닫기
                    </button>
                  </div>
                </div>
              ) : activeTab === 'form' ? (
                /* Application Form Tab */
                isSubmitted ? (
                  /* Success Feedback Panel */
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8 space-y-4"
                  >
                    <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h4 className="text-xl font-bold text-white font-display">가입 상담 신청 접수 완료!</h4>
                    <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                      귀사의 가입 상담 신청서가 안전하게 접수되었습니다.<br />
                      검토 후 담당자가 영업일 기준 3일 이내에 개별 안내해 드립니다.
                    </p>
                    <div className="bg-slate-950/40 border border-white/10 rounded-2xl p-4 max-w-sm mx-auto space-y-1.5">
                      <div className="flex justify-between text-xs text-slate-400">
                        <span>접수 관리번호:</span>
                        <span className="font-mono text-neon-blue font-bold">{submissionId}</span>
                      </div>
                      <div className="flex justify-between text-xs text-slate-400">
                        <span>신청 구분:</span>
                        <span className="font-bold text-white">
                          KOSA 가입 상담 신청
                        </span>
                      </div>
                    </div>
                    <div className="pt-6 flex justify-center gap-3">
                      <button
                        onClick={() => { setIsSubmitted(false); setActiveTab('submissions'); }}
                        className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/10 text-xs font-semibold transition-all cursor-pointer"
                        id="btn-view-my-submissions"
                      >
                        신청 이력 및 심사조회 이동
                      </button>
                      <button
                        onClick={() => setIsSubmitted(false)}
                        className="px-5 py-2.5 rounded-xl border border-white/10 text-slate-300 text-xs font-semibold hover:bg-white/5 cursor-pointer"
                      >
                        추가 상담 신청
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  /* Real Dynamic HTML Form */
                  <form onSubmit={handleSubmit} className="space-y-4" id="modal-apply-form">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono text-slate-400 uppercase mb-1.5">기업명 / 소속 기관명 *</label>
                        <input
                          type="text"
                          required
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="예: 에이아이 솔루션즈"
                          className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-neon-blue focus:border-neon-blue/60"
                          id="form-input-company"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono text-slate-400 uppercase mb-1.5">성명 *</label>
                        <input
                          type="text"
                          required
                          value={representative}
                          onChange={(e) => setRepresentative(e.target.value)}
                          placeholder="예: 김혁신"
                          className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-neon-blue focus:border-neon-blue/60"
                          id="form-input-rep"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono text-slate-400 uppercase mb-1.5">직함 *</label>
                        <input
                          type="text"
                          required
                          value={position}
                          onChange={(e) => setPosition(e.target.value)}
                          placeholder="예: 대표이사, 팀장"
                          className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-neon-blue focus:border-neon-blue/60"
                          id="form-input-position"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono text-slate-400 uppercase mb-1.5">연락처 *</label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="010-1234-5678"
                          className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-neon-blue focus:border-neon-blue/60"
                          id="form-input-phone"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-400 uppercase mb-1.5">이메일 주소 *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ceo@aisolutions.co.kr"
                        className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-neon-blue focus:border-neon-blue/60"
                        id="form-input-email"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-400 uppercase mb-1.5">상담 희망 내용 및 추가 메세지 (선택)</label>
                      <textarea
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="가입 절차 문의, 혜택 상세 안내 희망, 공동 사업 연계 제안 등 상세 내용을 입력해 주세요."
                        className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-neon-blue focus:border-neon-blue/60"
                        id="form-textarea-msg"
                      />
                    </div>

                    <div className="pt-4 border-t border-white/5 flex items-center justify-end">
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-neon-blue to-cyan-500 text-slate-950 font-bold text-xs hover:opacity-95 flex items-center gap-1.5 cursor-pointer shadow-lg shadow-neon-blue/15"
                        id="btn-submit-apply-form"
                      >
                        신청서 접수하기 <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </form>
                )
              ) : (
                /* Submissions List Tab */
                <div className="space-y-4">
                  {submissions.length > 0 ? (
                    <div className="space-y-4" id="submissions-list-container">
                      <p className="text-xs text-slate-400">
                        기기에 안전하게 보존된 가입 지원서 목록입니다. 승인 여부를 가상 모의 테스트해볼 수 있습니다.
                      </p>
                      {submissions.map((sub) => (
                        <div
                          key={sub.id}
                          className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3 relative overflow-hidden group"
                        >
                          {/* Top row */}
                          <div className="flex justify-between items-start gap-4">
                            <div>
                              <h5 className="font-bold text-white text-sm sm:text-base">{sub.companyName}</h5>
                              <span className="text-[10px] font-mono text-slate-500 block mt-0.5">
                                접수 일자: {sub.submittedAt} | 번호: {sub.id}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                sub.status === 'approved'
                                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                  : sub.status === 'rejected'
                                  ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                                  : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                              }`}>
                                {sub.status === 'approved' ? '최종 승인 완료' : sub.status === 'rejected' ? '반려됨' : '심사 대기중'}
                              </span>
                              <button
                                onClick={() => handleDeleteSubmission(sub.id)}
                                className="text-slate-500 hover:text-rose-400 p-1 rounded hover:bg-white/10 transition-colors cursor-pointer"
                                title="신청서 취소/삭제"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          {/* Detail summary */}
                          <div className="grid grid-cols-2 gap-2 text-xs py-2 px-3 rounded-lg bg-slate-950/40 border border-white/5">
                            <div>
                              <span className="text-slate-500">신청 등급: </span>
                              <span className="font-semibold text-slate-300">
                                {sub.membershipType === 'startup' ? '스타트업 특별 우대' : sub.membershipType === 'regular' ? '정회원' : '일반'}
                              </span>
                            </div>
                            <div>
                              <span className="text-slate-500">신청인: </span>
                              <span className="font-semibold text-slate-300">{sub.representative}{sub.position ? ` (${sub.position})` : ''}</span>
                            </div>
                            <div>
                              <span className="text-slate-500">대표 이메일: </span>
                              <span className="font-semibold text-slate-300">{sub.email}</span>
                            </div>
                            <div>
                              <span className="text-slate-500">연락처: </span>
                              <span className="font-semibold text-slate-300">{sub.phone}</span>
                            </div>
                          </div>

                          {sub.message && (
                            <p className="text-xs text-slate-400 bg-slate-900/30 p-2 rounded-lg italic">
                              &ldquo;{sub.message}&rdquo;
                            </p>
                          )}

                          {/* Simulation Control Row */}
                          <div className="pt-2 border-t border-white/10 flex justify-between items-center">
                            <span className="text-[10px] text-slate-500 flex items-center gap-1">
                              <ShieldAlert className="w-3 h-3 text-neon-cyan" /> 샌드박스 테스트 제어:
                            </span>
                            <div className="flex gap-1.5">
                              <button
                                onClick={() => handleSimulateStatus(sub.id, 'approved')}
                                className="px-2 py-1 rounded bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-[10px] font-bold transition-all cursor-pointer"
                              >
                                강제 가입 승인
                              </button>
                              <button
                                onClick={() => handleSimulateStatus(sub.id, 'rejected')}
                                className="px-2 py-1 rounded bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-[10px] font-bold transition-all cursor-pointer"
                              >
                                반려 처리
                              </button>
                              <button
                                onClick={() => handleSimulateStatus(sub.id, 'pending')}
                                className="px-2 py-1 rounded bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 text-[10px] font-bold transition-all cursor-pointer"
                              >
                                대기 전환
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 bg-white/2 border border-white/10 rounded-2xl">
                      <FileText className="w-10 h-10 text-slate-700 mx-auto mb-2" />
                      <p className="text-slate-400 text-sm">등록된 가입 신청서가 없습니다.</p>
                      <button
                        onClick={() => setActiveTab('form')}
                        className="mt-3 text-xs text-neon-blue hover:underline cursor-pointer"
                      >
                        지금 가입 신청서 작성하기
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
