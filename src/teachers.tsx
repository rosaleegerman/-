import { ArrowLeft, Award, GraduationCap } from 'lucide-react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { DEFAULT_WEBSITE_DATA } from './defaultData';
import './index.css';

function TeachersPage() {
  const { theme } = DEFAULT_WEBSITE_DATA;

  return (
    <main className="min-h-screen bg-zinc-950 px-4 py-8 text-white sm:px-8 sm:py-12">
      <div className="mx-auto max-w-4xl space-y-6">
        <a href="./" className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-300 hover:text-white">
          <ArrowLeft size={16} aria-hidden="true" /> 홈페이지
        </a>
        <h1 className="text-3xl font-black sm:text-4xl">폴몬트 학원 강사 소개</h1>
        {/* 1. 원장 이로사 T (독일어) - 단독 하이라이트 */}
        <div
          className="p-5 rounded-lg border relative overflow-hidden bg-zinc-950/40"
          style={{ borderColor: `${theme.primaryColor}30` }}
        >
          <div className="absolute top-0 right-0 px-3 py-1 text-[9px] font-black tracking-widest uppercase rounded-bl-lg text-white" style={{ backgroundColor: theme.primaryColor }}>
            DIRECTOR
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-extrabold text-white">이로사 T</h2>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300" style={{ color: theme.primaryColor }}>원장 · 독일어</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {/* 학력 정보 */}
            <div className="space-y-1.5">
              <h3 className="font-bold text-zinc-400 flex items-center gap-1.5 text-[11px] uppercase tracking-wider">
                <GraduationCap size={13} style={{ color: theme.primaryColor }} /> 학력 및 소지 자격
              </h3>
              <ul className="space-y-1 text-zinc-300 pl-4 list-disc list-outside">
                <li>한국외국어대학교 독일어과 학사</li>
                <li>서울대학교 독일어교육과 석사</li>
                <li>Heidelberg대학교 정치/철학</li>
                <li>중등정교사자격증2급 소지</li>
                <li>Goethe Zertifikat C2 소지</li>
                <li>DSH 3 소지</li>
              </ul>
            </div>

            {/* 경력 정보 */}
            <div className="space-y-1.5">
              <h3 className="font-bold text-zinc-400 flex items-center gap-1.5 text-[11px] uppercase tracking-wider">
                <Award size={13} style={{ color: theme.primaryColor }} /> 강사 경력 사항
              </h3>
              <ul className="space-y-1 text-zinc-300 pl-4 list-disc list-outside">
                <li className="font-semibold text-white">독일어 강사 경력 16년</li>
                <li>영어 강사 경력 10년</li>
                <li>일본어 능력시험 JLPT 1급 보유</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 2. 일반 강사진 2컬럼 그리드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* 디오 T (스페인어) */}
          <div className="p-4 rounded-lg bg-zinc-950/20 border border-zinc-800/60 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2.5 pb-2 border-b border-zinc-800">
                <h2 className="font-bold text-sm text-white">디오 T</h2>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-zinc-800 text-zinc-300">스페인어</span>
              </div>
              <ul className="text-xs text-zinc-400 space-y-1.5 pl-3.5 list-disc list-outside">
                <li>한국외국어대학교 스페인어 전공</li>
                <li>스페인어권 국가 초/중/고 졸업</li>
                <li>스페인어 전문 통역가 자격</li>
                <li>ECK교육 DELE 인터넷 강의 제작</li>
              </ul>
            </div>
          </div>

          {/* 엠마 T (프랑스어) */}
          <div className="p-4 rounded-lg bg-zinc-950/20 border border-zinc-800/60 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2.5 pb-2 border-b border-zinc-800">
                <h2 className="font-bold text-sm text-white">엠마 T</h2>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-zinc-800 text-zinc-300">프랑스어</span>
              </div>
              <ul className="text-xs text-zinc-400 space-y-1.5 pl-3.5 list-disc list-outside">
                <li>프랑스 낭트상급예술대학교 졸업</li>
                <li>시원스쿨 프랑스어 대표 강사</li>
                <li>&lt;Go독학 프랑스어 단어장&gt; 저자</li>
              </ul>
            </div>
          </div>

          {/* 최수원 T (중국어) */}
          <div className="p-4 rounded-lg bg-zinc-950/20 border border-zinc-800/60 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2.5 pb-2 border-b border-zinc-800">
                <h2 className="font-bold text-sm text-white">최수원 T</h2>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-zinc-800 text-zinc-300">중국어</span>
              </div>
              <ul className="text-xs text-zinc-400 space-y-1.5 pl-3.5 list-disc list-outside">
                <li>한국외국어대학교 중국어과 졸업</li>
                <li>외고 중국어과 출신</li>
                <li>前 해커스 연구원</li>
              </ul>
            </div>
          </div>

          {/* 장은미 T (수학) */}
          <div className="p-4 rounded-lg bg-zinc-950/20 border border-zinc-800/60 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2.5 pb-2 border-b border-zinc-800">
                <h2 className="font-bold text-sm text-white">장은미 T</h2>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-zinc-800 text-emerald-400">수학</span>
              </div>
              <ul className="text-xs text-zinc-400 space-y-1.5 pl-3.5 list-disc list-outside">
                <li>前 대치우리 수학 전문 강사</li>
                <li>前 목동A학원 재수 종합반 수학 강사</li>
                <li className="text-zinc-300 font-medium">現 폴몬트학원 수학 전임 강사</li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TeachersPage />
  </StrictMode>,
);
