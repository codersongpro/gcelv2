"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { LABS, TOOLS, cardById, sourceLabel, type Card } from "@/content/cards";
import { CHAPTERS, type Chapter } from "@/content/chapters";
import { DOMAINS, QUESTIONS, questionByNo, type Question } from "@/content/questions";
import { SITE } from "@/lib/site";
import { fill, useStore } from "@/lib/store";
import { MARKS, toggleSel } from "./QuestionCard";
import { CopyBlock, Rich } from "./Rich";

// 강의용 슬라이드쇼. 한 장(chapters 1개) 또는 전체 과정(chapters 전체 + 시작·마무리)을 보여 준다.
// 조작: ←/→·스페이스·PageUp/Down 이동, Enter 풀이·정답 공개, F 전체 화면, Esc 나가기, 화면 밀기(스와이프).
// 발표 중 고른 보기는 연수생 풀이 기록에 남기지 않는다.

type Slide =
  | { kind: "intro"; id: string; label: string }
  | { kind: "guide"; id: string; label: string }
  | { kind: "cover"; id: string; label: string; ch: Chapter }
  | { kind: "story"; id: string; label: string; ch: Chapter }
  | { kind: "lab"; id: string; label: string; ch: Chapter }
  | { kind: "missions"; id: string; label: string; ch: Chapter }
  | { kind: "card"; id: string; label: string; ch: Chapter; card: Card; n: number }
  | { kind: "q"; id: string; label: string; ch: Chapter; q: Question; n: number }
  | { kind: "end"; id: string; label: string; ch: Chapter }
  | { kind: "final"; id: string; label: string };

const LAB_GUIDE = [
  ["시크릿 창", "개인 계정과 섞이지 않게 시작 (막히면 원격 브라우저)"],
  ["임시 계정", "'실습 설정 및 액세스' 패널의 계정으로 로그인"],
  ["시간 제한", "시작하면 멈출 수 없음 · 완료 비율로 점수"],
  ["안내 없음", "시나리오와 작업만 보고 스스로 수행"],
  ["값은 복사", "코드 형식 값은 복사해서 붙여 넣기"],
  ["확인 → 종료", "'내 진행 상황 확인하기' → 끝나면 실습 종료"],
];

function chapterSlides(ch: Chapter, prefix: string): Slide[] {
  const p = prefix ? `${ch.id}-` : "";
  const t = prefix ? `${ch.no} · ` : "";
  return [
    { kind: "cover", id: `${p}cover`, label: `${t}표지`, ch },
    { kind: "story", id: `${p}story`, label: `${t}오늘의 상황`, ch },
    ...(ch.lab ? [{ kind: "lab" as const, id: `${p}lab`, label: `${t}실습 시험 개요`, ch }] : []),
    { kind: "missions", id: `${p}missions`, label: `${t}실습 미션`, ch },
    ...ch.cards.map((id, i) => {
      const card = cardById(id);
      return { kind: "card" as const, id: `${p}card-${id}`, label: `${t}${card.task ? `작업 ${card.task}. ` : "연습. "}${card.title}`, ch, card, n: i + 1 };
    }),
    ...ch.questions.map((no, i) => ({ kind: "q" as const, id: `${p}q-${no}`, label: `${t}문항 ${no}. ${questionByNo(no).title}`, ch, q: questionByNo(no), n: i + 1 })),
    { kind: "end", id: `${p}end`, label: `${t}마무리`, ch },
  ];
}

function buildSlides(chapters: Chapter[], course: boolean): Slide[] {
  if (!course) return chapterSlides(chapters[0], "");
  return [
    { kind: "intro", id: "intro", label: "시작" },
    { kind: "guide", id: "guide", label: "실습 시험 진행 6단계" },
    ...chapters.flatMap((ch) => chapterSlides(ch, ch.id)),
    { kind: "final", id: "final", label: "최종 모의고사와 응시" },
  ];
}

