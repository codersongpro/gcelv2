"use client";

import { TOOLS, sourceLabel, type Card } from "@/content/cards";
import { useStore } from "@/lib/store";
import { CopyBlock, Rich } from "./Rich";

// 실습 카드: 시험 지시(그대로) → 복사할 값 → 풀이 단계(펼쳐 보기) → 완료 표시
// 실제 실습 시험에는 풀이 단계가 없으므로 먼저 지시만 보고 해 본 뒤 막힐 때 펼치게 한다.
export default function TaskCard({ card, index }: { card: Card; index: number }) {
  const { state, update } = useStore();
  const tool = TOOLS[card.tool];
  const done = !!state.cards[card.id];

  return (
    <article className={`card task${card.lab ? " lab" : ""}`} id={`card-${card.id}`}>
      <div className="task-head" style={{ background: tool.tint }}>
        <div className="task-chips">
          <span className="chip" style={{ background: "#fff", color: tool.color }}>{tool.name} · 실습 {index}</span>
          <span className={`chip src${card.lab ? " official" : ""}`}>{sourceLabel(card)}</span>
        </div>
        <h3 style={{ marginTop: 10 }}>{card.task ? `작업 ${card.task}. ` : ""}{card.title}</h3>
        {card.en && <p className="en">{card.en}</p>}
      </div>
      <div className="task-body" style={{ paddingTop: 16 }}>
        <div className="brief">
          <p className="brief-label">{card.lab ? "시험 지시" : "연습 목표"}</p>
          <p>{card.brief}</p>
          <ul>{card.goals.map((g, i) => <li key={i}><Rich text={g} /></li>)}</ul>
        </div>
        {card.copy && (
          <div className="copies">
            <p className="brief-label">복사해서 붙여 넣을 값</p>
            {card.copy.map((v) => <CopyBlock key={v} value={v} />)}
          </div>
        )}
        <details className="solve" open={!card.lab}>
          <summary>{card.lab ? "풀이 단계 펼쳐 보기 (먼저 혼자 해 보세요)" : "따라 하기"}</summary>
          <ol>{card.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
        </details>
        {card.note && <p className="task-note">💡 {card.note}</p>}
      </div>
      <div className="task-foot">
        <span className="small muted">{card.check ? `진행 상황 확인: ${card.check}` : "객관식 대비 연습"}</span>
        <button
          type="button"
          className="done-btn"
          aria-pressed={done}
          onClick={() => update((s) => ({ ...s, cards: { ...s.cards, [card.id]: !done } }))}
        >
          {done ? "✓ 실습 완료" : "실습 완료 표시"}
        </button>
      </div>
    </article>
  );
}
