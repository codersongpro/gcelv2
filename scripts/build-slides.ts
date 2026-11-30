// Level 2 부트캠프 발표 자료 생성기 (사이트 content/*.ts 데이터를 그대로 사용)
// 실행: npx tsx scripts/build-slides.ts public/downloads/gce-level2-slides.pptx
import pptxgen from "pptxgenjs";
import { CARDS, LABS, cardById, type Card } from "../content/cards";
import { questionByNo } from "../content/questions";
import { CHAPTERS } from "../content/chapters";

const OUT = process.argv[2] ?? "deck.pptx";
const FONT = "맑은 고딕";
const MONO = "Courier New";
const K = { ink: "202124", ink2: "3C4043", muted: "5F6368", line: "DADCE0", soft: "F1F3F4",
  blue: "1A73E8", red: "EA4335", yellow: "FBBC04", green: "34A853", white: "FFFFFF",
  blueT: "E8F0FE", redT: "FCE8E6", yellowT: "FEF7E0", greenT: "E6F4EA", purpleT: "F3E8FD" };
const DOTS = [K.blue, K.red, K.yellow, K.green];
const MARKS = ["①", "②", "③", "④", "⑤"];

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.33 x 7.5
pres.title = "구글 인증 교육자 Level 2 부트캠프";
pres.author = "송동석 (Songpro / Dustin)";
pres.theme = { headFontFace: FONT, bodyFontFace: FONT };

// ── 레이아웃 ──
pres.defineSlideMaster({
  title: "DARK", background: { color: K.ink },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 2.0, w: 11.7, h: 1.8, fontFace: FONT, fontSize: 44, bold: true, color: K.white, valign: "bottom", align: "left" }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 3.95, w: 11.7, h: 1.6, fontFace: FONT, fontSize: 20, color: "DADCE0", valign: "top", align: "left" }, text: "" } },
  ],
});
pres.defineSlideMaster({
  title: "SECTION", background: { color: K.ink },
  objects: [
    { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 1.6, w: 4, h: 1.2, fontFace: FONT, fontSize: 60, bold: true, color: K.yellow }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 2.9, w: 11.7, h: 1.3, fontFace: FONT, fontSize: 40, bold: true, color: K.white, valign: "top", align: "left" }, text: "" } },
  ],
  slideNumber: { x: 12.3, y: 6.95, w: 0.6, h: 0.3, fontFace: FONT, fontSize: 10, color: "9AA0A6" },
});
pres.defineSlideMaster({
  title: "CONTENT", background: { color: K.white },
  objects: [
    { placeholder: { options: { name: "kicker", type: "body", x: 0.6, y: 0.3, w: 12.1, h: 0.4, fontFace: FONT, fontSize: 13, bold: true, color: K.blue, margin: 0 }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.68, w: 12.1, h: 0.8, fontFace: FONT, fontSize: 30, bold: true, color: K.ink, margin: 0, valign: "middle", align: "left" }, text: "" } },
    { text: { text: "구글 인증 교육자 Level 2 부트캠프", options: { x: 0.6, y: 7.0, w: 6, h: 0.3, fontFace: FONT, fontSize: 10, color: "9AA0A6", margin: 0 } } },
  ],
  slideNumber: { x: 12.3, y: 6.95, w: 0.6, h: 0.3, fontFace: FONT, fontSize: 10, color: "9AA0A6" },
});

type S = ReturnType<typeof pres.addSlide>;
let section = "오리엔테이션";
const sec = (t: string) => { section = t; pres.addSection({ title: t }); };
const content = (kicker: string, title: string, notes: string) => {
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: section });
  s.addText(kicker, { placeholder: "kicker" });
  s.addText(title, { placeholder: "title" });
  s.addNotes(notes);
  return s;
};
const tb = (s: S, text: any, o: any) => s.addText(text, { isTextBox: true, fontFace: FONT, color: K.ink2, valign: "top", ...o });
const box = (s: S, x: number, y: number, w: number, h: number, fill: string, line?: string) =>
  s.addShape(pres.ShapeType.roundRect, { x, y, w, h, rectRadius: 0.12, fill: { color: fill }, line: line ? { color: line, width: 1 } : { type: "none" } });
