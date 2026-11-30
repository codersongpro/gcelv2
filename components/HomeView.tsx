"use client";

import Link from "next/link";
import { CARDS, TOOLS, cardById } from "@/content/cards";
import { CHAPTERS } from "@/content/chapters";
import { DOMAINS, QUESTIONS, type Domain } from "@/content/questions";
import { SITE } from "@/lib/site";
import { useStore } from "@/lib/store";
import { HeroArt } from "./Deco";
import Maker from "./Maker";
import NameEditor from "./NameEditor";

const SCHEDULE = [
  ["09:00–09:20", "오리엔테이션: Level 2 시험 구조(객관식 + 실습 시험), 실습 환경 사용법, 주인공 정하기"],
  ["09:20–10:20", "01. 5학년 거꾸로 교실 열기 (클래스룸 · 실습 A)"],
  ["10:30–11:20", "02. 하이브리드 커뮤니티 박람회 준비 (Calendar · Meet · 실습 B)"],
  ["11:20–12:20", "03. 새 동료 맞이 오리엔테이션 슬라이드 (Slides · 실습 C)"],
  ["13:20–14:10", "04. 문서·데이터·사이트로 배움 나누기 (Docs · Sheets · Sites)"],
  ["14:10–15:00", "최종 모의고사(25문항), 오답 리뷰, 실제 시험 응시 안내"],
];

// 실습 시험 안내(Google Skills 실습 페이지의 공통 안내를 요약)
const LAB_GUIDE = [
  ["시크릿 창에서 시작", "개인 계정과 섞이지 않게 실습 링크를 시크릿 창으로 엽니다. 시크릿 창을 못 쓰면 부록의 원격 브라우저(Guacamole)를 씁니다."],
  ["임시 계정으로 로그인", "'실습 설정 및 액세스' 패널의 사용자 이름과 비밀번호를 복사해 로그인합니다. 내 학교 계정이 아닙니다."],
  ["시간 제한 · 일시중지 없음", "시작을 누르면 타이머가 돌고 멈출 수 없습니다. 완료한 작업 비율로 점수가 매겨집니다."],
  ["안내 없이 스스로", "단계별 설명 없이 시나리오와 작업만 주어집니다. 이 코스의 '시험 지시'가 그 형식입니다."],
  ["코드 형식 값은 복사", "회색 코드 글자(예: Flipped Class)는 직접 치지 말고 복사·붙여 넣기로 오타를 막습니다."],
  ["내 진행 상황 확인하기", "작업을 마칠 때마다 눌러 ✓(통과)·✕(실패)를 확인하고, 실패하면 다시 고칩니다. 끝나면 종료 → 실습 종료."],
];


