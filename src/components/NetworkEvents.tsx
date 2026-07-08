/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  MapPin, 
  Users, 
  Award, 
  BookOpen, 
  Heart, 
  Sparkles, 
  ArrowLeft, 
  Search, 
  Clock, 
  ExternalLink, 
  CheckCircle2, 
  X, 
  CalendarDays,
  Target
} from 'lucide-react';

// Import generated images
import leadersForumImg from '../assets/images/leaders_forum_1783520169722.jpg';
import walkingChallengeImg from '../assets/images/walking_challenge_1783520184656.jpg';
import runGrowForumImg from '../assets/images/run_grow_forum_1783520200324.jpg';
import galaNightImg from '../assets/images/gala_night_1783520214640.jpg';

interface EventDetail {
  id: string;
  title: string;
  subtitle: string;
  category: 'forum' | 'activity' | 'education' | 'gala';
  categoryLabel: string;
  description: string;
  fullDescription: string;
  date: string;
  time: string;
  venue: string;
  target: string;
  image: string;
  status: 'upcoming' | 'completed' | 'ongoing';
  statusLabel: string;
  agenda: { time: string; activity: string }[];
  highlights: string[];
}

const EVENTS_DATA: EventDetail[] = [
  {
    id: 'leaders-forum',
    title: '리더스 포럼',
    subtitle: 'KOSA CEO 및 최고 혁신가들을 위한 하이엔드 오찬/만찬 지식교류회',
    category: 'forum',
    categoryLabel: '비즈니스 포럼',
    description: '국내 최고 권위의 AI 및 SW 산업 CEO와 리더들이 한자리에 모여 최신 기술 동향, 산업 정책 트렌드 및 기업 AX 혁신 사례를 활발히 공유하는 프리미엄 정기 지식 네트워킹 포럼입니다.',
    fullDescription: 'KOSA 리더스 포럼은 급변하는 글로벌 AX(AI Transformation) 트렌드 속에서 대한민국 디지털 혁신을 주도하는 리더들이 참여하는 최고 수준의 정례 행사입니다. 정관계 주요 인사, 글로벌 빅테크 혁신 설계자, 저명한 석학들의 혜안 넘치는 특별 강연과 패널 토의를 통해 비즈니스 생태계 인사이트를 얻고, 고품격 만찬과 함께 끈끈한 인적 교류 및 전략적 파트너십을 구축하는 특별한 라운지입니다.',
    date: '2026년 7월 22일 (수)',
    time: '18:00 - 21:00',
    venue: '그랜드 인터컨티넨탈 서울 파르나스 5F 그랜드볼룸',
    target: '한국인공지능·소프트웨어산업협회 회원사 대표이사(CEO), 등기임원 및 학계 최고 전문가',
    image: leadersForumImg,
    status: 'upcoming',
    statusLabel: '참가 신청 접수 중',
    agenda: [
      { time: '17:30 - 18:00', activity: '참가자 등록 및 환영 웰컴 리셉션 (네트워킹 타임)' },
      { time: '18:00 - 18:10', activity: '개회사 및 귀빈 소개 (KOSA 회장)' },
      { time: '18:10 - 19:20', activity: '1부 오피니언 리더 특별 초청 강연: "Agentic AI와 엔터프라이즈 AX의 실증적 미래"' },
      { time: '19:20 - 19:50', activity: '2부 회원사 연합 패널 토의 및 글로벌 기술 매칭 전략 포럼' },
      { time: '19:50 - 21:00', activity: '3부 프리미엄 호텔 갈라 만찬 및 회원사 상생 비즈니스 매칭 네트워킹' }
    ],
    highlights: [
      '대한민국 최고 수준의 AI·SW 리더 100인 밀착 네트워킹',
      '국내 대기업 및 글로벌 빅테크 기업의 실제 비즈니스 검증(PoC) 우수 성공사례 공유',
      '정부 IT·AI 혁신 정책 지원 방안 해설 및 협력 안건 조율 기회 제공'
    ]
  },
  {
    id: 'walking-challenge',
    title: 'AI·SW산업인 걷기챌린지',
    subtitle: 'KOSA 회원사 임직원들의 건강과 친목을 다지는 최고의 야외 페스티벌',
    category: 'activity',
    categoryLabel: '친목 및 체육 행사',
    description: '한국인공지능·소프트웨어산업협회 회원사 임직원 및 동반 가족들이 따뜻한 봄 또는 선선한 가을 한강 강바람을 맞으며 건강을 챙기고 캐주얼하게 유대를 형성하는 시그니처 네트워킹 아웃도어 페스티벌입니다.',
    fullDescription: '바쁜 디지털 실무 환경에서 벗어나 맑은 공기와 한강의 정취를 느끼며 상생 시너지를 모색하는 대표 오프라인 친목 마당입니다. 인공지능 및 소프트웨어 개발자, 기획자, 경영진이 유연하고 가벼운 복장으로 함께 발맞추어 걸으며 캐주얼한 소통을 이어갈 뿐만 아니라, 플로깅(조깅하며 쓰레기 줍기) 활동을 결합한 친환경 캠페인으로 사회적 가치(ESG)를 실천합니다. 풍성한 기념 굿즈와 다양한 패밀리 엔터테인먼트 이벤트가 동반됩니다.',
    date: '2026년 10월 17일 (토)',
    time: '09:00 - 13:00',
    venue: '서울 여의도 한강공원 수변 무대 및 한강 둘레길 코스 (5km)',
    target: '한국인공지능·소프트웨어산업협회(KOSA) 전 회원사 임직원 및 동반 가족',
    image: walkingChallengeImg,
    status: 'upcoming',
    statusLabel: '참여 접수 준비 중',
    agenda: [
      { time: '08:30 - 09:00', activity: '여의도 수변무대 집결, 참가 기념 티셔츠 및 웰컴 패키지 배포' },
      { time: '09:00 - 09:20', activity: '안전 수칙 교육 및 전문 강사 진행 단체 스트레칭 루틴' },
      { time: '09:20 - 11:30', activity: '본 행사: 한강변 수변 둘레길 5km 완주 걷기 (중간 미션 포토존 운영)' },
      { time: '11:30 - 12:30', activity: '완주 기념품 수여, 친환경 경품 추첨 및 버스킹 힐링 밴드 공연' },
      { time: '12:30 - 13:00', activity: '현장 자유 네트워킹 및 안전 귀가' }
    ],
    highlights: [
      '참석자 전원 고품격 기념 바람막이 자켓, 보틀, 에너지바 웰컴 키트 무상 증정',
      '걷기 미션 완주자 대상 룰렛 추첨 (최신 태블릿, 스마트 워치 등 푸짐한 경품)',
      'ESG 실천 플로깅 참가자 대상 탄소 중립 포인트 적립 및 봉사 활동 공식 시간 인증'
    ]
  },
  {
    id: 'run-grow-forum',
    title: '런앤그로우 포럼',
    subtitle: '스타트업 스케일업과 핵심 기술 역량 극대화를 위한 초가속 성장 포럼',
    category: 'education',
    categoryLabel: '기술 교육 및 세미나',
    description: '급속 성장 단계에 들어선 유망 스타트업과 핵심 개발자, 실무 팀장들을 위해 실무 최적화 스킬, 프론티어 기술 실전 트레이닝, 전문 VC(벤처캐피탈) 1:1 투자 연계 등을 집중 지원하는 정기 교육 세미나입니다.',
    fullDescription: '런앤그로우 포럼(Run & Grow Forum)은 단순 이론 전달을 넘어 혁신 기술의 즉각적인 비즈니스 실현을 돕는 러닝 허브입니다. 글로벌 오픈소스 연합 리더 및 기술 기획 최고 권위자를 직접 초청해 생성형 AI 인프라 구축, 멀티에이전트 조율 기술, 초거대 데이터 레이크 활용법 등 고밀도 트레이닝 세션을 운영합니다. 동시에 스타트업을 위한 VC 1:1 심층 투자 멘토링 데스크를 상시 운영하여 실전 스케일업 파트너십의 기회를 직접 선사합니다.',
    date: '2026년 8월 13일 (목)',
    time: '14:00 - 17:30',
    venue: 'KOSA 테크 스타트업 라운지 (서초동 본회 세미나 홀)',
    target: '회원사 소속 실무 책임자, AI 제품 기획자, 핵심 엔지니어, 주니어 개발자 및 유망 창업가',
    image: runGrowForumImg,
    status: 'upcoming',
    statusLabel: '참가 신청 접수 중',
    agenda: [
      { time: '13:30 - 14:00', activity: '현장 확인 및 세미나 교재/데모 코드 아카이브 가이드 수령' },
      { time: '14:00 - 15:30', activity: '세션 1: "엔터프라이즈 환경에서의 초정밀 AI 에이전트 설계 기법"' },
      { time: '15:30 - 15:50', activity: '테크 커피 브레이크 및 참가 기업 간 비즈니스 매칭' },
      { time: '15:50 - 17:00', activity: '세션 2: "투자 혹한기를 뚫는 테크 스타트업 IR 스토리텔링 및 지표 관리 비법"' },
      { time: '17:00 - 17:30', activity: '스타트업 1:1 투자 상담 및 기술 멘토링 클리닉 (사전 신청 필수)' }
    ],
    highlights: [
      '실무에 즉시 복사-붙여넣기 가능한 GitHub 예제 소스코드 및 개발 템플릿 독점 제공',
      '국내 저명 VC 파트너 심사역 5인과 마주하는 1:1 IR 모의 면접 및 밀착 컨설팅 기회',
      '수강 회원사 임직원에게 협회 주관 인력 양성 전문 자격 취득 가산점 부여'
    ]
  },
  {
    id: 'gala-night',
    title: '회원 송년의 밤',
    subtitle: '한 해의 위대한 동행을 결산하고 다가올 KOSA AI 시대를 축하하는 고품격 사은 갈라',
    category: 'gala',
    categoryLabel: '연말 갈라 나이트',
    description: '한 해 동안 뜨겁게 일궈온 AX 비즈니스 성공 신화와 혁신적 동행 성과를 기리고, 회원사 간 감사와 신년 협력 네트워크를 돈독히 다지는 KOSA 연중 최대 규모의 고품격 어워즈 갈라 파티입니다.',
    fullDescription: '회원 송년의 밤은 KOSA 가족 모두가 모여 한 해 동안의 노고를 위로하고 최고의 영예를 축하하는 영광스러운 시간입니다. 혁신적인 AX 솔루션으로 업계를 깜짝 놀라게 한 회원사에게 수여하는 "KOSA AX 혁신 대상" 시상식이 거행되며, 세계적 수준의 재즈 앙상블 및 크로스오버 클래식 축하 공연, 특급 호텔 셰프의 갈라 디너가 제공됩니다. 협회의 신년 핵심 사업 비전 선포식을 통해 다음 세대의 기술 생태계를 가장 먼저 확인하실 수 있습니다.',
    date: '2026년 12월 16일 (수)',
    time: '17:30 - 21:30',
    venue: '서울 신라호텔 2F 다이너스티홀',
    target: '정회원사 대표, 특별 초청 학·연 기관 임직원 및 혁신 AI 연합 오피니언 리더',
    image: galaNightImg,
    status: 'upcoming',
    statusLabel: '11월 접수 예정',
    agenda: [
      { time: '17:00 - 17:30', activity: '포토월 기념 촬영, 갈라 웰컴 드링크 서빙 및 네트워킹 리셉션' },
      { time: '17:30 - 18:20', activity: '1부 공식 행사: 한 해 주요 성과 보고 및 KOSA 2027 AX 비전 선포' },
      { time: '18:20 - 19:10', activity: '2부 KOSA AX 어워드 시상식 (올해의 인물, 우수 스타트업, 동반성장 우수 대기업)' },
      { time: '19:10 - 20:30', activity: '3부 명품 갈라 디너 (수석 셰프 특별 만찬) & 재즈 콰르텟 축하 콘서트' },
      { time: '20:30 - 21:30', activity: '4부 상호 교류 및 신년 비즈니스 협력 다짐, 사은 럭키드로우 이벤트' }
    ],
    highlights: [
      '국내 유수 ICT 정부 주요 관계자 및 300여 명의 리더십 총집결',
      '풍부한 문화 축하 공연 라인업과 격조 높은 정통 프렌치/한식 코스 디너 서빙',
      'KOSA 골드 등급 이상 회원사 대상 무료 초청 및 패키지 혜택 동반 배정'
    ]
  }
];