const dot = (s: S, x: number, y: number, d: number, label: string, color: string, fs = 16) => {
  s.addShape(pres.ShapeType.ellipse, { x, y, w: d, h: d, fill: { color }, line: { type: "none" } });
  tb(s, label, { x, y, w: d, h: d, align: "center", valign: "middle", bold: true, fontSize: fs, color: color === K.yellow ? K.ink : K.white, margin: 0 });
};
// `코드` 부분을 코드 글꼴 run으로
const runs = (t: string, base: any = {}) =>
  t.split(/(`[^`]+`)/g).filter(Boolean).map((p) =>
    p.startsWith("`") ? { text: p.slice(1, -1), options: { ...base, fontFace: MONO, bold: true, color: "B3261E" } } : { text: p, options: { ...base } });
const bullets = (items: string[], fs = 16) => items.flatMap((it, i) => {
  const r = runs(it, { fontSize: fs });
  r[0].options = { ...r[0].options, bullet: { indent: 18 }, paraSpaceAfter: 8 };
  if (i < items.length - 1) r[r.length - 1].options = { ...r[r.length - 1].options, breakLine: true };
  return r;
});
const table = (s: S, rows: string[][], o: { x: number; y: number; w: number; colW: number[]; fs?: number }) => {
  const fs = o.fs ?? 14;
  s.addTable(rows.map((r, i) => r.map((c) => ({
    text: c,
    options: i === 0
      ? { bold: true, color: K.white, fill: { color: K.ink }, fontSize: fs, fontFace: FONT }
      : { color: K.ink2, fill: { color: i % 2 ? K.white : "F8F9FA" }, fontSize: fs, fontFace: FONT },
  }))), { x: o.x, y: o.y, w: o.w, colW: o.colW, border: { type: "solid", pt: 0.75, color: K.line }, margin: [6, 8, 6, 8], valign: "middle" });
};
const divider = (no: string, title: string, sub: string, notes: string) => {
  const s = pres.addSlide({ masterName: "SECTION", sectionTitle: section });
  s.addText(no, { placeholder: "body" });
  s.addText(title, { placeholder: "title" });
  tb(s, sub, { x: 0.8, y: 4.3, w: 11.7, h: 0.6, fontSize: 18, color: "BDC1C6" });
  DOTS.forEach((c, i) => s.addShape(pres.ShapeType.ellipse, { x: 0.8 + i * 0.4, y: 5.3, w: 0.22, h: 0.22, fill: { color: c }, line: { type: "none" } }));
  s.addNotes(notes);
};

// 장면(이야기) 슬라이드
const story = (kicker: string, title: string, day: string, lines: string[], tint: string, notes: string) => {
  const s = content(kicker, title, notes);
  box(s, 0.6, 1.75, 3.6, 4.9, tint);
  tb(s, "🕘", { x: 0.9, y: 2.1, w: 1, h: 0.8, fontSize: 40 });
  tb(s, day, { x: 0.9, y: 3.0, w: 3.1, h: 1.2, fontSize: 22, bold: true, color: K.ink });
  tb(s, "송프로 선생님의 한 장면", { x: 0.9, y: 4.3, w: 3.1, h: 0.5, fontSize: 14, color: K.muted });
  lines.forEach((l, i) => {
    dot(s, 4.6, 1.95 + i * 1.55, 0.5, String(i + 1), DOTS[i % 4]);
    tb(s, l, { x: 5.3, y: 1.85 + i * 1.55, w: 7.4, h: 1.35, fontSize: 17, valign: "middle" });
  });
  return s;
};

// 실습 개요 슬라이드
const labOverview = (id: "A" | "B" | "C", kicker: string, notes: string) => {
  const lab = LABS[id];
  const s = content(kicker, lab.name, notes);
  box(s, 0.6, 1.75, 12.1, 1.15, K.soft);
  tb(s, [{ text: "시험 시나리오  ", options: { bold: true, color: K.ink } }, { text: lab.scenario }], { x: 0.85, y: 1.85, w: 11.6, h: 0.95, fontSize: 15, valign: "middle" });
  tb(s, "시험 목표", { x: 0.6, y: 3.15, w: 6, h: 0.4, fontSize: 18, bold: true, color: K.ink });
  lab.objectives.forEach((o, i) => {
    dot(s, 0.6, 3.7 + i * 0.6, 0.42, String(i + 1), DOTS[i % 4], 14);
    tb(s, o, { x: 1.15, y: 3.66 + i * 0.6, w: 5.6, h: 0.5, fontSize: 15, valign: "middle" });
  });
  box(s, 7.2, 3.15, 5.5, 3.5, K.blueT);
  tb(s, "📁 실습에 쓰는 Drive 파일", { x: 7.45, y: 3.3, w: 5, h: 0.45, fontSize: 17, bold: true, color: K.ink });
  tb(s, bullets(lab.files, 15), { x: 7.45, y: 3.85, w: 5.0, h: 1.7 });
  tb(s, "실제 시험에는 미리 준비되어 있음. 연습할 때는 내 Drive에 같은 이름으로 만들어 두기.", { x: 7.45, y: 5.6, w: 5.0, h: 0.9, fontSize: 13, color: K.muted });
  return s;
};

// 실습 작업 슬라이드: 시험 지시(왼쪽) · 풀이 단계(오른쪽) · 복사할 값(아래)
const task = (c: Card, notes: string, opt: { goals?: number[]; steps?: number[]; titleSuffix?: string; copy?: string[] } = {}) => {
  const goals = opt.goals ? opt.goals.map((i) => c.goals[i]) : c.goals;
  const steps = opt.steps ? opt.steps.map((i) => c.steps[i]) : c.steps;
  const copy = opt.copy ?? c.copy ?? [];
  const s = content(`실습 ${c.lab} · 작업 ${c.task}`, `${c.title}${opt.titleSuffix ?? ""}`, notes);
  const bottom = copy.length ? 5.55 : 6.65;
  box(s, 0.6, 1.75, 5.6, bottom - 1.75, K.soft);
  tb(s, "시험 지시", { x: 0.85, y: 1.9, w: 5.1, h: 0.35, fontSize: 13, bold: true, color: K.muted, margin: 0 });
  tb(s, bullets(goals, 15), { x: 0.85, y: 2.3, w: 5.1, h: bottom - 2.45 });
  tb(s, "풀이 단계", { x: 6.6, y: 1.9, w: 6, h: 0.35, fontSize: 13, bold: true, color: K.muted, margin: 0 });
  const gap = Math.min(0.78, (bottom - 2.35) / steps.length);
  steps.forEach((st, i) => {
    dot(s, 6.6, 2.4 + i * gap, 0.38, String((opt.steps ? opt.steps[i] : i) + 1), DOTS[i % 4], 13);
    tb(s, st, { x: 7.1, y: 2.33 + i * gap, w: 5.6, h: gap, fontSize: 14, margin: 0 });
  });
  if (copy.length) {
    tb(s, "복사해서 붙여 넣을 값", { x: 0.6, y: 5.75, w: 4, h: 0.35, fontSize: 13, bold: true, color: K.muted, margin: 0 });
    const w = (12.1 - (copy.length - 1) * 0.2) / copy.length;
    copy.forEach((v, i) => {
      box(s, 0.6 + i * (w + 0.2), 6.15, w, 0.65, K.white, K.line);
      tb(s, v.replace(/\n/g, " · "), { x: 0.75 + i * (w + 0.2), y: 6.15, w: w - 0.3, h: 0.65, fontSize: 13, fontFace: MONO, bold: true, color: "B3261E", valign: "middle", fit: "shrink" });
    });
  }
  return s;
};

// 실습 시간 슬라이드
const practice = (min: number, title: string, list: string[], notes: string) => {
  const s = content("실습 시간", title, notes);
  box(s, 0.6, 1.8, 4.2, 4.8, K.ink);
  tb(s, String(min), { x: 0.6, y: 2.3, w: 4.2, h: 2.2, fontSize: 120, bold: true, color: K.yellow, align: "center", valign: "middle" });
  tb(s, "분", { x: 0.6, y: 4.5, w: 4.2, h: 0.6, fontSize: 24, color: K.white, align: "center" });
  tb(s, "사이트 실습 카드로 진행", { x: 0.6, y: 5.3, w: 4.2, h: 0.5, fontSize: 14, color: "BDC1C6", align: "center" });
  list.forEach((l, i) => {
    box(s, 5.3, 1.8 + i * 1.2, 7.4, 1.0, i % 2 ? K.white : K.soft, K.line);
    dot(s, 5.5, 2.05 + i * 1.2, 0.5, "✓", DOTS[i % 4], 16);
    tb(s, l, { x: 6.2, y: 1.85 + i * 1.2, w: 6.3, h: 0.9, fontSize: 16, valign: "middle" });
  });
};

// 문제 슬라이드 (정답은 발표자 노트와 다음 정리 슬라이드)
const question = (no: number, kicker: string) => {
  const q = questionByNo(no);
  const multi = q.answer.length > 1;
  const s = content(kicker, `문항 ${no}. ${q.title}`,
    `정답: ${q.answer.map((i) => MARKS[i] + " " + q.options[i]).join(" / ")}\n해설: ${q.explain}\n진행: 30초 동안 고르게 한 뒤 손을 들어 답을 확인하고 정답을 공개합니다.`);
  box(s, 0.6, 1.75, 12.1, 1.55, K.soft);
  tb(s, q.stem + (multi ? "" : ""), { x: 0.85, y: 1.82, w: 11.6, h: 1.4, fontSize: q.stem.length > 160 ? 14 : 15, valign: "middle" });
  const n = q.options.length;
  const h = n > 4 ? 0.62 : 0.72;
  q.options.forEach((o, i) => {
    const y = 3.5 + i * (h + 0.1);
    box(s, 0.6, y, 12.1, h, K.white, K.line);
    tb(s, MARKS[i], { x: 0.75, y, w: 0.6, h, fontSize: 20, bold: true, color: K.blue, valign: "middle", margin: 0 });
    tb(s, o, { x: 1.35, y, w: 11.2, h, fontSize: 15, valign: "middle", margin: 0 });
  });
  if (multi) tb(s, `${q.answer.length}개 선택`, { x: 10.9, y: 0.3, w: 1.8, h: 0.4, fontSize: 13, bold: true, color: K.red, align: "right", margin: 0 });
};

// 정답 정리 표
const answers = (nos: number[], kicker: string, notes: string) => {
  const s = content(kicker, "정답 정리", notes);
  const rows = [["문항", "상황", "정답"], ...nos.map((n) => {
    const q = questionByNo(n);
    return [String(n), q.title, q.answer.map((i) => q.options[i]).join(" / ")];
  })];
  table(s, rows, { x: 0.6, y: 1.75, w: 12.1, colW: [0.9, 4.4, 6.8], fs: nos.length > 6 ? 12 : 14 });
};

// ═════════ 0. 오리엔테이션 ═════════
sec("오리엔테이션");
{
  const s = pres.addSlide({ masterName: "DARK", sectionTitle: section });
  s.addText("구글 인증 교육자 Level 2 부트캠프", { placeholder: "title" });
  s.addText("송프로 선생님, 학년 리더가 되다\n실습 시험 3종(클래스룸 · Calendar · Slides) + 퀴즈 A 25문항", { placeholder: "body" });
  DOTS.forEach((c, i) => s.addShape(pres.ShapeType.ellipse, { x: 0.8 + i * 0.45, y: 1.4, w: 0.28, h: 0.28, fill: { color: c }, line: { type: "none" } }));
  tb(s, "송동석 (Songpro / Dustin) · AI Product Builder · Educator · Data Analyst", { x: 0.8, y: 6.4, w: 11.7, h: 0.4, fontSize: 14, color: "9AA0A6" });
  s.addNotes("반갑습니다. 오늘은 구글 인증 교육자 Level 2 시험을 하루 동안 준비합니다. Level 2 실습 시험은 단계별 안내 없이 주어진 상황에서 혼자 작업을 끝내야 합니다. 그래서 오늘은 설명을 듣는 시간보다 직접 손으로 해 보는 시간이 깁니다.");
}
{
  const s = content("오리엔테이션", "오늘의 목표", "목표는 네 가지입니다. 특히 2번이 핵심입니다. 실제 실습 시험에는 단계별 안내가 없습니다. 시나리오와 작업 목록만 주어집니다. 오늘 연습도 같은 방식으로 합니다.");
  const items = [["실습 환경", "실습 시험의 진행 방식을 알고 당황하지 않기"], ["실습 3종", "클래스룸·Calendar·Slides 작업 1~5를 안내 없이 끝내기"], ["객관식", "퀴즈 A 25문항을 풀고 헷갈리는 기능 구별하기"], ["응시", "응시 전 점검을 마치고 실제 시험 신청하기"]];
  items.forEach(([h, b], i) => {
    const x = 0.6 + (i % 2) * 6.15, y = 1.8 + Math.floor(i / 2) * 2.45;
    box(s, x, y, 5.95, 2.25, [K.blueT, K.redT, K.yellowT, K.greenT][i]);
    dot(s, x + 0.3, y + 0.3, 0.7, String(i + 1), DOTS[i], 22);
    tb(s, h, { x: x + 1.2, y: y + 0.3, w: 4.5, h: 0.7, fontSize: 22, bold: true, color: K.ink, valign: "middle" });
    tb(s, b, { x: x + 0.3, y: y + 1.15, w: 5.4, h: 0.9, fontSize: 16 });
  });
}
{
  const s = content("오리엔테이션", "Level 2 시험은 두 부분으로 구성", "시험은 객관식과 실습 시험 두 부분입니다. 객관식은 상황형 문항이고, 2개를 고르는 문항도 나옵니다. 실습 시험은 시뮬레이션이 아니라 실제 Google 계정으로 조작합니다. 응시료나 시간 같은 세부 조건은 바뀔 수 있으니 응시 전에 공식 사이트에서 다시 확인하세요.");
  [["객관식", "상황 제시형 문항", ["알맞은 도구·기능·권한 고르기", "2개 선택 문항 포함", "오늘 퀴즈 A 25문항으로 연습"], K.blueT, K.blue],
   ["실습 시험", "실제 Workspace에서 직접 수행", ["시나리오와 작업 목록만 제공", "'내 진행 상황 확인하기'로 자동 채점", "오늘 실습 A·B·C 작업 1~5로 연습"], K.greenT, K.green]]
    .forEach(([h, sub, list, tint, col]: any, i) => {
      const x = 0.6 + i * 6.15;
      box(s, x, 1.8, 5.95, 4.2, tint);
      tb(s, h, { x: x + 0.35, y: 2.0, w: 5.2, h: 0.7, fontSize: 28, bold: true, color: col });
      tb(s, sub, { x: x + 0.35, y: 2.7, w: 5.2, h: 0.5, fontSize: 16, bold: true, color: K.ink });
      tb(s, bullets(list, 16), { x: x + 0.35, y: 3.35, w: 5.3, h: 2.4 });
    });
  tb(s, "두 부분을 모두 마치면 최종 결과 확인 · 응시료·시간·합격 기준은 공식 사이트에서 확인", { x: 0.6, y: 6.25, w: 12.1, h: 0.5, fontSize: 14, color: K.muted });
}
{
  const s = content("오리엔테이션", "실습 시험 진행 6단계", "실습 시험에서는 기능만큼 환경 설정도 챙겨야 합니다. 시크릿 창, 임시 계정, 시간 제한, 안내 없음, 코드 형식 값 복사, 진행 상황 확인과 종료까지 여섯 단계를 기억하세요.");
  const st = [["시크릿 창", "개인 계정과 섞이지 않게. 막혀 있으면 원격 브라우저(Guacamole)"], ["임시 계정", "'실습 설정 및 액세스' 패널의 사용자 이름·비밀번호로 로그인"], ["시간 제한", "시작하면 일시중지 불가. 완료한 작업 비율로 점수"], ["안내 없음", "시나리오와 작업 목록만 보고 스스로 수행"], ["값은 복사", "회색 코드 형식 값은 직접 치지 말고 복사·붙여 넣기"], ["확인 → 종료", "작업마다 '내 진행 상황 확인하기', 끝나면 종료 → 실습 종료"]];
  st.forEach(([h, b], i) => {
    const x = 0.6 + (i % 3) * 4.1, y = 1.8 + Math.floor(i / 3) * 2.45;
    box(s, x, y, 3.9, 2.25, K.white, K.line);
    dot(s, x + 0.25, y + 0.25, 0.6, String(i + 1), DOTS[i % 4], 18);
    tb(s, h, { x: x + 1.0, y: y + 0.25, w: 2.8, h: 0.6, fontSize: 19, bold: true, color: K.ink, valign: "middle" });
    tb(s, b, { x: x + 0.25, y: y + 1.0, w: 3.45, h: 1.15, fontSize: 14 });
  });
}
{
  const s = content("오리엔테이션", "채점은 '내 진행 상황 확인하기'로", "작업을 끝낼 때마다 버튼을 눌러 체크 표시를 확인합니다. 실패 표시가 나오면 안내를 다시 읽고 고친 뒤 다시 누릅니다. 이름 한 글자, 띄어쓰기 하나만 달라도 실패하니 값은 복사해서 붙여 넣습니다.");
  box(s, 0.6, 1.8, 5.9, 2.2, K.greenT);
  tb(s, "✓", { x: 0.9, y: 1.95, w: 1.4, h: 1.9, fontSize: 80, bold: true, color: K.green, valign: "middle" });
  tb(s, [{ text: "통과\n", options: { fontSize: 24, bold: true, color: K.ink } }, { text: "해당 작업 점수 획득", options: { fontSize: 16 } }], { x: 2.4, y: 2.1, w: 3.9, h: 1.6, valign: "middle" });
  box(s, 0.6, 4.2, 5.9, 2.2, K.redT);
  tb(s, "✕", { x: 0.9, y: 4.35, w: 1.4, h: 1.9, fontSize: 80, bold: true, color: K.red, valign: "middle" });
  tb(s, [{ text: "실패\n", options: { fontSize: 24, bold: true, color: K.ink } }, { text: "안내를 다시 확인하고 다시 시도", options: { fontSize: 16 } }], { x: 2.4, y: 4.5, w: 3.9, h: 1.6, valign: "middle" });
  tb(s, "코드 형식 값 예시", { x: 7.0, y: 1.8, w: 5.7, h: 0.45, fontSize: 16, bold: true, color: K.ink });
  ["Flipped Class", "Community Fair", "Welcome to Our Team"].forEach((v, i) => {
    box(s, 7.0, 2.4 + i * 0.85, 5.7, 0.65, K.soft, K.line);
    tb(s, v, { x: 7.2, y: 2.4 + i * 0.85, w: 4, h: 0.65, fontSize: 16, fontFace: MONO, bold: true, color: "B3261E", valign: "middle" });
    tb(s, "복사", { x: 11.6, y: 2.4 + i * 0.85, w: 1, h: 0.65, fontSize: 13, bold: true, color: K.blue, valign: "middle" });
  });
  tb(s, "대소문자·띄어쓰기까지 같아야 통과합니다.", { x: 7.0, y: 5.05, w: 5.7, h: 0.9, fontSize: 16, color: K.ink2 });
}
{
  const s = content("오리엔테이션", "오늘의 지도", "오늘은 송프로 선생님이 학년 부장이 되어 한 해를 보내는 이야기를 따라갑니다. 1~3장은 실제 실습 시험 세 가지를 그대로 연습하고, 4장은 객관식에 많이 나오는 Docs·Sheets·Sites 기능을 익힙니다.");
  table(s, [["장", "장면", "실습", "문항"],
    ...CHAPTERS.map((c) => [c.no, c.title, c.lab ? LABS[c.lab].name : "Docs·Sheets·Sites 기능 연습", c.questions.join(", ")]),
    ["FINAL", "최종 모의고사", "—", "25문항"]], { x: 0.6, y: 1.8, w: 12.1, colW: [1.0, 4.4, 3.9, 2.8], fs: 15 });
}
{
  const s = content("오리엔테이션", "한 장은 이렇게 진행", "사이트의 실습 카드는 풀이 단계를 접어 두었습니다. 먼저 시험 지시만 보고 해 보고, 막혔을 때만 펼칩니다. 두 번째 연습에서는 펼치지 않고 60분 타이머를 맞춰 해 봅니다.");
  const st = [["오늘의 상황", "학교 일상의 한 장면"], ["실습 미션", "준비 → 실전 → 점검"], ["실습 카드", "시험 지시 → 복사할 값 → 풀이 펼치기"], ["시험 문제", "같은 기능의 객관식 풀고 해설 확인"]];
  st.forEach(([h, b], i) => {
    const x = 0.6 + i * 3.1;
    box(s, x, 2.3, 2.8, 3.3, [K.blueT, K.redT, K.yellowT, K.greenT][i]);
    dot(s, x + 1.0, 2.6, 0.8, String(i + 1), DOTS[i], 24);
    tb(s, h, { x: x + 0.15, y: 3.6, w: 2.5, h: 0.6, fontSize: 20, bold: true, color: K.ink, align: "center" });
    tb(s, b, { x: x + 0.2, y: 4.25, w: 2.4, h: 1.1, fontSize: 15, align: "center" });
    if (i < 3) tb(s, "→", { x: x + 2.78, y: 3.6, w: 0.35, h: 0.6, fontSize: 22, bold: true, color: K.muted, margin: 0 });
  });
}
{
  const s = content("오리엔테이션", "하루 운영 시간표", "점심 전에 실습 시험 세 가지를 모두 해 보고, 오후에는 객관식 집중과 모의고사로 마무리합니다.");
  table(s, [["시간", "내용"],
    ["09:00–09:20", "오리엔테이션: 시험 구조, 실습 환경"],
    ["09:20–10:20", "01. 5학년 거꾸로 교실 열기 (클래스룸 · 실습 A)"],
    ["10:30–11:20", "02. 하이브리드 커뮤니티 박람회 준비 (Calendar · Meet · 실습 B)"],
    ["11:20–12:20", "03. 새 동료 맞이 오리엔테이션 슬라이드 (Slides · 실습 C)"],
    ["13:20–14:10", "04. 문서·데이터·사이트로 배움 나누기 (Docs · Sheets · Sites)"],
    ["14:10–15:00", "최종 모의고사, 오답 리뷰, 응시 안내"]], { x: 0.6, y: 1.8, w: 12.1, colW: [2.2, 9.9], fs: 16 });
}

// ═════════ 01 클래스룸 ═════════
sec("01 클래스룸 · 실습 A");
divider("01", "5학년 거꾸로 교실 열기", "Google 클래스룸 · 실습 A 시험 · 문항 3, 15, 16, 21, 22, 23", "첫 번째 장은 학기 초 클래스룸 세팅입니다. 이 장면이 그대로 클래스룸 실습 A 시험입니다.");
story("01 · 오늘의 상황", "학기 초, 학년 공동 수업 세팅", "3월 첫째 주\n월요일",
  ["5학년 부장 송프로 선생님, 학년 공동 수업 'Flipped Class'를 클래스룸으로 운영", "동학년 교사는 공동 교사로, 학생은 명단 시트의 이메일로 한 번에 초대", "1·2학기 주제 분리, 첫 단원 과제·읽기 자료, 온라인 수업 공지까지 오늘 안에"],
  K.greenT, "연습 전에 내 Drive에 실습 파일 세 개를 같은 이름으로 만들어 두세요. 5th Grade List 시트, 5th Grade Poetic Devices 문서, 5th Grade Poetry: Unit 1 Reading List 문서입니다.");
labOverview("A", "01 · 실습 시험 개요", "실습 A의 목표는 다섯 가지이고, 작업마다 진행 상황을 확인합니다. 공식 제한 시간은 약 1시간입니다.");
task(cardById("a1-class"), "수업 이름은 복사해서 붙여 넣습니다. 대소문자와 띄어쓰기까지 같아야 통과합니다.");
task(cardById("a2-members"), "교사와 학생 칸이 바뀌지 않도록 시트의 목록 제목을 두 번 확인하세요. 여러 이메일은 셀을 한꺼번에 복사해 붙여 넣으면 한 번에 초대됩니다.");
task(cardById("a3-topics"), "주제는 수업 과제 탭의 만들기 메뉴에 있습니다. Term 1과 Term 2를 각각 만듭니다.");
task(cardById("a4-assignment"), "과제와 자료는 다른 메뉴입니다. 자료에는 점수와 기한이 없습니다. 과제는 예약이나 임시저장이 아니라 '할당'을 눌러야 채점됩니다.");
task(cardById("a5-announce"), "Meet 링크는 meet.google.com에서 '나중에 진행할 회의 만들기'로 링크를 복사해 붙여 넣으면 됩니다.");
practice(25, "실습 A 작업 1~5 직접 해 보기", ["내 Drive에 연습 파일 3개 만들기", "시험 지시만 보고 작업 1~5 끝까지", "막힐 때만 풀이 단계 펼치기", "과제(점수·기한)와 자료(점수 없음) 구별 확인"], "사이트 01장 실습 카드로 작업 1~5를 직접 해 봅니다. 시간이 남으면 추가 연습 카드(원본성 보고서, 성적 가져오기)를 켜 봅니다.");
{
  const s = content("01 · 추가 기능", "객관식에 나오는 클래스룸 기능", "실습 시험에는 없지만 객관식에 나오는 기능입니다. 원본성 보고서, 연습 세트의 추가 도움말, 퀴즈 과제의 성적 가져오기, 거꾸로 교실용 Forms 동영상입니다.");
  const it = [["원본성 보고서", "학생이 제출 전에 인용 누락을 스스로 확인", "문항 3"], ["추가 도움말", "연습 세트 문항에 참고 자료 최대 10개", "문항 15"], ["성적 가져오기", "퀴즈 과제 점수를 성적 탭으로 바로", "문항 23"], ["Forms + 동영상", "영상 보고 바로 답하는 거꾸로 교실", "문항 21"]];
  it.forEach(([h, b, t], i) => {
    const x = 0.6 + (i % 2) * 6.15, y = 1.8 + Math.floor(i / 2) * 2.45;
    box(s, x, y, 5.95, 2.25, K.white, K.line);
    dot(s, x + 0.3, y + 0.35, 0.65, ["✎", "?", "%", "▶"][i], DOTS[i], 18);
    tb(s, h, { x: x + 1.15, y: y + 0.3, w: 3.4, h: 0.7, fontSize: 20, bold: true, color: K.ink, valign: "middle" });
    tb(s, t, { x: x + 4.5, y: y + 0.3, w: 1.2, h: 0.7, fontSize: 13, bold: true, color: K.muted, align: "right", valign: "middle" });
    tb(s, b, { x: x + 0.3, y: y + 1.2, w: 5.4, h: 0.85, fontSize: 16 });
  });
}
question(22, "01 · 문제 풀어 보기");
answers([16, 3, 15, 23, 21, 22], "01 · 시험 문제", "22번이 함정입니다. 비공개 댓글은 글자이고, 회의 초대는 실시간입니다. 기본 기능에 없는 음성 피드백은 부가기능으로 해결합니다. 21번은 보안·관리 설정 보기를 지우고, 학생이 탐색하는 학습 경험만 고릅니다.");

// ═════════ 02 Calendar ═════════
sec("02 Calendar · 실습 B");
divider("02", "하이브리드 커뮤니티 박람회 준비", "Google Calendar · Meet · 실습 B 시험 · 문항 1, 10, 13, 17, 25", "두 번째 장면은 Calendar 실습 시험입니다. 일정 하나 안에서 작업 1~5를 모두 처리하고, 마지막에 한 번 진행 상황을 확인합니다.");
story("02 · 오늘의 상황", "현장과 온라인을 함께 여는 행사", "4월 둘째 주\n수요일",
  ["행사 담당 송프로 선생님, 다음 주 금요일 하이브리드 커뮤니티 박람회 준비", "현장 참석과 온라인 시청을 모두 지원해야 함", "초대 명단은 시트로 받았고, 참석자끼리 명단 노출은 금지"],
  K.blueT, "연습용으로 Community Fair Agenda 문서와 Community Fair Invite List 시트를 준비하세요.");
labOverview("B", "02 · 실습 시험 개요", "실습 B는 작업 1~5를 하나의 일정에서 끝낸 뒤 마지막에 한 번 '내 진행 상황 확인하기'를 누릅니다.");
task(cardById("b1-event"), "옵션 더보기로 상세 화면을 열어야 첨부 아이콘이 보입니다. 저장은 작업 5까지 끝낸 뒤 해도 됩니다.");
task(cardById("b2-stream"), "라이브 스트리밍 메뉴는 상위 버전 계정에서만 보입니다. 개인 계정에서 메뉴가 없으면 위치만 기억해 두세요.");
{
  const b3 = cardById("b3-location"), b4 = cardById("b4-reminder");
  const s = content("실습 B · 작업 3 · 4", "위치 추가와 개인 알림 설정", "작업 4에서 알림 방식을 '알림'이 아니라 '이메일'로 바꿔야 합니다.");
  [b3, b4].forEach((c, i) => {
    const x = 0.6 + i * 6.15;
    box(s, x, 1.8, 5.95, 4.85, i ? K.yellowT : K.greenT);
    tb(s, `작업 ${c.task}. ${c.title}`, { x: x + 0.3, y: 1.95, w: 5.4, h: 0.6, fontSize: 20, bold: true, color: K.ink });
    tb(s, bullets(c.goals, 15), { x: x + 0.3, y: 2.6, w: 5.4, h: 1.3 });
    tb(s, "풀이", { x: x + 0.3, y: 3.95, w: 5.4, h: 0.35, fontSize: 13, bold: true, color: K.muted, margin: 0 });
    c.steps.forEach((st, j) => {
      dot(s, x + 0.3, 4.4 + j * 0.7, 0.36, String(j + 1), DOTS[j], 12);
      tb(s, st, { x: x + 0.8, y: 4.33 + j * 0.7, w: 4.9, h: 0.7, fontSize: 14, margin: 0 });
    });
  });
}
task(cardById("b5-guests"), "게스트 권한 두 가지(다른 사용자 초대, 참석자 명단 보기)를 끄는 것을 자주 놓칩니다. 저장 후 초대 이메일 보내기를 고릅니다.");
practice(20, "실습 B 일정 하나 완성하기", ["Agenda 문서와 Invite List 시트 준비", "작업 1~5를 한 일정 안에서 처리", "저장 후 다시 열어 위치·알림·권한 점검", "약속 일정 예약 페이지 링크 복사해 보기"], "사이트 02장 실습 카드로 일정 하나를 완성합니다.");
{
  const s = content("02 · 추가 기능", "약속 일정과 시간 찾기, 무엇이 다를까", "13번 문항은 두 기능을 구별해야 합니다. 시간 찾기는 상대의 캘린더를 볼 수 있는 조직 안의 사람에게 맞고, 외부 보호자가 직접 고르게 하려면 약속 일정 링크를 보냅니다.");
  [["약속 일정", "Appointment schedules", ["내 빈 시간만 예약 페이지에 표시", "보호자가 링크로 직접 시간 선택", "외부 사람과의 상담에 적합"], K.greenT, K.green, "정답 (문항 13)"],
   ["시간 찾기", "Find a time", ["참석자 캘린더를 겹쳐 빈 시간 찾기", "상대 캘린더를 볼 수 있어야 함", "조직 안 회의 잡기에 적합"], K.soft, K.muted, "오답 보기"]]
    .forEach(([h, en, list, tint, col, tag]: any, i) => {
      const x = 0.6 + i * 6.15;
      box(s, x, 1.8, 5.95, 4.85, tint);
      tb(s, tag, { x: x + 0.3, y: 1.95, w: 5.4, h: 0.4, fontSize: 13, bold: true, color: col });
      tb(s, h, { x: x + 0.3, y: 2.35, w: 5.4, h: 0.7, fontSize: 28, bold: true, color: K.ink });
      tb(s, en, { x: x + 0.3, y: 3.05, w: 5.4, h: 0.4, fontSize: 14, color: K.muted });
      tb(s, bullets(list, 17), { x: x + 0.3, y: 3.65, w: 5.4, h: 2.6 });
    });
}
question(13, "02 · 문제 풀어 보기");
answers([1, 17, 13, 10, 25], "02 · 시험 문제", "25번에서 비밀 모드는 받는 사람의 전달을 막는 기능이지 위임이 아닙니다. 메일 위임은 Gmail 설정의 계정 탭에 있는 '계정에 액세스 권한 부여'입니다.");

// ═════════ 03 Slides ═════════
sec("03 Slides · 실습 C");
divider("03", "새 동료 맞이 오리엔테이션 슬라이드", "Google Slides · 실습 C 시험 · 문항 4, 5, 12, 20, 24", "세 번째 장면은 Slides 실습 시험입니다.");
story("03 · 오늘의 상황", "팀이 함께 만드는 환영 자료", "8월 마지막 주\n금요일",
  ["2학기에 새 선생님 세 분 합류, 'Welcome to Our Team' 자료를 팀이 함께 제작", "자기소개는 각자, 일정·현장 체험학습 등 주제는 나눠 맡기", "환영 영상을 넣고, 교감 선생님께는 검토만 요청"],
  K.yellowT, "연습용으로 handclap.png 이미지와 Meet Our Amazing New Teachers.mp4 동영상을 Drive에 올려 두세요. 동영상은 아무 영상이나 이름만 바꿔도 됩니다.");
labOverview("C", "03 · 실습 시험 개요", "실습 C는 작업마다 진행 상황을 확인합니다. 작업 2에서 할 일이 가장 많습니다.");
task(cardById("c1-title"), "파일 이름과 첫 슬라이드 제목, 두 곳 모두 같은 문구여야 합니다.");
task(cardById("c2-template"), "교사 정보는 반드시 슬라이드에 직접 입력합니다. 테마 만들기 도구로 넣으면 채점이 실패할 수 있다고 시험 안내에 적혀 있습니다.",
  { goals: [0, 1, 2], steps: [0, 1, 2], titleSuffix: " (1/2)", copy: ["Teacher 1", "Teacher 2", "Teacher 3", "Name · Room # · Office Phone Number · Email Address · Favorite Quote"] });
{
  const c = cardById("c2-template");
  const s = content("실습 C · 작업 2", `${c.title} (2/2)`, "Image Placeholder 레이아웃은 테마 만들기 도구 안에서 만들어야 합니다. '내용은 슬라이드에, 틀은 테마에'로 기억하세요.");
  [["슬라이드에 직접", "내용", ["Teacher 1~3 제목", "Name · Room # 등 다섯 항목", "테마 도구로 넣으면 채점 실패 가능"], K.blueT, K.blue],
   ["테마 만들기 도구에서", "틀(레이아웃)", ["레이아웃 이름: Image Placeholder", "삽입 → 자리표시자 → 이미지 자리표시자", "닫은 뒤 새 슬라이드에 레이아웃 적용"], K.yellowT, "B06000"]]
    .forEach(([h, tag, list, tint, col]: any, i) => {
      const x = 0.6 + i * 6.15;
      box(s, x, 1.8, 5.95, 3.4, tint);
      tb(s, tag, { x: x + 0.3, y: 1.95, w: 5.4, h: 0.4, fontSize: 14, bold: true, color: col });
      tb(s, h, { x: x + 0.3, y: 2.35, w: 5.4, h: 0.65, fontSize: 24, bold: true, color: K.ink });
      tb(s, bullets(list, 16), { x: x + 0.3, y: 3.1, w: 5.4, h: 2.0 });
    });
  tb(s, "풀이", { x: 0.6, y: 5.4, w: 2, h: 0.35, fontSize: 13, bold: true, color: K.muted, margin: 0 });
  tb(s, c.steps.slice(3).map((st, i) => `${i + 4}. ${st}`).join("\n"), { x: 0.6, y: 5.75, w: 12.1, h: 1.15, fontSize: 13, paraSpaceAfter: 2, fit: "shrink" });
}
{
  const c = cardById("c3-assign");
  const s = content("실습 C · 작업 3", c.title, "댓글에서 @ 뒤에 이메일을 넣으면 아래에 '할당' 체크박스가 생깁니다. 이걸 켜야 할당입니다. 일정은 한국어판 안내 기준이며, 영어로 응시하면 영문 제목일 수 있으니 실습 화면 표기를 그대로 복사합니다.");
  table(s, [["슬라이드 제목", "담당"], ["일정", "Teacher 1"], ["Classroom Expectations", "Teacher 1"], ["Field Trips", "Teacher 2"], ["Academic Support", "Teacher 2"], ["Important Documents", "Teacher 3"]], { x: 0.6, y: 1.8, w: 5.6, colW: [3.6, 2.0], fs: 15 });
  tb(s, "풀이 단계", { x: 6.6, y: 1.8, w: 6, h: 0.35, fontSize: 13, bold: true, color: K.muted, margin: 0 });
  c.steps.forEach((st, i) => {
    dot(s, 6.6, 2.3 + i * 0.85, 0.4, String(i + 1), DOTS[i % 4], 13);
    tb(s, st, { x: 7.1, y: 2.23 + i * 0.85, w: 5.6, h: 0.85, fontSize: 15, margin: 0 });
  });
}
{
  const c4 = cardById("c4-video"), c5 = cardById("c5-leader");
  const s = content("실습 C · 작업 4 · 5", "동영상 삽입과 교육 리더 공유", "작업 2의 편집자와 작업 5의 댓글 작성자, 권한이 다르다는 점도 객관식과 연결됩니다.");
  [c4, c5].forEach((c, i) => {
    const x = 0.6 + i * 6.15;
    box(s, x, 1.8, 5.95, 4.85, i ? K.purpleT : K.redT);
    tb(s, `작업 ${c.task}. ${c.title}`, { x: x + 0.3, y: 1.95, w: 5.4, h: 0.6, fontSize: 20, bold: true, color: K.ink });
    tb(s, bullets(c.goals, 15), { x: x + 0.3, y: 2.6, w: 5.4, h: 1.3 });
    tb(s, "풀이", { x: x + 0.3, y: 3.95, w: 5.4, h: 0.35, fontSize: 13, bold: true, color: K.muted, margin: 0 });
    c.steps.forEach((st, j) => {
      dot(s, x + 0.3, 4.4 + j * 0.72, 0.36, String(j + 1), DOTS[j], 12);
      tb(s, st, { x: x + 0.8, y: 4.33 + j * 0.72, w: 4.9, h: 0.72, fontSize: 14, margin: 0 });
    });
  });
}
practice(25, "실습 C 작업 1~5 직접 해 보기", ["handclap.png와 동영상 파일 준비", "짝을 Teacher 1~3 역할로 초대", "내용은 슬라이드, 틀은 테마 만들기 도구", "편집자와 댓글 작성자 권한 비교"], "사이트 03장 실습 카드로 작업 1~5를 진행합니다.");
{
  const s = content("03 · 추가 기능", "슬라이드 링크와 링크 공유", "20번 플래시 카드와 4번 리소스 연결은 모두 링크 기능입니다. 12번에서 화면 상단 URL 공유가 매력적인 오답입니다. 링크 공유를 켜지 않으면 받은 사람은 액세스 요청 화면만 봅니다.");
  [["슬라이드끼리 링크", "문항 4 · 20", ["텍스트·도형 선택 → 삽입 → 링크(Ctrl+K)", "또는 오른쪽 클릭 → 링크", "'이 프레젠테이션의 슬라이드'에서 대상 선택"], K.yellowT],
   ["링크 공유", "문항 12", ["공유 → 일반 액세스를 '제한됨'에서 변경", "권한(뷰어·댓글 작성자·편집자) 선택", "'링크 복사' 후 전달"], K.blueT],
   ["Docs·Slides에서 Meet", "문항 24", ["오른쪽 위 Meet 아이콘", "문서를 연 채 회의 참여", "Slides는 '이 탭 발표'로 바로 공유"], K.greenT]]
    .forEach(([h, t, list, tint]: any, i) => {
      const x = 0.6 + i * 4.1;
      box(s, x, 1.8, 3.9, 4.85, tint);
      tb(s, t, { x: x + 0.25, y: 1.95, w: 3.4, h: 0.4, fontSize: 13, bold: true, color: K.muted });
      tb(s, h, { x: x + 0.25, y: 2.35, w: 3.4, h: 0.65, fontSize: 21, bold: true, color: K.ink });
      tb(s, bullets(list, 15), { x: x + 0.25, y: 3.15, w: 3.45, h: 3.2 });
    });
}
question(12, "03 · 문제 풀어 보기");
answers([5, 4, 20, 12, 24], "03 · 시험 문제", "24번은 조건이 'Meet과 통합'이므로 Meet을 쓰지 않는 보기는 모두 지웁니다.");

// ═════════ 04 Docs · Sheets · Sites ═════════
sec("04 Docs · Sheets · Sites");
divider("04", "문서·데이터·사이트로 배움 나누기", "Docs · Sheets · Sites · 문항 2, 6, 7, 8, 9, 11, 14, 18, 19", "마지막 장은 실습 시험은 없지만 객관식이 가장 많이 몰려 있는 영역입니다. 아홉 문항이 이 장에 있습니다.");
story("04 · 오늘의 상황", "2학기 프로젝트 학습이 한창", "11월 셋째 주\n화요일",
  ["모둠 안건 문서 · 설문 분석 시트 · 결과물 사이트를 함께 운영", "다국어 공지, 목차 있는 역할극 대본, 색이 바뀌는 진도표가 필요", "학생 포트폴리오 사이트를 대학에 제출하고 싶다는 질문"],
  K.purpleT, "기능 이름을 정확히 아는 것이 이 장의 목표입니다.");
{
  const s = content("04 · Docs", "Docs 핵심 기능 4가지", "목차는 글자를 크게 만든다고 생기지 않습니다. 제목 1, 제목 2 단락 스타일을 적용한 줄만 목차에 잡힙니다. 문서 번역은 원본을 그대로 두고 번역된 새 사본을 만듭니다.");
  const it = [["담당자 + 마감일 배정", "스마트 칩: 사람 및 날짜", "@ 입력 · 체크리스트 할당", 6], ["같은 오류 일괄 수정", "찾기 및 바꾸기", "수정 메뉴 · Ctrl+H", 8], ["여러 언어 공지", "문서 번역", "도구 → 문서 번역", 9], ["목차로 바로 이동", "단락 스타일 → 목차", "제목 1·2 적용 후 삽입 → 목차", 11]];
  it.forEach(([need, fn, where, no], i) => {
    const x = 0.6 + (i % 2) * 6.15, y = 1.8 + Math.floor(i / 2) * 2.45;
    box(s, x, y, 5.95, 2.25, K.white, K.line);
    dot(s, x + 0.3, y + 0.3, 0.6, String(i + 1), DOTS[i], 18);
    tb(s, need as string, { x: x + 1.1, y: y + 0.3, w: 3.6, h: 0.6, fontSize: 15, color: K.muted, valign: "middle" });
    tb(s, `문항 ${no}`, { x: x + 4.6, y: y + 0.3, w: 1.1, h: 0.6, fontSize: 12, bold: true, color: K.muted, align: "right", valign: "middle" });
    tb(s, fn as string, { x: x + 0.3, y: y + 1.0, w: 5.4, h: 0.6, fontSize: 22, bold: true, color: K.ink });
    tb(s, where as string, { x: x + 0.3, y: y + 1.6, w: 5.4, h: 0.5, fontSize: 14 });
  });
}
{
  const s = content("04 · Sheets", "Sheets: 색으로 보고, 개수로 세기", "7번은 조건에 따라 셀 모양을 바꾸는 조건부 서식, 19번은 피벗 테이블과 열 통계 두 개를 고릅니다. 데이터 정리는 중복과 공백을 다듬는 기능이라 개수를 세지 않습니다.");
  box(s, 0.6, 1.8, 5.95, 4.85, K.greenT);
  tb(s, "문항 7", { x: 0.9, y: 1.95, w: 5, h: 0.4, fontSize: 13, bold: true, color: K.green });
  tb(s, "조건부 서식", { x: 0.9, y: 2.35, w: 5.4, h: 0.7, fontSize: 28, bold: true, color: K.ink });
  tb(s, "서식 → 조건부 서식 → 규칙(예: 60 미만이면 빨간 채우기)", { x: 0.9, y: 3.1, w: 5.4, h: 0.8, fontSize: 15 });
  const sc = [["민준", "92", K.greenT], ["서연", "74", K.white], ["지호", "55", K.redT]];
  sc.forEach(([n, v, f], i) => {
    s.addShape(pres.ShapeType.rect, { x: 0.9, y: 4.1 + i * 0.6, w: 2.6, h: 0.55, fill: { color: K.white }, line: { color: K.line, width: 1 } });
    s.addShape(pres.ShapeType.rect, { x: 3.5, y: 4.1 + i * 0.6, w: 1.6, h: 0.55, fill: { color: f }, line: { color: K.line, width: 1 } });
    tb(s, n, { x: 1.0, y: 4.1 + i * 0.6, w: 2.4, h: 0.55, fontSize: 14, valign: "middle" });
    tb(s, v, { x: 3.6, y: 4.1 + i * 0.6, w: 1.4, h: 0.55, fontSize: 14, bold: true, valign: "middle", align: "right" });
  });
  box(s, 6.75, 1.8, 5.95, 4.85, K.blueT);
  tb(s, "문항 19 · 2개 선택", { x: 7.05, y: 1.95, w: 5, h: 0.4, fontSize: 13, bold: true, color: K.blue });
  tb(s, "피벗 테이블 + 열 통계", { x: 7.05, y: 2.35, w: 5.4, h: 0.7, fontSize: 28, bold: true, color: K.ink });
  s.addChart(pres.ChartType.bar, [{ name: "표 수", labels: ["빨강", "파랑", "노랑", "초록"], values: [7, 9, 4, 6] }], {
    x: 7.05, y: 3.15, w: 5.4, h: 3.3, barDir: "bar", chartColors: [K.blue], showValue: true, dataLabelPosition: "outEnd",
    showLegend: false, showTitle: true, title: "좋아하는 색 투표 수(예시)", titleFontSize: 12, titleFontFace: "+mn-lt",
    catAxisLabelFontFace: "+mn-lt", valAxisLabelFontFace: "+mn-lt", dataLabelFontFace: "+mn-lt", catAxisLabelFontSize: 12, valAxisHidden: true,
    valGridLine: { style: "none" }, catGridLine: { style: "none" }, catAxisLabelColor: K.ink2, dataLabelColor: K.ink2, dataLabelFontSize: 12,
  });
}
{
  const s = content("04 · Sites", "사이트를 누가 볼 수 있을까", "18번 포트폴리오 문제는 사이트와 삽입한 문서를 모두 열어야 합니다. 사이트가 공개여도 문서가 제한되어 있으면 외부 사람은 내용을 볼 수 없습니다. 2번은 공개 범위를 게시 메뉴에서 정한다는 문제입니다.");
  tb(s, "대학(외부)에서 포트폴리오를 볼 수 있는가? · 문항 18", { x: 0.6, y: 1.75, w: 8, h: 0.45, fontSize: 16, bold: true, color: K.ink });
  tb(s, "문서: 제한됨", { x: 2.6, y: 2.25, w: 2.9, h: 0.4, fontSize: 14, bold: true, align: "center", color: K.muted });
  tb(s, "문서: 웹에 게시", { x: 5.6, y: 2.25, w: 2.9, h: 0.4, fontSize: 14, bold: true, align: "center", color: K.muted });
  tb(s, "사이트:\n제한됨", { x: 0.6, y: 2.75, w: 1.9, h: 1.7, fontSize: 14, bold: true, valign: "middle", color: K.muted });
  tb(s, "사이트:\n공개", { x: 0.6, y: 4.6, w: 1.9, h: 1.7, fontSize: 14, bold: true, valign: "middle", color: K.muted });
  [[0, 0, "✕"], [1, 0, "✕"], [0, 1, "✕ 문서 안 보임"], [1, 1, "✓ 정답"]].forEach(([c, r, t]: any) => {
    const ok = c === 1 && r === 1;
    box(s, 2.6 + c * 3.0, 2.75 + r * 1.85, 2.9, 1.7, ok ? K.greenT : K.soft);
    tb(s, t, { x: 2.6 + c * 3.0, y: 2.75 + r * 1.85, w: 2.9, h: 1.7, fontSize: ok ? 22 : 16, bold: true, align: "center", valign: "middle", color: ok ? K.green : K.muted });
  });
  box(s, 8.9, 1.75, 3.8, 4.9, K.purpleT);
  tb(s, "문항 2 · 14", { x: 9.15, y: 1.9, w: 3.3, h: 0.4, fontSize: 13, bold: true, color: K.muted });
  tb(s, bullets(["공개 범위는 '게시'(게시 설정)에서 조정", "결과물을 한곳에: 사이트 하나 + 학생별 페이지", "학생을 편집자로 공유해 자기 페이지에 삽입"], 15), { x: 9.15, y: 2.4, w: 3.35, h: 4.0 });
}
question(11, "04 · 문제 풀어 보기");
answers([6, 8, 9, 11, 7, 19, 2, 14, 18], "04 · 시험 문제", "이 장의 문항은 대부분 기능 이름 맞히기입니다. 정답이 바로 떠오르지 않은 문항은 오답 노트에 남겨 두고 모의고사 전에 다시 풉니다.");

// ═════════ 마무리 ═════════
sec("마무리");
divider("FINAL", "최종 점검과 응시", "헷갈리는 짝 · 모의고사 25문항 · 응시 전 점검", "이제 오늘 배운 내용을 정리하고 모의고사로 마무리합니다.");
{
  const s = content("마무리", "헷갈리는 짝 정리", "객관식에서는 비슷한 두 기능을 구별하는 문항이 많습니다. 이 표를 사진으로 찍어 두셔도 좋습니다.");
  table(s, [["헷갈리는 짝", "구별 포인트"],
    ["과제 vs 자료", "점수·기한이 있으면 과제, 없으면 자료"],
    ["편집자 vs 댓글 작성자", "직접 고치면 편집자, 검토·제안만 하면 댓글 작성자"],
    ["약속 일정 vs 시간 찾기", "외부인이 직접 예약하면 약속 일정"],
    ["슬라이드 직접 입력 vs 테마 만들기 도구", "내용은 슬라이드, 레이아웃 틀은 테마"],
    ["주소창 URL vs 링크 공유", "링크 공유를 켜야 열림"],
    ["비공개 댓글 vs 부가기능", "음성 피드백은 부가기능"],
    ["비밀 모드 vs 메일 위임", "대신 읽고 보내기는 계정에 액세스 권한 부여"]], { x: 0.6, y: 1.8, w: 12.1, colW: [4.6, 7.5], fs: 15 });
}
{
  const s = content("마무리", "최종 모의고사", "이제 실전 모드로 25문항을 30분 안에 풀어 봅니다. 2개 선택 문항은 두 개를 모두 맞혀야 정답입니다. 끝나면 틀린 문항만 다시 풉니다. 모의고사 30분, 리뷰 15분.");
  [["25", "문항", K.blue], ["30", "분 (실전 모드)", K.red], ["4", "2개 선택 문항", "B06000"]].forEach(([n, l, col], i) => {
    const x = 0.6 + i * 4.1;
    box(s, x, 1.85, 3.9, 2.9, K.soft);
    tb(s, n, { x, y: 2.0, w: 3.9, h: 1.7, fontSize: 72, bold: true, color: col, align: "center", valign: "middle" });
    tb(s, l, { x, y: 3.75, w: 3.9, h: 0.6, fontSize: 18, align: "center", color: K.ink });
  });
  tb(s, bullets(["연습 모드: 문항마다 바로 해설 · 실전 모드: 마지막에 한꺼번에 채점", "2개 선택 문항: 4, 19, 21, 24", "끝나면 영역별 점수 → 오답 노트에서 다시 풀기 · 풀이 기록 CSV 내려받기"], 16), { x: 0.6, y: 5.0, w: 12.1, h: 1.8 });
}
{
  const s = content("마무리", "응시 전 마지막 점검", "실습 시험에서 체크 표시가 나와도 실습 종료를 누르지 않으면 마무리되지 않습니다. 시크릿 창이 막혀 있으면 실습 안내의 부록대로 원격 브라우저에 연결합니다.");
  const it = ["오답 노트의 문항을 모두 다시 맞혔다", "실습 A·B·C 작업 1~5를 풀이 없이 60분 안에 끝내 보았다", "작업마다 '내 진행 상황 확인하기', 끝나면 종료 → 실습 종료", "크롬 시크릿 창 열기: Ctrl+Shift+N / ⌘+Shift+N", "안정적인 인터넷과 방해받지 않는 장소", "응시료·시간·언어·합격 기준은 공식 사이트에서 확인"];
  it.forEach((t, i) => {
    const x = 0.6 + (i % 2) * 6.15, y = 1.8 + Math.floor(i / 2) * 1.6;
    box(s, x, y, 5.95, 1.4, K.white, K.line);
    s.addShape(pres.ShapeType.roundRect, { x: x + 0.3, y: y + 0.45, w: 0.5, h: 0.5, rectRadius: 0.08, fill: { color: K.white }, line: { color: DOTS[i % 4], width: 2.5 } });
    tb(s, t, { x: x + 1.0, y, w: 4.75, h: 1.4, fontSize: 16, valign: "middle" });
  });
}
{
  const s = content("마무리", "실제 시험 응시", "오늘 연습한 그대로 보시면 됩니다. 사이트는 연수가 끝나도 계속 열려 있으니 시험 전날 오답 노트와 실습 카드를 한 번 더 보세요.");
  box(s, 0.6, 1.9, 12.1, 2.0, K.ink);
  tb(s, [{ text: "공식 인증 사이트\n", options: { fontSize: 16, color: "BDC1C6" } }, { text: "educertifications.google", options: { fontSize: 40, bold: true, color: K.white, hyperlink: { url: "https://educertifications.google/" } } }], { x: 1.0, y: 2.0, w: 11.3, h: 1.8, valign: "middle" });
  [["연수 사이트", "연수 후에도 계속 이용 가능"], ["개인정보", "진도·답안은 내 브라우저에만 저장"], ["복습", "시험 전날 오답 노트 · 실습 카드"]].forEach(([h, b], i) => {
    const x = 0.6 + i * 4.1;
    box(s, x, 4.2, 3.9, 2.4, [K.blueT, K.greenT, K.yellowT][i]);
    tb(s, h, { x: x + 0.3, y: 4.4, w: 3.3, h: 0.6, fontSize: 20, bold: true, color: K.ink });
    tb(s, b, { x: x + 0.3, y: 5.05, w: 3.3, h: 1.2, fontSize: 16 });
  });
}
{
  const s = pres.addSlide({ masterName: "DARK", sectionTitle: section });
  s.addText("송동석 (Songpro / Dustin)", { placeholder: "title" });
  s.addText("AI Product Builder · Educator · Data Analyst\n즐거움은 더하고, 불편함은 덜고.", { placeholder: "body" });
  DOTS.forEach((c, i) => s.addShape(pres.ShapeType.ellipse, { x: 0.8 + i * 0.45, y: 1.4, w: 0.28, h: 0.28, fill: { color: c }, line: { type: "none" } }));
  tb(s, "개인이 제작한 비공식 연수 자료이며 Google이 공식으로 배포한 자료가 아닙니다. 객관식 문항은 Google Skills '교육 전문가 등급 2 시험: 퀴즈 A', 실습 작업은 같은 과정의 클래스룸 실습 A · Calendar · Slides 실습 시험 안내를 바탕으로 재구성했으며 원문의 권리는 Google에 있습니다. 해설과 풀이 단계는 제작자가 작성했고 Google 화면 변경에 따라 달라질 수 있습니다. Google 및 관련 제품명은 Google LLC의 상표입니다. 연수 참여자의 학습 목적에 한해 이용할 수 있으며 무단 복제·재배포·상업적 이용을 금합니다.",
    { x: 0.8, y: 5.55, w: 11.7, h: 1.5, fontSize: 11, color: "9AA0A6" });
  s.addNotes("오늘 함께해 주셔서 감사합니다. 자료에 대한 질문이나 수정 의견은 언제든 알려 주세요. 모두 합격하시길 응원합니다.");
}

pres.writeFile({ fileName: OUT }).then(() => console.log("written", OUT, CARDS.length));
