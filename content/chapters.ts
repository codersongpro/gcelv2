// 시나리오: "{T} 선생님, 학년 리더가 되다"
// {T}는 주인공 이름으로 바뀐다(site.config.json의 teacherName 또는 홈 화면 입력값).
// lab이 있는 장은 실습 시험(작업 1~5)을 그대로 연습한다.

import type { LabId, ToolId } from "./cards";

export type Chapter = {
  id: string;
  no: string;
  day: string;
  title: string;
  subtitle: string;
  tools: ToolId[];
  minutes: number;
  lab?: LabId;
  story: string[];
  missions: string[];
  cards: string[];
  questions: number[];
};

export const CHAPTERS: Chapter[] = [
  {
    id: "1", no: "01", day: "3월 첫째 주 월요일", title: "5학년 거꾸로 교실 열기", subtitle: "클래스룸 · 실습 A",
    tools: ["classroom", "forms"], minutes: 60, lab: "A",
    story: [
      "올해 5학년 부장을 맡은 {T} 선생님은 학년 공동 수업 'Flipped Class'를 클래스룸으로 운영하기로 했습니다.",
      "동학년 선생님들은 공동 교사로, 학생들은 명단 시트에 있는 이메일로 한 번에 초대해야 합니다. 1학기와 2학기 자료가 섞이지 않게 주제도 나눠 두고 싶습니다.",
      "첫 단원 '시의 표현 기법' 과제와 읽기 자료를 올리고, 다음 주 온라인 수업 공지까지 오늘 안에 끝내야 합니다.",
    ],
    missions: [
      "[준비] 내 Drive에 연습 파일 3개를 만드세요: '5th Grade List'(시트, 교사·학생 목록과 Email 열), '5th Grade Poetic Devices'(문서), '5th Grade Poetry: Unit 1 Reading List'(문서).",
      "[실전] 아래 실습 카드의 '시험 지시'만 보고 작업 1~5를 끝까지 해 보세요. 막힐 때만 풀이 단계를 펼칩니다.",
      "[실전] 타이머를 60분으로 맞추고 한 번 더, 이번에는 풀이 단계를 하나도 펼치지 않고 해 보세요.",
      "[점검] 과제(점수·기한·주제)와 자료(점수 없음)가 서로 다른 메뉴로 만들어졌는지 확인하세요.",
      "[확장] 추가 연습 카드로 원본성 보고서, 퀴즈 과제 성적 가져오기를 켜 보세요.",
    ],
    cards: ["a1-class", "a2-members", "a3-topics", "a4-assignment", "a5-announce",
      "cr-originality", "cr-practice", "forms-video", "cr-quiz-import", "docs-addon"],
    questions: [16, 3, 15, 23, 21, 22],
  },
  {
    id: "2", no: "02", day: "4월 둘째 주 수요일", title: "하이브리드 커뮤니티 박람회 준비", subtitle: "Calendar · Meet · 실습 B",
    tools: ["calendar", "meet", "gmail"], minutes: 50, lab: "B",
    story: [
      "학교가 다음 주 금요일에 하이브리드 커뮤니티 박람회를 엽니다. 행사 담당이 된 {T} 선생님은 학교에 오는 보호자와 집에서 보는 보호자 모두를 챙겨야 합니다.",
      "초대 명단은 시트로 받았고, 행사 안내문(Agenda)도 Drive에 있습니다. 참석자끼리 명단이 노출되면 안 된다는 요청도 받았습니다.",
      "행사 준비로 메일이 쏟아지는 동안 학년 선생님들이 대신 메일을 확인해 줄 방법도 찾아야 합니다.",
    ],
    missions: [
      "[준비] 내 Drive에 'Community Fair Agenda'(문서)와 'Community Fair Invite List'(시트, 동료·가상 이메일 2~3개)를 만드세요.",
      "[실전] 실습 카드의 '시험 지시'만 보고 작업 1~5를 하나의 일정 안에서 모두 끝내 보세요.",
      "[점검] 저장한 일정을 다시 열어 위치, 이메일 알림 1시간 전, 게스트 권한 두 가지가 꺼져 있는지 확인하세요.",
      "[확장] 상담용 약속 일정을 만들고 예약 페이지 링크를 복사해 보세요.",
      "[확장] Gmail 설정에서 '계정에 액세스 권한 부여' 메뉴 위치를 찾아보세요(실제 위임은 하지 않아도 됩니다).",
    ],
    cards: ["b1-event", "b2-stream", "b3-location", "b4-reminder", "b5-guests", "cal-appointment", "meet-phone", "gmail-delegate"],
    questions: [1, 17, 13, 10, 25],
  },
  {
    id: "3", no: "03", day: "8월 마지막 주 금요일", title: "새 동료 맞이 오리엔테이션 슬라이드", subtitle: "Slides · 실습 C",
    tools: ["slides", "drive", "meet"], minutes: 60, lab: "C",
    story: [
      "2학기에 새 선생님 세 분이 학년에 합류합니다. {T} 선생님은 'Welcome to Our Team' 오리엔테이션 자료를 팀이 함께 만들기로 했습니다.",
      "세 분이 자기 소개 슬라이드를 직접 채우고, 일정·생활 지도·현장 체험학습 같은 주제는 나눠 맡습니다. 누가 어떤 슬라이드를 맡았는지 한눈에 보여야 합니다.",
      "작년 학생들이 찍은 환영 영상도 넣고, 완성되면 교감 선생님께 검토만 부탁드릴 생각입니다.",
    ],
    missions: [
      "[준비] 내 Drive에 이미지 파일 'handclap.png'와 짧은 동영상 'Meet Our Amazing New Teachers.mp4'(아무 영상이나 이름만 바꿔도 됨)를 올리세요.",
      "[실전] 실습 카드의 '시험 지시'만 보고 작업 1~5를 끝까지 해 보세요. 짝이 있으면 짝을 Teacher 1~3 역할로 초대합니다.",
      "[점검] 교사 정보는 슬라이드에 직접, Image Placeholder는 테마 만들기 도구에서 만들었는지 구분해 확인하세요.",
      "[점검] 편집자(Teacher 1~3)와 댓글 작성자(Education Leader) 권한이 공유 창에서 다르게 보이는지 확인하세요.",
      "[확장] 표지의 텍스트를 다른 슬라이드로 하이퍼링크하고, 오른쪽 위 Meet 아이콘으로 '이 탭 발표'를 찾아보세요.",
    ],
    cards: ["c1-title", "c2-template", "c3-assign", "c4-video", "c5-leader", "slides-link", "share-link", "meet-in-docs"],
    questions: [5, 4, 20, 12, 24],
  },
  {
    id: "4", no: "04", day: "11월 셋째 주 화요일", title: "문서·데이터·사이트로 배움 나누기", subtitle: "Docs · Sheets · Sites",
    tools: ["docs", "sheets", "sites"], minutes: 50,
    story: [
      "2학기 프로젝트 학습이 한창입니다. {T} 선생님 반 학생들은 모둠별 안건 문서를 쓰고, 설문 결과를 시트로 분석하고, 결과물을 사이트에 모으고 있습니다.",
      "다문화 가정 보호자를 위한 다국어 공지, 목차로 바로 이동하는 역할극 대본, 성취도에 따라 색이 바뀌는 진도표까지 필요한 기능이 많습니다.",
      "학기 말에는 한 학생이 포트폴리오 사이트를 대학 진학 상담 자료로 쓰고 싶다고 물어 왔습니다.",
    ],
    missions: [
      "체크리스트에 @사람과 @날짜 칩을 넣어 모둠원에게 할 일을 할당해 보세요.",
      "제목 1·2 단락 스타일을 적용한 문서에 목차를 넣고, 다른 언어로 문서 번역 사본을 만드세요.",
      "점수 열에 조건부 서식을 걸고, 설문 응답을 피벗 테이블과 열 통계로 각각 세어 보세요.",
      "학급 사이트에 학생별 페이지를 만들고, 게시 설정에서 공개 범위를 바꿔 보세요.",
    ],
    cards: ["docs-chips", "docs-find", "docs-translate", "docs-toc", "sheets-cf", "sheets-pivot", "sites-publish", "sites-pages"],
    questions: [6, 8, 9, 11, 7, 19, 2, 14, 18],
  },
];

export const chapterById = (id: string) => CHAPTERS.find((c) => c.id === id);