export default function PresentView({ ch }: { ch?: Chapter }) {
  const { name } = useStore();
  const course = !ch;
  const slides = useMemo(() => buildSlides(ch ? [ch] : CHAPTERS, course), [ch, course]);
  const [cur, setCur] = useState(0);
  const [picked, setPicked] = useState<Record<string, number[]>>({});
  const [shown, setShown] = useState<Record<string, boolean>>({});
  const [canFull, setCanFull] = useState(false);
  const touch = useRef<number | null>(null);
  const stage = useRef<HTMLElement>(null);
  const s = slides[cur];
  const sch = "ch" in s ? s.ch : null;
  const tool = sch ? TOOLS[sch.tools[0]] : { color: "#1a73e8", tint: "#e8f0fe" };
  const exitHref = ch ? `/ch/${ch.id}` : "/";

  // 주소의 #슬라이드 이름에서 시작한다(장 페이지의 "발표로 보기" 버튼이 사용).
  useEffect(() => {
    const jump = () => {
      const at = slides.findIndex((x) => x.id === decodeURIComponent(window.location.hash.slice(1)));
      if (at >= 0) setCur(at);
    };
    jump();
    setCanFull(!!document.documentElement.requestFullscreen);
    window.addEventListener("hashchange", jump);
    return () => window.removeEventListener("hashchange", jump);
  }, [slides]);

  useEffect(() => {
    window.history.replaceState(null, "", `#${s.id}`);
  }, [s.id]);

  const go = useCallback((i: number) => setCur(Math.max(0, Math.min(slides.length - 1, i))), [slides.length]);

  const toggleFull = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.().catch(() => {});
  }, []);

  // 작업 슬라이드는 풀이 단계, 문제 슬라이드는 정답을 공개한다.
  const reveal = useCallback(() => {
    if (s.kind === "q" || s.kind === "card") setShown((m) => ({ ...m, [s.id]: !m[s.id] }));
  }, [s]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLSelectElement || e.altKey || e.ctrlKey || e.metaKey) return;
      const k = e.key;
      if (k === "ArrowRight" || k === "PageDown" || k === " ") go(cur + 1);
      else if (k === "ArrowLeft" || k === "PageUp") go(cur - 1);
      else if (k === "Home") go(0);
      else if (k === "End") go(slides.length - 1);
      else if (k === "Enter" || k === "z" || k === "Z") reveal();
      else if (k === "f" || k === "F") toggleFull();
      else if (k === "Escape" && !document.fullscreenElement) window.location.href = exitHref;
      else return;
      e.preventDefault();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cur, go, reveal, toggleFull, slides.length, exitHref]);

  const open = !!shown[s.id];

  // 내용이 화면보다 길면 글자 배율(--fit)을 조금씩 줄여 한 화면에 들어오게 한다(최소 60%).
  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const fit = () => {
      let k = 1;
      el.style.setProperty("--fit", "1");
      while (el.scrollHeight > el.clientHeight + 1 && k > 0.6) {
        k = Math.round((k - 0.05) * 100) / 100;
        el.style.setProperty("--fit", String(k));
      }
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [s.id, open, picked]);

  return (
    <div
      className="pv"
      style={{ ["--accent" as string]: tool.color, ["--tint" as string]: tool.tint }}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        touch.current = null;
        if (Math.abs(dx) > 60) go(cur + (dx < 0 ? 1 : -1));
      }}
    >
      <header className="pv-top">
        <span className="pv-ch">{sch ? `${sch.no}. ${sch.title}` : SITE.courseTitle}</span>
        <span className="pv-label">{s.label}</span>
      </header>

      <main className="pv-stage" key={s.id} ref={stage}>
        {s.kind === "intro" && (
          <div className="pv-cover">
            <span className="dots" aria-hidden><i /><i /><i /><i /></span>
            <h1>{SITE.courseTitle}</h1>
            <p className="pv-sub">{name} 선생님, 학년 리더가 되다</p>
            <div className="pv-stats">
              <div><b>{CHAPTERS.length}</b><span>장</span></div>
              <div><b>3</b><span>실습 시험</span></div>
              <div><b>15</b><span>실습 작업</span></div>
              <div><b>{QUESTIONS.length}</b><span>객관식 문항</span></div>
            </div>
          </div>
        )}

        {s.kind === "guide" && (
          <div className="pv-wide">
            <p className="pv-kicker">오리엔테이션</p>
            <h2 className="pv-h2">실습 시험 진행 6단계</h2>
            <div className="pv-grid3">
              {LAB_GUIDE.map(([h, b], i) => (
                <div key={h} className="pv-tile"><span className="pv-num">{i + 1}</span><b>{h}</b><p>{b}</p></div>
              ))}
            </div>
          </div>
        )}

        {s.kind === "cover" && (
          <div className="pv-cover">
            <span className="pill outline pv-pill">{s.ch.no}.</span>
            <h1>{s.ch.title}</h1>
            <p className="pv-sub">🕘 {s.ch.day} · 약 {s.ch.minutes}분</p>
            <div className="pv-tools">
              {s.ch.tools.map((t) => <span key={t} className="chip" style={{ background: TOOLS[t].tint, color: TOOLS[t].color }}>{TOOLS[t].name}</span>)}
            </div>
            <p className="pv-sub">실습 카드 {s.ch.cards.length}장 · 시험 문제 {s.ch.questions.length}문항</p>
          </div>
        )}

        {s.kind === "story" && (
          <div className="pv-text">
            <p className="pv-kicker">STEP 1 · 오늘의 상황</p>
            {s.ch.story.map((p, i) => <p key={i} className="pv-para">{fill(p, name)}</p>)}
          </div>
        )}

        {s.kind === "lab" && s.ch.lab && (() => {
          const lab = LABS[s.ch.lab];
          return (
            <div className="pv-wide">
              <p className="pv-kicker">실습 시험 개요 · 약 {lab.minutes}분</p>
              <h2 className="pv-h2">{lab.name}</h2>
              <p className="pv-lead">{lab.scenario}</p>
              <div className="pv-split">
                <div className="pv-panel">
                  <b className="pv-panel-h">시험 목표</b>
                  <ol className="pv-list">{lab.objectives.map((o) => <li key={o}>{o}</li>)}</ol>
                </div>
                <div className="pv-panel tint">
                  <b className="pv-panel-h">📁 실습에 쓰는 Drive 파일</b>
                  <ul className="pv-list">{lab.files.map((f) => <li key={f}>{f}</li>)}</ul>
                </div>
              </div>
            </div>
          );
        })()}

        {s.kind === "missions" && (
          <div className="pv-text">
            <p className="pv-kicker">STEP 2 · 실습 미션</p>
            <ol className="pv-list">{s.ch.missions.map((m, i) => <li key={i}>{fill(m, name)}</li>)}</ol>
          </div>
        )}

        {s.kind === "card" && (
          <div className="pv-task">
            <div className="pv-task-main">
              <p className="pv-kicker">{sourceLabel(s.card)} · {TOOLS[s.card.tool].name} · 실습 {s.n}/{s.ch.cards.length}</p>
              <h2 className="pv-h2">{s.card.task ? `작업 ${s.card.task}. ` : ""}{s.card.title}</h2>
              <p className="pv-lead">{s.card.brief}</p>
              <ul className="pv-goals">{s.card.goals.map((g, i) => <li key={i}><Rich text={g} /></li>)}</ul>
              {s.card.copy && (
                <div className="pv-copies">{s.card.copy.map((v) => <CopyBlock key={v} value={v} />)}</div>
              )}
            </div>
            <div className={`pv-task-side${open ? " open" : ""}`}>
              {open ? (
                <>
                  <b className="pv-panel-h">풀이 단계</b>
                  <ol className="pv-list">{s.card.steps.map((x, i) => <li key={i}>{x}</li>)}</ol>
                  {s.card.note && <p className="pv-note">💡 {s.card.note}</p>}
                </>
              ) : (
                <button type="button" className="pv-reveal" onClick={reveal}>
                  <span>🔒</span>풀이 단계 보기<small>Enter</small>
                </button>
              )}
            </div>
          </div>
        )}

        {s.kind === "q" && (() => {
          const q = s.q;
          const sel = picked[s.id] ?? [];
          const ok = open && sel.length === q.answer.length && sel.every((x) => q.answer.includes(x));
          return (
            <div className="pv-q">
              <p className="pv-kicker">
                시험 문제 {s.n}/{s.ch.questions.length} · 문항 {q.no} · {DOMAINS[q.domain].name}
                {q.answer.length > 1 && <span className="pv-multi">{q.answer.length}개 선택</span>}
              </p>
              <p className="pv-stem">{q.stem}</p>
              <div className={`pv-opts${q.options.length > 4 ? " five" : ""}`}>
                {q.options.map((text, i) => {
                  const cls = ["pv-opt", sel.includes(i) ? "on" : "", open && q.answer.includes(i) ? "right" : "", open && sel.includes(i) && !q.answer.includes(i) ? "wrong" : ""]
                    .filter(Boolean).join(" ");
                  return (
                    <button key={i} type="button" className={cls} disabled={open}
                      onClick={() => setPicked((m) => ({ ...m, [s.id]: toggleSel(q, sel, i) }))}>
                      <span className="mark">{MARKS[i]}</span><span>{text}</span>
                    </button>
                  );
                })}
              </div>
              <div className="pv-q-actions">
                <button type="button" className="btn" onClick={reveal}>{open ? "정답 가리기" : "정답 공개 (Enter)"}</button>
                {open && sel.length > 0 && <strong style={{ color: ok ? "#188038" : "#c5221f" }}>{ok ? "정답입니다!" : "다시 생각해 볼까요?"}</strong>}
              </div>
              {open && (
                <div className="pv-explain">
                  <strong>정답 {q.answer.map((i) => MARKS[i]).join(", ")}</strong> {q.explain}
                </div>
              )}
            </div>
          );
        })()}

        {s.kind === "end" && (() => {
          const next = CHAPTERS[CHAPTERS.findIndex((c) => c.id === s.ch.id) + 1];
          return (
            <div className="pv-cover">
              <span className="pill outline pv-pill">✓</span>
              <h1>{s.ch.no}장 마무리</h1>
              <p className="pv-sub">각자 장 페이지에서 문제를 다시 풀고 기록을 남겨 보세요.</p>
              {!course && (
                <div className="pv-tools">
                  <Link className="btn ghost" href={`/ch/${s.ch.id}`}>장 페이지로</Link>
                  {next ? (
                    <Link className="btn" href={`/ch/${next.id}/present`}>다음: {next.no}. {next.title} 발표 →</Link>
                  ) : (
                    <Link className="btn" href="/exam">최종 모의고사 →</Link>
                  )}
                </div>
              )}
            </div>
          );
        })()}

        {s.kind === "final" && (
          <div className="pv-cover">
            <span className="dots" aria-hidden><i /><i /><i /><i /></span>
            <h1>최종 모의고사와 응시</h1>
            <div className="pv-stats">
              <div><b>{QUESTIONS.length}</b><span>문항</span></div>
              <div><b>{SITE.examMinutes}</b><span>분 (실전 모드)</span></div>
              <div><b>{QUESTIONS.filter((q) => q.answer.length > 1).length}</b><span>2개 선택 문항</span></div>
            </div>
            <div className="pv-tools">
              <Link className="btn" href="/exam">모의고사 시작 →</Link>
              <a className="btn ghost" href={SITE.certificationUrl} target="_blank" rel="noreferrer">공식 응시 사이트</a>
            </div>
          </div>
        )}
      </main>

      <footer className="pv-bar">
        <Link className="pv-btn" href={exitHref} title="나가기 (Esc)">✕ <span className="hide-sm">나가기</span></Link>
        <button type="button" className="pv-btn" onClick={() => go(cur - 1)} disabled={cur === 0} aria-label="이전 슬라이드">←</button>
        <select className="pv-jump" value={cur} onChange={(e) => go(Number(e.target.value))} aria-label="슬라이드 바로 가기">
          {slides.map((x, i) => <option key={x.id} value={i}>{i + 1}. {x.label}</option>)}
        </select>
        <span className="pv-count">{cur + 1} / {slides.length}</span>
        <button type="button" className="pv-btn" onClick={() => go(cur + 1)} disabled={cur === slides.length - 1} aria-label="다음 슬라이드">→</button>
        {canFull && <button type="button" className="pv-btn" onClick={toggleFull} title="전체 화면 (F)">⛶ <span className="hide-sm">전체 화면</span></button>}
        <div className="pv-progress" aria-hidden><i style={{ width: `${((cur + 1) / slides.length) * 100}%` }} /></div>
      </footer>
    </div>
  );
}