export default function HomeView() {
  const { state, name } = useStore();

  const domainCount = (d: Domain) => QUESTIONS.filter((q) => q.domain === d).length;

  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <div>
            <p className="kicker">Google Certified Educator · Level 2</p>
            <h1>구글 인증 교육자 <span style={{ whiteSpace: "nowrap" }}>Level 2</span> 부트캠프</h1>
            <p className="lead">
              <strong>{name} 선생님, 학년 리더가 되다</strong>를 따라가며 실제 실습 시험(클래스룸·Calendar·Slides)의
              작업 1~5를 그대로 연습하고, 같은 기능이 나오는 객관식 문제를 바로 풀어 봅니다.
            </p>
            <div className="cta">
              <Link className="btn" href="/ch/1">01장부터 시작하기 →</Link>
              <Link className="btn ghost" href="/exam">모의고사 바로 보기</Link>
            </div>
            <div className="rail" aria-hidden style={{ maxWidth: 420 }}><span /><span /><span /><span /></div>
            <p className="small muted">{CHAPTERS.length}개 장 · 실습 시험 3종(작업 15개) · 실습 카드 {CARDS.length}장 · 시험 문항 {QUESTIONS.length}개 · 최종 모의고사</p>
          </div>
          <HeroArt />
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head"><span className="step-no">READY</span><h2>시작하기 전에</h2></div>
        <div className="grid two">
          <div className="card" style={{ padding: 24 }}>
            <h3 style={{ fontSize: 19 }}>이야기 주인공 정하기</h3>
            <p className="muted small" style={{ marginTop: 6 }}>
              모든 장의 상황 이야기에 이 이름이 나옵니다. 내 이름을 넣으면 내 이야기처럼 읽힙니다.
              처음 접속할 때 정한 이름은 아래 버튼으로 언제든 다시 바꿀 수 있고, 이 브라우저에만 저장됩니다.
            </p>
            <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
              <span>지금 주인공:</span>
              <NameEditor />
            </div>
          </div>
          <div className="card" style={{ padding: 24 }}>
            <h3 style={{ fontSize: 19 }}>한 장은 이렇게 진행합니다</h3>
            <ol style={{ margin: "12px 0 0", paddingLeft: 20, display: "grid", gap: 8 }}>
              <li><strong>오늘의 상황</strong>: {name} 선생님이 겪는 학교 일상의 한 장면</li>
              <li><strong>실습 미션</strong>: 연습 파일 준비 → 실전처럼 풀기 → 점검</li>
              <li><strong>실습 카드</strong>: 시험 지시 그대로 → 복사할 값 → 막힐 때 풀이 펼치기</li>
              <li><strong>시험 문제</strong>: 방금 실습한 기능이 나오는 문항을 풀고 해설 확인</li>
            </ol>
            <p className="small muted" style={{ marginTop: 12 }}>진도와 답안은 이 브라우저에만 저장되며 서버로 전송되지 않습니다.</p>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head"><span className="step-no">EXAM</span><h2>문항을 5개 역량으로 묶어 보기</h2></div>
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }}>
          {(Object.keys(DOMAINS) as Domain[]).map((k) => {
            const d = DOMAINS[k];
            return (
              <div key={k} className="card" style={{ padding: 18 }}>
                <p style={{ fontSize: 30, fontWeight: 800, color: "#dadce0", lineHeight: 1 }}>{d.no}</p>
                <h3 style={{ fontSize: 18, marginTop: 6, color: d.color }}>{d.name}</h3>
                <p className="small muted" style={{ marginTop: 4 }}>{d.desc}</p>
                <p className="small" style={{ marginTop: 8, fontWeight: 700 }}>퀴즈 문항 {domainCount(k)}개</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head"><span className="step-no">LAB</span><h2>실습 시험은 이렇게 진행됩니다</h2></div>
        <div className="lab-guide">
          {LAB_GUIDE.map(([t, d], i) => (
            <div key={t} className="card"><h3>{i + 1}. {t}</h3><p>{d}</p></div>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head"><span className="step-no">MAP</span><h2>{name} 선생님, 학년 리더가 되다</h2></div>
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))" }}>
          {CHAPTERS.map((c) => {
            const total = c.missions.length + c.cards.length + c.questions.length;
            const done =
              c.missions.filter((_, i) => state.missions[`${c.id}-${i}`]).length +
              c.cards.filter((id) => state.cards[id]).length +
              c.questions.filter((n) => state.answers[n]).length;
            const pct = Math.round((done / total) * 100);
            return (
              <Link key={c.id} href={`/ch/${c.id}`} className="card ch-card" style={{ borderTop: `5px solid ${TOOLS[c.tools[0]].color}` }}>
                <div className="top">
                  <span className="num">{c.no}.</span>
                  <span className="small muted">{c.day}</span>
                </div>
                <h3>{c.title}</h3>
                <p className="small muted">{c.subtitle} · 실습 {c.cards.length} · 문항 {c.questions.length}</p>
                <p className="small" style={{ color: "#3c4043" }}>{c.cards.slice(0, 3).map((id) => cardById(id).title).join(", ")} …</p>
                <div className="bar" aria-label={`진도 ${pct}%`}><i style={{ width: `${pct}%` }} /></div>
              </Link>
            );
          })}
          <Link href="/exam" className="card ch-card" style={{ borderTop: "5px solid #EA4335" }}>
            <div className="top"><span className="num">FINAL</span><span className="small muted">학기 말</span></div>
            <h3>최종 모의고사</h3>
            <p className="small muted">{QUESTIONS.length}문항 · 연습 모드 / 실전 모드(제한 시간 {SITE.examMinutes}분)</p>
            <p className="small">{state.exam ? `최근 결과 ${state.exam.score}/${state.exam.total}` : "아직 응시 기록이 없습니다."}</p>
          </Link>
          <Link href="/finish" className="card ch-card" style={{ borderTop: "5px solid #34A853" }}>
            <div className="top"><span className="num">NEXT</span><span className="small muted">연수 이후</span></div>
            <h3>실제 시험 응시 안내</h3>
            <p className="small muted">공식 인증 사이트에서 Level 2 시험에 응시합니다.</p>
          </Link>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head"><span className="step-no">SLIDES</span><h2>발표 자료</h2></div>
        <div className="card" style={{ padding: 22, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 16, justifyContent: "space-between" }}>
          <div>
            <h3 style={{ fontSize: 18 }}>Level 2 부트캠프 발표 슬라이드 (PowerPoint, 56장)</h3>
            <p className="small muted" style={{ marginTop: 4 }}>장별 상황 · 실습 작업 1~5 · 문제와 정답 정리 · 발표자 노트 포함. Google Slides에서도 열 수 있습니다.</p>
          </div>
          <a className="btn" href="/downloads/gce-level2-slides.pptx" download>⬇ 슬라이드 내려받기</a>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head"><span className="step-no">SCHEDULE</span><h2>하루 집중 운영 시간표</h2></div>
        <div className="card table-wrap">
          <table className="table">
            <thead><tr><th style={{ width: 130 }}>시간</th><th>내용</th></tr></thead>
            <tbody>{SCHEDULE.map(([t, c]) => <tr key={t}><td style={{ whiteSpace: "nowrap", fontWeight: 700 }}>{t}</td><td>{c}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <Maker />
    </>
  );
}