interface NetworkEventsProps {
  onBack: () => void;
  onOpenApply: (preset: 'general' | 'startup' | 'regular') => void;
}

export default function NetworkEvents({ onBack, onOpenApply }: NetworkEventsProps) {
  const [selectedEvent, setSelectedEvent] = useState<EventDetail | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'forum' | 'activity' | 'education' | 'gala'>('all');

  const filteredEvents = EVENTS_DATA.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          event.subtitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          event.venue.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || event.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Handle external window emulation
  const handleOpenInNewTab = () => {
    const currentUrl = new URL(window.location.href);
    currentUrl.searchParams.set('view', 'network');
    window.open(currentUrl.toString(), '_blank');
  };

  return (
    <div className="min-h-screen bg-[#070b19] text-slate-100 font-sans pb-24 relative z-20">
      {/* Background Soft Glows */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-neon-blue/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-neon-cyan/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Top Banner & Header */}
      <div className="border-b border-white/5 bg-slate-950/40 backdrop-blur-md sticky top-0 z-30 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="p-2 rounded-xl bg-white/5 border border-white/10 hover:border-neon-cyan/40 hover:bg-white/10 text-slate-300 hover:text-white transition-all flex items-center gap-1.5 text-xs sm:text-sm"
              id="btn-events-back"
            >
              <ArrowLeft className="w-4 h-4" /> 메인 허브로
            </button>
            <div className="h-6 w-px bg-white/10 hidden sm:block" />
            <div className="hidden sm:flex items-center gap-2">
              <img 
                src="https://www.sw.or.kr/upload/common/3adecdb6-d5a2-4ba6-bb04-7f1142440a08.png" 
                alt="KOSA Logo" 
                className="h-5 object-contain bg-white px-1.5 py-0.5 rounded"
                referrerPolicy="no-referrer"
              />
              <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">KOSA AX Events</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={handleOpenInNewTab}
              className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-neon-blue/30 text-slate-300 hover:text-white text-xs font-medium transition-all flex items-center gap-1.5"
              id="btn-events-newtab"
              title="새 창에서 전용 레이아웃으로 보기"
            >
              <ExternalLink className="w-3.5 h-3.5" /> 새 창으로 열기
            </button>
            <button
              onClick={() => onOpenApply('general')}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-neon-blue to-cyan-500 text-slate-950 font-bold text-xs sm:text-sm transition-all hover:scale-[1.02] shadow-md shadow-neon-blue/20"
              id="btn-events-quickapply"
            >
              행사 사전 신청
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        {/* Intro */}
        <div className="mb-12 text-center md:text-left">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-xs font-mono font-medium bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/20 uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Elite Networking Hub
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tight leading-tight">
            KOSA <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-indigo-400 to-neon-cyan">네트워크 및 핵심 비즈니스 행사</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-400 max-w-3xl leading-relaxed">
            한국인공지능·소프트웨어산업협회가 자랑스럽게 주관하는 다양한 격조 높은 비즈니스 교류 행사에 회원사 여러분을 초대합니다. 
            단순 친목을 넘어 실무 역량 확장, ESG 실천, 그리고 획기적인 비즈니스 돌파구를 창출하세요.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4 glass-panel border-white/10 rounded-2xl p-4.5 backdrop-blur-md">
          {/* Tabs */}
          <div className="flex flex-wrap gap-1.5" id="events-tab-container">
            {[
              { id: 'all', label: '전체 행사' },
              { id: 'forum', label: '비즈니스 포럼' },
              { id: 'activity', label: '체육/친목 페스티벌' },
              { id: 'education', label: '세미나/교육' },
              { id: 'gala', label: '연말 송년의 밤' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCategoryFilter(tab.id as any)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 ${
                  categoryFilter === tab.id
                    ? 'bg-gradient-to-r from-neon-blue to-cyan-500 text-slate-950 font-semibold shadow-md shadow-neon-blue/15'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
                id={`btn-event-filter-${tab.id}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:max-w-xs">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
            <input
              type="text"
              placeholder="행사명, 장소 등 검색..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-neon-cyan focus:border-neon-cyan/50 transition-all"
              id="event-search-box"
            />
          </div>
        </div>

        {/* Events Grid */}
        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="events-main-grid">
            {filteredEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6, scale: 1.008 }}
                onClick={() => setSelectedEvent(event)}
                className="group cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-slate-900/40 hover:border-neon-cyan/40 hover:bg-slate-900/60 transition-all duration-300 flex flex-col justify-between"
                id={`event-card-${event.id}`}
              >
                <div>
                  {/* Photo Banner with Zoom effect */}
                  <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-950">
                    <img 
                      src={event.image} 
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    {/* Dark gradient mapping overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/30" />
                    
                    {/* Floating status & Category tags */}
                    <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-1 rounded bg-slate-950/80 text-[10px] font-semibold text-neon-cyan uppercase tracking-wider border border-neon-cyan/30 backdrop-blur-sm">
                        {event.categoryLabel}
                      </span>
                    </div>

                    <div className="absolute top-4 right-4">
                      <span className="px-2.5 py-1 rounded bg-neon-blue/20 text-[10px] font-semibold text-white uppercase tracking-wider border border-neon-blue/40 backdrop-blur-sm">
                        {event.statusLabel}
                      </span>
                    </div>

                    {/* Bottom Title overlay inside photo */}
                    <div className="absolute bottom-4 left-5 right-5">
                      <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-neon-cyan transition-colors">
                        {event.title}
                      </h3>
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-6 space-y-4">
                    <p className="text-xs sm:text-sm text-slate-300 line-clamp-2 leading-relaxed">
                      {event.subtitle}
                    </p>

                    <div className="space-y-2.5 pt-2 border-t border-white/5 text-xs text-slate-400">
                      <div className="flex items-center gap-2">
                        <CalendarDays className="w-4 h-4 text-neon-blue shrink-0" />
                        <span className="font-medium text-slate-300">{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-neon-blue shrink-0" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-neon-cyan shrink-0" />
                        <span className="truncate">{event.venue}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Footer CTA */}
                <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-white/5 bg-white/1 font-semibold text-xs">
                  <span className="text-slate-500 group-hover:text-slate-300 transition-colors flex items-center gap-1.5 font-normal">
                    <Users className="w-3.5 h-3.5 text-neon-cyan" /> {event.category === 'activity' ? '임직원 및 가족' : '회원사 전용'}
                  </span>
                  <span className="text-neon-cyan group-hover:underline flex items-center gap-1">
                    상세 사진 및 정보 보기 &rarr;
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-900/10 border border-slate-800/40 rounded-3xl backdrop-blur-md">
            <Calendar className="w-14 h-14 text-slate-700 mx-auto mb-4" />
            <p className="text-slate-400 font-medium">부합하는 협회 연례 행사 목록이 없습니다.</p>
            <button 
              onClick={() => { setSearchTerm(''); setCategoryFilter('all'); }}
              className="mt-4 text-xs text-neon-cyan hover:underline"
            >
              필터 초기화하기
            </button>
          </div>
        )}
      </div>

      {/* Immersive Event Details View Drawer/Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
            {/* Backdrop Closer */}
            <div className="absolute inset-0" onClick={() => setSelectedEvent(null)} />

            {/* Modal Body Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4 }}
              className="relative w-full max-w-4xl bg-[#090e1d] border-0 sm:border border-white/10 sm:rounded-3xl shadow-2xl z-10 flex flex-col max-h-[100vh] sm:max-h-[90vh] overflow-hidden"
              id={`detail-modal-${selectedEvent.id}`}
            >
              {/* Close Button Header */}
              <div className="absolute top-4 right-4 z-20">
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="p-2.5 rounded-full bg-black/60 hover:bg-black/90 border border-white/15 text-slate-300 hover:text-white transition-all shadow-xl"
                  id="btn-detail-close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Content wrapper */}
              <div className="flex-1 overflow-y-auto custom-scrollbar">
                {/* Hero Photo Header */}
                <div className="relative h-64 sm:h-96 w-full overflow-hidden bg-slate-950">
                  <img 
                    src={selectedEvent.image} 
                    alt={selectedEvent.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle dynamic overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090e1d] via-slate-900/40 to-black/40" />
                  
                  {/* Category Pill */}
                  <div className="absolute bottom-6 left-6 sm:left-8 flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded bg-neon-cyan text-slate-950 text-xs font-bold uppercase tracking-wider">
                      {selectedEvent.categoryLabel}
                    </span>
                    <span className="px-3 py-1 rounded bg-white/10 text-white text-xs font-semibold backdrop-blur-sm border border-white/20">
                      {selectedEvent.statusLabel}
                    </span>
                  </div>
                </div>

                {/* Core Event Information */}
                <div className="p-6 sm:p-8 space-y-8">
                  {/* Title & Subtitle */}
                  <div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold text-white tracking-tight">
                      {selectedEvent.title}
                    </h2>
                    <p className="mt-2 text-sm sm:text-base text-neon-blue font-medium leading-relaxed">
                      {selectedEvent.subtitle}
                    </p>
                  </div>

                  {/* Main Paragraph Description */}
                  <div className="p-5 rounded-2xl bg-white/2 border border-white/5 space-y-4">
                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                      {selectedEvent.fullDescription}
                    </p>
                  </div>

                  {/* Key Highlights (Bento Section) */}
                  <div className="space-y-4">
                    <h4 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                      <Award className="w-5 h-5 text-neon-cyan" /> 핵심 혜택 및 행사 하이라이트
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {selectedEvent.highlights.map((highlight, idx) => (
                        <div 
                          key={idx}
                          className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors flex flex-col gap-2"
                        >
                          <div className="w-6 h-6 rounded bg-neon-blue/15 flex items-center justify-center text-neon-blue font-mono text-xs font-bold">
                            0{idx + 1}
                          </div>
                          <p className="text-xs text-slate-300 font-sans leading-relaxed">
                            {highlight}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Logistics grid (Time, Place, Target) */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                    {/* Time */}
                    <div className="p-4 rounded-xl bg-white/2 border border-white/5 flex gap-3 items-start">
                      <Calendar className="w-5 h-5 text-neon-cyan shrink-0 mt-0.5" />
                      <div>
                        <span className="block text-[11px] font-mono text-slate-500 uppercase">DATE & TIME</span>
                        <span className="block text-sm font-semibold text-white mt-1">{selectedEvent.date}</span>
                        <span className="block text-xs text-slate-400 mt-0.5">{selectedEvent.time}</span>
                      </div>
                    </div>

                    {/* Venue */}
                    <div className="p-4 rounded-xl bg-white/2 border border-white/5 flex gap-3 items-start">
                      <MapPin className="w-5 h-5 text-neon-cyan shrink-0 mt-0.5" />
                      <div>
                        <span className="block text-[11px] font-mono text-slate-500 uppercase">VENUE</span>
                        <span className="block text-sm font-semibold text-white mt-1 leading-relaxed">{selectedEvent.venue}</span>
                      </div>
                    </div>

                    {/* Target Audience */}
                    <div className="p-4 rounded-xl bg-white/2 border border-white/5 flex gap-3 items-start">
                      <Target className="w-5 h-5 text-neon-cyan shrink-0 mt-0.5" />
                      <div>
                        <span className="block text-[11px] font-mono text-slate-500 uppercase">AUDIENCE TARGET</span>
                        <span className="block text-sm font-semibold text-slate-200 mt-1 leading-relaxed">{selectedEvent.target}</span>
                      </div>
                    </div>
                  </div>

                  {/* Timeline / Agenda Section */}
                  <div className="space-y-4">
                    <h4 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-neon-blue" /> 프로그램 세부 타임라인 (아젠다)
                    </h4>
                    <div className="border border-white/5 rounded-2xl overflow-hidden bg-slate-950/20 divide-y divide-white/5">
                      {selectedEvent.agenda.map((item, idx) => (
                        <div key={idx} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 hover:bg-white/1 transition-all">
                          <span className="font-mono text-xs font-semibold text-neon-cyan sm:w-32 shrink-0 flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" /> {item.time}
                          </span>
                          <span className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                            {item.activity}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Terms & CTA panel */}
                  <div className="p-6 rounded-2xl bg-gradient-to-r from-neon-blue/10 to-neon-cyan/5 border border-neon-blue/10 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div className="space-y-1.5 text-center sm:text-left">
                      <p className="text-sm font-bold text-white">이 행사에 정식 참여하고 싶으신가요?</p>
                      <p className="text-xs text-slate-400">
                        KOSA 회원사는 등급별 한도에 따라 우선 배정되며, 비회원사는 잔여석에 한해 특별 초청 승인 심사 후 참가 가능합니다.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedEvent(null);
                        onOpenApply('general');
                      }}
                      className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-neon-blue to-cyan-500 text-slate-950 font-bold text-sm transition-all shadow-lg hover:shadow-neon-blue/20"
                      id="btn-detail-action"
                    >
                      지금 바로 참가 신청
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
