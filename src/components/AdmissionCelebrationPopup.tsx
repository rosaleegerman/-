import React, { useEffect, useRef } from 'react';
import poster from '../../public/assets/images/snu-admissions-five-2026.webp';

const HIDDEN_DAY_KEY = 'vollmond-snu-five-hidden-day-v1';
const seoulDay = () => new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit',
}).format(new Date());

export default function AdmissionCelebrationPopup() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    try {
      if (localStorage.getItem(HIDDEN_DAY_KEY) === seoulDay()) return;
    } catch { /* Show the announcement even when storage is unavailable. */ }

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    const restore = () => {
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
    dialog.addEventListener('close', restore);
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.removeEventListener('close', restore);
      dialog.close();
      restore();
    };
  }, []);

  const hideToday = () => {
    try {
      localStorage.setItem(HIDDEN_DAY_KEY, seoulDay());
    } catch { /* Closing still works without persistent storage. */ }
    dialogRef.current?.close();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="snu-admission-title"
      aria-describedby="snu-admission-details"
      className="m-auto overflow-hidden rounded-xl border-0 bg-[#fcf8f2] p-0 text-slate-900 shadow-2xl backdrop:bg-black/60"
      style={{ width: 'min(460px, calc(100vw - 24px), calc((100dvh - 88px) * 0.8))', maxHeight: 'calc(100dvh - 24px)' }}
    >
      <h2 id="snu-admission-title" className="sr-only">폴몬트 학원 서울대 최종합격! 총 5명</h2>
      <p id="snu-admission-details" className="sr-only">
        현재까지 확인된 최종합격자: 대일외고 41기 독일어과 4명 — 정치외교, 경영대학, 독어독문, 독어교육 합격.
        대일외고 41기 프랑스어과 1명 — 미학과 합격. 여러분의 새로운 시작을 진심으로 축하합니다.
      </p>
      <img src={poster} alt="폴몬트 학원 서울대 최종합격 총 5명 축하 포스터" className="block h-auto w-full" fetchPriority="high" />
      <div className="flex min-h-12 items-center justify-between gap-2 border-t border-slate-200 px-3 py-1 text-sm">
        <button type="button" onClick={hideToday} className="min-h-11 rounded px-2 font-medium hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-blue-800">오늘 하루 보지 않기</button>
        <button type="button" autoFocus onClick={() => dialogRef.current?.close()} className="min-h-11 rounded px-3 font-bold text-blue-900 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-blue-800">닫기</button>
      </div>
    </dialog>
  );
}
