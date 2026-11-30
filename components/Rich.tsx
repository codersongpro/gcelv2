"use client";

import { useState } from "react";

// 문장 속 `백틱` 부분을 실습 안내처럼 코드 형식으로 보여 준다.
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`]+`)/g).map((part, i) =>
        part.startsWith("`") && part.endsWith("`") ? <code key={i} className="ic">{part.slice(1, -1)}</code> : part,
      )}
    </>
  );
}

// 실습에서 그대로 붙여 넣어야 하는 값. 오타를 막기 위해 복사 버튼을 둔다.
export function CopyBlock({ value }: { value: string }) {
  const [done, setDone] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setDone(true);
      setTimeout(() => setDone(false), 1500);
    } catch {
      /* 클립보드를 쓸 수 없는 환경에서는 직접 선택해 복사한다 */
    }
  }
  return (
    <div className="copy-row">
      <pre>{value}</pre>
      <button type="button" className="copy-btn" onClick={copy} aria-label={`${value} 복사`}>
        {done ? "✓ 복사됨" : "복사"}
      </button>
    </div>
  );
}
