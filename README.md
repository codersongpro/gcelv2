# 구글 인증 교육자 Level 2 부트캠프

초·중·고 교사를 위한 Level 2 대비 웹 코스웨어입니다. [Level 1 부트캠프(gcelv1)](https://github.com/codersongpro/gcelv1)와 같은 구조로, "송프로 선생님, 학년 리더가 되다" 시나리오를 따라 **실습 시험의 작업 1~5를 그대로 연습**하고 **등급 2 퀴즈 A 25문항**을 풉니다.

| 장 | 내용 | 실습 | 문항 |
|---|---|---|---|
| 01 | 5학년 거꾸로 교실 열기 (클래스룸) | 실습 A 작업 1~5 + 추가 연습 5 | 16, 3, 15, 23, 21, 22 |
| 02 | 하이브리드 커뮤니티 박람회 준비 (Calendar · Meet) | 실습 B 작업 1~5 + 추가 연습 3 | 1, 17, 13, 10, 25 |
| 03 | 새 동료 맞이 오리엔테이션 슬라이드 (Slides) | 실습 C 작업 1~5 + 추가 연습 3 | 5, 4, 20, 12, 24 |
| 04 | 문서·데이터·사이트로 배움 나누기 (Docs · Sheets · Sites) | 기능 연습 8 | 6, 8, 9, 11, 7, 19, 2, 14, 18 |
| FINAL | 최종 모의고사 25문항(연습/실전, 30분) · 오답 노트 · 풀이 기록 · 시험 응시 안내 | | |

- 실습 카드: **시험 지시(원문 그대로) → 복사할 값(복사 버튼) → 풀이 단계(접혀 있음)**. 실제 시험처럼 먼저 혼자 해 보고 막힐 때만 펼칩니다.
- 장마다 실습 시험 시나리오·목표·필요한 Drive 파일을 보여 주고, 연습용 파일 준비 미션을 둡니다.
- 발표 모드: ←/→ 이동, Enter 정답 공개, **Z 실습 풀이 보기**, F 전체 화면, Esc 나가기
- 진도와 답안은 브라우저(localStorage)에만 저장하며 서버로 보내지 않습니다.

## 설정: `site.config.json`
`teacherName`(주인공 기본 이름), `courseTitle`, `examMinutes`(모의고사 실전 모드 제한 시간), `passPercent`, `certificationUrl`, `author`.

## Vercel 배포 (연수 참여자 전용)
1. Vercel **Add New → Project**로 이 저장소를 가져옵니다(Next.js 자동 인식).
2. **Settings → Environment Variables**에 `SITE_PASSWORD`를 추가하고 배포합니다.
- `SITE_PASSWORD`가 없으면 사이트가 열리지 않습니다. 모든 페이지 `noindex`, `robots.txt` 차단.

## 로컬 실행
```bash
npm install
npm run dev
```

## 콘텐츠 고치기
| 파일 | 내용 |
|---|---|
| `content/chapters.ts` | 장별 상황 이야기(`{T}` = 주인공 이름), 미션, 카드·문항 배치 |
| `content/cards.ts` | 실습 시험 개요(`LABS`)와 실습 카드 34장. 문장 속 `` `값` ``은 코드 형식으로 표시 |
| `content/questions.ts` | 25문항, 정답, 해설, 관련 카드 |

## 출처와 이용
Developed by 송동석(Dustin) · Teacher / App developer / Data analyst

개인이 만들어 나누는 연수 자료이며 Google이 공식으로 배포하는 자료가 아닙니다. 객관식 문항은 Google Skills '교육 전문가 등급 2 시험: 퀴즈 A', 실습 작업은 같은 과정의 클래스룸 실습 A·Calendar·Slides 실습 시험 안내를 바탕으로 재구성했으며 원문의 권리는 Google에 있습니다. 풀이 단계와 해설은 제작자가 작성했고 Google UI 변경에 따라 달라질 수 있습니다. Google 및 관련 제품명은 Google LLC의 상표입니다.
