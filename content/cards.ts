// Level 2 실습 카드.
// lab이 있는 카드: Google Skills '구글 공인 교육 전문가 등급 2 시험(A)'의 실습 시험 작업 1~5를 옮긴 것.
// lab이 없는 카드: 객관식 문항에 나오는 기능을 손으로 익히도록 이 코스에서 만든 추가 연습.
// 문장 안의 `백틱` 부분은 화면에서 복사하기 쉬운 코드 형식으로 보인다.

export type ToolId =
  | "classroom" | "drive" | "docs" | "slides" | "sheets" | "chat"
  | "meet" | "calendar" | "sites" | "gmail" | "forms" | "chromebook";

export type LabId = "A" | "B" | "C";

export type Card = {
  id: string;
  tool: ToolId;
  lab?: LabId;
  task?: number;
  title: string;
  en?: string;
  brief: string;
  goals: string[];
  copy?: string[];
  steps: string[];
  check?: string;
  note?: string;
};

export const TOOLS: Record<ToolId, { name: string; color: string; tint: string }> = {
  classroom: { name: "Google 클래스룸", color: "#1E8E3E", tint: "#E6F4EA" },
  drive: { name: "Google Drive", color: "#1967D2", tint: "#E8F0FE" },
  docs: { name: "Google Docs", color: "#1967D2", tint: "#E8F0FE" },
  slides: { name: "Google Slides", color: "#B06000", tint: "#FEF7E0" },
  sheets: { name: "Google Sheets", color: "#188038", tint: "#E6F4EA" },
  chat: { name: "Google Chat", color: "#137333", tint: "#E6F4EA" },
  meet: { name: "Google Meet", color: "#00796B", tint: "#E0F2F1" },
  calendar: { name: "Google Calendar", color: "#1967D2", tint: "#E8F0FE" },
  sites: { name: "Google Sites", color: "#5B3BB5", tint: "#F3E8FD" },
  gmail: { name: "Gmail", color: "#C5221F", tint: "#FCE8E6" },
  forms: { name: "Google Forms", color: "#673AB7", tint: "#F3E8FD" },
  chromebook: { name: "Chromebook", color: "#3C4043", tint: "#F1F3F4" },
};

// 실습 시험 3종의 개요(시험 시나리오와 목표)
export const LABS: Record<LabId, { name: string; scenario: string; objectives: string[]; minutes: number; files: string[] }> = {
  A: {
    name: "Google 클래스룸 실습 A 시험",
    scenario: "한 교사가 Google 클래스룸에서 새 수업을 설정하고 있습니다. 클래스룸 기능을 사용하여 학습 자료를 정리하고, 과제를 할당하고, 학생들과 소통합니다.",
    objectives: ["Google 클래스룸에서 수업 만들기", "구성원 초대", "주제 2개 만들기", "과제 및 수업 자료 만들기", "공지사항 만들기"],
    minutes: 60,
    files: ["5th Grade List (Sheets, Email 열)", "5th Grade Poetic Devices (Docs)", "5th Grade Poetry: Unit 1 Reading List (Docs)"],
  },
  B: {
    name: "Google Calendar 실습 시험",
    scenario: "학교에서 하이브리드 커뮤니티 박람회를 개최할 계획입니다. 오프라인 또는 온라인으로 모든 커뮤니티 구성원이 참여할 수 있도록 Google Calendar 일정을 만듭니다.",
    objectives: ["Google Calendar 일정 만들기", "참석자가 Google Meet에 참여해 라이브 스트리밍을 시청하도록 허용", "개인 알림 설정", "참석자 초대와 참석자 설정 관리"],
    minutes: 60,
    files: ["Community Fair Agenda (Docs)", "Community Fair Invite List (Sheets, 이메일 열)"],
  },
  C: {
    name: "Google Slides 실습 시험",
    scenario: "교육자로 이루어진 팀이 모든 정보를 한곳에 모으기 위해 수업 오리엔테이션용 공동작업 Google Slides 프레젠테이션을 만들고 있습니다.",
    objectives: ["Google Slides 프레젠테이션 만들기", "프레젠테이션 공유", "슬라이드를 다른 사용자에게 할당", "슬라이드에 이미지와 동영상 추가", "슬라이드에 댓글 추가"],
    minutes: 60,
    files: ["handclap.png (이미지)", "Meet Our Amazing New Teachers.mp4 (동영상)"],
  },
};

export const CARDS: Card[] = [
  // ───────── 실습 A · Google 클래스룸 ─────────
  { id: "a1-class", tool: "classroom", lab: "A", task: 1, title: "Google 클래스룸에서 수업 만들기", en: "Create a class",
    brief: "이 작업에서는 Google 클래스룸 수업 인스턴스를 만들어야 합니다.",
    goals: ["`Flipped Class`라는 클래스를 만듭니다."],
    copy: ["Flipped Class"],
    steps: [
      "classroom.google.com에 접속합니다.",
      "오른쪽 위 + 아이콘 → 수업 만들기를 누릅니다.",
      "수업 이름에 Flipped Class를 붙여 넣습니다(대소문자·띄어쓰기까지 똑같이).",
      "만들기를 누릅니다.",
    ],
    check: "Google 클래스룸에서 수업 만들기",
    note: "채점은 이름이 정확히 같은지로 확인합니다. 직접 치지 말고 복사해서 붙여 넣으세요." },
  { id: "a2-members", tool: "classroom", lab: "A", task: 2, title: "구성원 초대(공동 교사·학생)", en: "Invite members",
    brief: "이 작업에서는 Google 클래스룸에 구성원을 초대합니다.",
    goals: ["Drive에 저장된 `5th Grade List` Google 시트의 교사와 학생 목록에 있는 `Email` 필드를 사용하여 각각 공동 교사와 학생으로 초대합니다."],
    steps: [
      "새 탭에서 Drive를 열고 5th Grade List 시트를 엽니다. 교사 목록과 학생 목록의 Email 열을 확인합니다.",
      "교사 이메일을 복사합니다(여러 명이면 셀을 한꺼번에 선택해 복사).",
      "클래스룸의 Flipped Class → 사용자 탭 → '교사' 옆 사람+ 아이콘 → 이메일 붙여 넣기 → 초대.",
      "학생 이메일을 복사해 '학생' 옆 사람+ 아이콘 → 붙여 넣기 → 초대.",
      "사용자 탭에 초대됨(회색) 상태로 이름이 보이면 완료입니다.",
    ],
    check: "구성원 초대",
    note: "교사를 학생 칸에, 학생을 교사 칸에 넣는 실수가 가장 흔합니다. 목록 제목을 두 번 확인하세요." },
  { id: "a3-topics", tool: "classroom", lab: "A", task: 3, title: "주제 2개 만들기", en: "Create two topics",
    brief: "이 작업에서는 2개의 주제를 만듭니다.",
    goals: ["`Term 1`과 `Term 2`라는 주제를 각각 만듭니다."],
    copy: ["Term 1", "Term 2"],
    steps: [
      "수업 과제 탭 → + 만들기 → 주제를 누릅니다.",
      "Term 1을 붙여 넣고 추가를 누릅니다.",
      "같은 방법으로 Term 2를 만듭니다.",
    ],
    check: "주제 2개 만들기" },
  { id: "a4-assignment", tool: "classroom", lab: "A", task: 4, title: "과제 및 자료 만들기", en: "Create an assignment and material",
    brief: "이 작업에서는 과제와 자료를 만듭니다.",
    goals: [
      "`Unit 1`이라는 과제를 만들고 Drive에 있는 `5th Grade Poetic Devices` 파일을 추가합니다.",
      "점수를 `10`으로, 마감일을 다음 주 중 하루로, 주제를 `Term 1`로 설정한 뒤 할당합니다.",
      "`Unit 1 Readings`라는 자료를 만들고 `5th Grade Poetry: Unit 1 Reading List` Drive 파일을 첨부한 뒤 게시합니다.",
    ],
    copy: ["Unit 1", "Unit 1 Readings"],
    steps: [
      "수업 과제 → + 만들기 → 과제. 제목에 Unit 1을 붙여 넣습니다.",
      "첨부(추가) 영역의 Drive → 5th Grade Poetic Devices 선택 → 삽입.",
      "오른쪽 설정에서 점수 10, 기한 = 다음 주 날짜 하나, 주제 = Term 1을 고릅니다.",
      "오른쪽 위 할당을 누릅니다(예약이나 임시저장이 아님).",
      "다시 + 만들기 → 자료. 제목에 Unit 1 Readings를 붙여 넣습니다.",
      "Drive → 5th Grade Poetry: Unit 1 Reading List 선택 → 삽입 → 게시.",
    ],
    check: "과제 및 자료 만들기",
    note: "과제(Assignment)와 자료(Material)는 다른 메뉴입니다. 자료에는 점수·기한이 없습니다." },
  { id: "a5-announce", tool: "classroom", lab: "A", task: 5, title: "공지사항 만들기", en: "Create an announcement",
    brief: "이 작업에서는 학생들에게 예정된 온라인 세션을 상기시켜 주는 공지사항을 만듭니다.",
    goals: [
      "다음 설명을 포함합니다: `Reminder: You have an upcoming online session.`",
      "Google Meet 링크를 포함합니다.",
      "다음 규칙을 나열합니다: `Arrive on time; Keep mics muted; Raise hands to speak.`",
      "공지사항을 게시합니다.",
    ],
    copy: ["Reminder: You have an upcoming online session.", "Arrive on time; Keep mics muted; Raise hands to speak."],
    steps: [
      "새 탭에서 meet.google.com → 새 회의 → '나중에 진행할 회의 만들기' → 링크를 복사합니다.",
      "클래스룸 스트림 탭 → '수업에 공지할 내용 입력'을 누릅니다.",
      "첫 줄에 Reminder 문장을 붙여 넣고, 다음 줄에 Meet 링크를 붙여 넣습니다.",
      "그다음 줄에 규칙 문장을 붙여 넣습니다(필요하면 글머리기호로 나눠도 됨).",
      "게시를 누릅니다.",
    ],
    check: "공지사항 만들기",
    note: "Meet 링크는 본문에 붙여 넣거나 첨부 → 링크로 넣어도 됩니다. 수업 설정에서 클래스룸 Meet 링크를 만들 수 있는 계정이면 그 링크를 써도 됩니다." },

  // 추가 연습 · 클래스룸
  { id: "cr-originality", tool: "classroom", title: "원본성 보고서로 표절 점검", en: "Originality reports",
    brief: "학생이 제출 전에 인용 누락을 스스로 확인하게 합니다. (문항 3)",
    goals: ["과제에서 원본성 보고서를 켜고, 학생이 제출 전 직접 실행할 수 있게 합니다."],
    steps: [
      "과제 만들기 화면 오른쪽 아래 '원본성 보고서'를 체크합니다.",
      "학생은 과제 화면의 '실행'으로 제출 전에 보고서를 확인할 수 있습니다(무료 버전은 과제당 횟수 제한이 있음).",
      "교사는 채점 화면에서 학생 제출물의 원본성 보고서를 엽니다.",
    ] },
  { id: "cr-practice", tool: "classroom", title: "연습 세트에 추가 도움말 붙이기", en: "Practice sets · Additional help",
    brief: "학생이 문제를 풀다 막힐 때 참고할 자료를 붙입니다. (문항 15)",
    goals: ["연습 세트 문항에 '추가 도움말'로 동영상·링크 같은 참고 자료를 연결합니다."],
    steps: [
      "수업 과제 → 만들기 → 연습 세트를 고릅니다(연습 세트를 쓸 수 있는 계정에서만 보임).",
      "문항을 만든 뒤 해당 문항의 '추가 도움말' 영역을 엽니다.",
      "동영상·웹 링크 등 참고 자료를 추가합니다(문항당 최대 10개).",
      "학생은 풀이 중 '도움말 보기'로 자료를 엽니다.",
    ] },
  { id: "forms-video", tool: "forms", title: "Forms에 동영상 넣어 거꾸로 수업", en: "Video + questions in Forms",
    brief: "영상을 보고 바로 질문에 답하는 자기 주도 학습지를 만듭니다. (문항 21)",
    goals: ["Forms에 YouTube 동영상을 넣고, 영상 내용을 묻는 질문을 이어서 배치합니다."],
    steps: [
      "forms.google.com → 빈 양식을 만듭니다.",
      "오른쪽 도구 모음의 동영상 추가(▶) → YouTube 검색 또는 URL 붙여 넣기 → 선택.",
      "동영상 아래에 + 질문 추가로 내용 확인 질문을 넣습니다.",
      "필요하면 섹션을 나눠 '영상 → 질문'을 여러 번 반복합니다.",
    ] },
  { id: "cr-quiz-import", tool: "classroom", title: "퀴즈 과제의 성적 가져오기", en: "Quiz assignment · Grade importing",
    brief: "Forms 퀴즈 점수를 클래스룸 성적 탭으로 바로 보냅니다. (문항 23)",
    goals: ["퀴즈 과제를 만들고 '성적 가져오기'를 켭니다."],
    steps: [
      "수업 과제 → 만들기 → 퀴즈 과제를 누릅니다(빈 퀴즈 Forms가 자동 첨부).",
      "첨부된 양식을 열어 문항과 정답·점수를 설정합니다.",
      "퀴즈 과제 화면에서 '성적 가져오기'를 켜고 할당합니다.",
      "학생이 제출한 뒤 '성적 가져오기' 버튼을 누르면 점수가 성적 탭으로 들어옵니다.",
    ],
    note: "성적 가져오기는 학교 도메인 사용자만 응답하도록, 응답 1회로 제한하는 설정과 함께 동작합니다." },
  { id: "docs-addon", tool: "docs", title: "Marketplace 부가기능 찾기", en: "Google Workspace Marketplace",
    brief: "기본 기능에 없는 일(예: 음성 피드백)은 부가기능으로 해결합니다. (문항 22)",
    goals: ["Docs에서 부가기능을 검색해 설치하는 경로를 익힙니다."],
    steps: [
      "Docs 메뉴 확장 프로그램 → 부가기능 → 부가기능 설치하기를 누릅니다.",
      "Google Workspace Marketplace 창에서 voice feedback 같은 키워드로 검색합니다.",
      "설명·권한·평점을 확인하고 설치합니다(학교 관리자가 허용한 앱만 설치될 수 있음).",
    ] },

  // ───────── 실습 B · Google Calendar ─────────
  { id: "b1-event", tool: "calendar", lab: "B", task: 1, title: "Google Calendar 일정 만들기", en: "Create a Calendar event",
    brief: "이 작업에서는 다음과 같이 구성된 Google Calendar 일정을 만들어야 합니다.",
    goals: [
      "Google Calendar 일정의 제목을 `Community Fair`로 지정합니다.",
      "다음 주 금요일 오후 3시부터 4시까지로 날짜와 시간을 설정합니다.",
      "Google Drive에 있는 `Community Fair Agenda`라는 이름의 파일을 첨부합니다.",
    ],
    copy: ["Community Fair"],
    steps: [
      "calendar.google.com → 왼쪽 위 + 만들기 → 일정 → 옵션 더보기로 상세 화면을 엽니다.",
      "제목에 Community Fair를 붙여 넣습니다.",
      "날짜를 다음 주 금요일로, 시간을 오후 3:00 ~ 오후 4:00으로 고릅니다.",
      "설명 입력란 위 클립(Google Drive 첨부파일 추가) 아이콘 → Community Fair Agenda 선택 → 삽입.",
      "아직 저장하지 말고 작업 2~5를 같은 화면에서 이어서 해도 됩니다.",
    ],
    check: "Google Calendar 일정 만들기",
    note: "실습 B는 작업 1~5를 모두 마친 뒤 마지막에 한 번 진행 상황을 확인합니다." },
  { id: "b2-stream", tool: "meet", lab: "B", task: 2, title: "라이브 스트리밍을 위한 Meet 구성", en: "Configure Meet for live streaming",
    brief: "이 작업에서는 라이브 스트리밍을 허용하도록 Google Meet를 설정합니다.",
    goals: ["참석자가 Google Meet에 참여할 수 있도록 허용합니다.", "참석자가 라이브 스트리밍을 시청할 수 있도록 설정합니다."],
    steps: [
      "일정 상세 화면에서 'Google Meet 화상 회의 추가'를 누릅니다.",
      "Meet 링크 옆 톱니바퀴(화상 회의 옵션)를 엽니다.",
      "'라이브 스트리밍' 항목에서 라이브 스트림을 추가(사용 설정)하고 저장합니다.",
      "일정 화면에 Meet 참여 링크와 함께 라이브 스트림 정보가 보이면 완료입니다.",
    ],
    note: "라이브 스트리밍은 Education Plus 등 상위 버전 계정에서만 보입니다. 개인 계정으로 연습할 때 메뉴가 없으면 위치만 기억해 두세요." },
  { id: "b3-location", tool: "calendar", lab: "B", task: 3, title: "위치 추가", en: "Add a location",
    brief: "이 작업에서는 Community Fair 이벤트에 회의 장소를 추가해야 합니다.",
    goals: ["`Community Fair` 이벤트에 `123 Main Street`를 회의 장소로 추가합니다."],
    copy: ["123 Main Street"],
    steps: [
      "일정 상세 화면의 '위치 추가' 칸을 누릅니다.",
      "123 Main Street를 붙여 넣습니다(자동 완성 주소를 고르지 말고 입력값 그대로 두기).",
    ] },
  { id: "b4-reminder", tool: "calendar", lab: "B", task: 4, title: "개인 알림 설정", en: "Set a notification",
    brief: "이 작업에서는 이벤트 시작 1시간 전에 이메일로 알림을 보내도록 개인 알림을 설정해야 합니다.",
    goals: ["알림 방식: 이메일", "알림 시점: 이벤트 시작 1시간 전"],
    steps: [
      "일정 상세 화면의 알림(종 모양) 줄에서 기존 알림을 고치거나 '알림 추가'를 누릅니다.",
      "방식을 '알림'에서 '이메일'로 바꿉니다.",
      "시간을 1, 단위를 '시간'으로 맞춥니다.",
    ] },
  { id: "b5-guests", tool: "calendar", lab: "B", task: 5, title: "일정에 참석자 초대와 권한 설정", en: "Invite guests and manage permissions",
    brief: "이 작업에서는 일정에 참석자를 초대해야 합니다.",
    goals: [
      "Google Drive에 저장된 Google Sheets 스프레드시트 `Community Fair Invite List`를 사용하여 사람들을 초대합니다.",
      "참석자가 다른 사람을 초대하거나 참석자 목록을 볼 수 없도록 참석자 설정을 수정합니다.",
    ],
    steps: [
      "새 탭에서 Community Fair Invite List 시트를 열고 이메일 셀을 모두 복사합니다.",
      "일정 상세 화면 오른쪽 '게스트 추가' 칸에 붙여 넣고 Enter를 누릅니다.",
      "아래 '게스트 권한'에서 '다른 사용자 초대'와 '참석자 명단 보기'의 체크를 해제합니다('일정 수정'도 꺼져 있는지 확인).",
      "저장 → '초대 이메일 보내기'를 고릅니다.",
      "실습 안내 페이지로 돌아가 '내 진행 상황 확인하기'를 누릅니다.",
    ],
    check: "Google Calendar 일정 만들기" },

  // 추가 연습 · Calendar · Meet · Gmail
  { id: "cal-appointment", tool: "calendar", title: "약속 일정으로 상담 예약 받기", en: "Appointment schedules",
    brief: "보호자가 비어 있는 시간을 직접 골라 예약하게 합니다. (문항 13)",
    goals: ["상담 가능 시간을 약속 일정으로 열고 예약 페이지 링크를 보호자에게 보냅니다."],
    steps: [
      "+ 만들기 → 약속 일정을 누릅니다.",
      "제목, 약속 시간(예: 20분), 가능 시간대를 설정합니다. 기존 일정과 겹치는 시간은 자동으로 빠집니다.",
      "저장 후 '공유' → 예약 페이지 링크를 복사해 가정통신문이나 메일로 보냅니다.",
    ] },
  { id: "meet-phone", tool: "meet", title: "인터넷이 불안할 때 휴대전화로 참여", en: "Join by phone",
    brief: "오디오만이라도 끊기지 않게 전화로 회의에 들어갑니다. (문항 10)",
    goals: ["Meet 초대의 전화 참여 번호와 PIN, 또는 '휴대전화로 참여' 기능을 써 봅니다."],
    steps: [
      "Calendar 일정이나 Meet 회의 정보에서 '전화로 참여' 번호와 PIN을 확인합니다.",
      "회의에 참여한 뒤라면 더보기(⋮) → '오디오에 휴대전화 사용'/'휴대전화로 참여'를 고릅니다.",
      "휴대전화로 걸려 오는 전화를 받거나 번호로 전화를 걸면 오디오가 전화로 연결됩니다.",
    ],
    note: "전화 참여 번호는 학교 계정 설정과 국가에 따라 보이지 않을 수 있습니다." },
  { id: "gmail-delegate", tool: "gmail", title: "Gmail 위임: 계정에 액세스 권한 부여", en: "Mail delegation",
    brief: "팀원이 리더를 대신해 메일을 읽고 보내게 합니다. (문항 25)",
    goals: ["Gmail 설정에서 위임할 팀원을 추가합니다."],
    steps: [
      "Gmail 오른쪽 위 톱니바퀴 → 모든 설정 보기 → 계정 탭을 엽니다.",
      "'계정에 액세스 권한 부여' → 다른 계정 추가 → 팀원 이메일을 입력합니다.",
      "팀원이 수락하면 팀원의 Gmail 프로필 메뉴에서 리더의 받은편지함을 열 수 있습니다.",
    ],
    note: "학교 관리자가 위임 기능을 허용해야 메뉴가 보입니다. 비밀번호를 알려 주는 방식은 정답이 아닙니다." },

  // ───────── 실습 C · Google Slides ─────────
  { id: "c1-title", tool: "slides", lab: "C", task: 1, title: "프레젠테이션의 제목 슬라이드 만들기", en: "Create the title slide",
    brief: "이 작업에서는 Google Slides를 사용하여 프레젠테이션을 만듭니다.",
    goals: [
      "`Welcome to Our Team`이라는 이름의 Google Slides 프레젠테이션을 만듭니다.",
      "프레젠테이션에 `Welcome to Our Team`이라는 제목의 슬라이드를 추가합니다.",
      "Google Drive에 있는 `handclap.png` 이미지를 제목 슬라이드에 추가합니다.",
    ],
    copy: ["Welcome to Our Team"],
    steps: [
      "slides.google.com → 빈 프레젠테이션을 만듭니다.",
      "왼쪽 위 '제목 없는 프레젠테이션'을 눌러 파일 이름을 Welcome to Our Team으로 바꿉니다.",
      "첫 슬라이드(제목 슬라이드)의 제목 칸에도 Welcome to Our Team을 붙여 넣습니다.",
      "삽입 → 이미지 → Drive → handclap.png 선택 → 삽입.",
    ],
    check: "제목 슬라이드 만들기",
    note: "파일 이름과 슬라이드 제목, 두 곳 모두 같은 문구여야 합니다." },
  { id: "c2-template", tool: "slides", lab: "C", task: 2, title: "템플릿 슬라이드를 만들고 프레젠테이션 공유", en: "Template slides, share, theme builder",
    brief: "이 작업에서는 모든 교사를 위한 템플릿 슬라이드를 만들고 프레젠테이션을 공유합니다.",
    goals: [
      "새 슬라이드 3개에 '제목 및 본문' 레이아웃을 적용하고 제목을 `Teacher 1`, `Teacher 2`, `Teacher 3`으로 입력합니다.",
      "각 슬라이드 본문에 `Name`, `Room #`, `Office Phone Number`, `Email Address`, `Favorite Quote`를 넣습니다.",
      "동료(`Teacher 1`, `Teacher 2`, `Teacher 3`)를 프레젠테이션에 초대하고 `Editor`(편집자) 권한을 줍니다.",
      "테마 만들기 도구에서 `Image Placeholder`라는 레이아웃을 만들고 직사각형 이미지 자리표시자를 넣은 뒤, 새 슬라이드에 이 레이아웃을 적용합니다.",
    ],
    copy: ["Teacher 1", "Teacher 2", "Teacher 3", "Name\nRoom #\nOffice Phone Number\nEmail Address\nFavorite Quote", "Image Placeholder"],
    steps: [
      "새 슬라이드(+) 옆 ▼ → '제목 및 본문'으로 슬라이드 3개를 추가합니다.",
      "각 제목 칸에 Teacher 1 / 2 / 3, 본문 칸에 다섯 줄 항목을 붙여 넣습니다(슬라이드에 직접 입력).",
      "공유 → 실습 패널의 Teacher 1~3 이메일 입력 → 권한 '편집자' → 보내기.",
      "슬라이드 → 테마 수정(테마 만들기 도구)을 엽니다.",
      "레이아웃 하나를 골라 ⋮ → 이름 바꾸기로 Image Placeholder라고 짓습니다(또는 레이아웃 복제 후 이름 변경).",
      "그 레이아웃에서 삽입 → 자리표시자 → 이미지 자리표시자를 넣고 직사각형으로 그립니다. 테마 만들기 도구를 닫습니다.",
      "새 슬라이드를 추가하고 레이아웃 → Image Placeholder를 적용합니다.",
    ],
    check: "템플릿 슬라이드를 만들고 프레젠테이션 공유",
    note: "교사 정보는 반드시 슬라이드에 직접 넣어야 합니다. 테마 만들기 도구로 넣으면 활동 추적이 실패해 점수를 받지 못할 수 있습니다." },
  { id: "c3-assign", tool: "slides", lab: "C", task: 3, title: "댓글로 동료에게 슬라이드 할당", en: "Assign slides with comments",
    brief: "이 작업에서는 다양한 동료에게 서로 다른 슬라이드를 할당합니다. 이메일 주소는 '실습 설정 및 액세스' 패널에 있습니다.",
    goals: [
      "'제목 및 본문' 레이아웃으로 오리엔테이션의 특정 측면을 강조하는 별도 슬라이드 5개를 만듭니다.",
      "각 슬라이드에 제목을 지정하고 댓글로 할당합니다: `일정`→Teacher 1, `Classroom Expectations`→Teacher 1, `Field Trips`→Teacher 2, `Academic Support`→Teacher 2, `Important Documents`→Teacher 3",
    ],
    copy: ["일정", "Classroom Expectations", "Field Trips", "Academic Support", "Important Documents"],
    steps: [
      "'제목 및 본문' 슬라이드 5개를 추가하고 표의 제목을 하나씩 붙여 넣습니다.",
      "첫 슬라이드를 선택하고 삽입 → 댓글(Ctrl+Alt+M)을 누릅니다.",
      "댓글 칸에 @와 Teacher 1의 이메일을 입력합니다.",
      "아래에 생기는 '○○님에게 할당' 체크박스를 켜고 할당 버튼을 누릅니다.",
      "나머지 4개 슬라이드도 표의 담당자에게 같은 방법으로 할당합니다.",
    ],
    check: "슬라이드 할당",
    note: "제목 '일정'은 한국어판 안내 기준입니다. 영어로 응시하면 영문 제목으로 나올 수 있으니 실습 화면의 표기를 그대로 복사하세요." },
  { id: "c4-video", tool: "slides", lab: "C", task: 4, title: "슬라이드에 동영상 추가", en: "Insert a video from Drive",
    brief: "이 작업에서는 팀에 대한 기대를 공유하는 이전 학생들과 각 팀원을 소개하는 동영상을 슬라이드에 추가합니다.",
    goals: ["Google Drive에 있는 `Meet Our Amazing New Teachers.mp4` 동영상을 비어 있는 새 슬라이드에 삽입합니다."],
    steps: [
      "새 슬라이드 ▼ → '빈 페이지' 레이아웃 슬라이드를 추가합니다.",
      "삽입 → 동영상 → Google Drive 탭을 엽니다.",
      "Meet Our Amazing New Teachers.mp4를 선택 → 삽입.",
    ],
    check: "슬라이드에 동영상 추가" },
  { id: "c5-leader", tool: "slides", lab: "C", task: 5, title: "교육 리더와 프레젠테이션 공유", en: "Share with Commenter access",
    brief: "이 작업에서는 검토를 위해 프레젠테이션을 교육 리더와 공유합니다.",
    goals: ["`Education leader`와 프레젠테이션을 공유하여 `Commenter`(댓글 작성자) 액세스 권한으로 검토를 요청합니다."],
    steps: [
      "공유 → 실습 패널의 Education Leader 이메일을 입력합니다.",
      "오른쪽 권한 목록에서 '댓글 작성자'를 고릅니다.",
      "메시지에 검토 요청 문장을 쓰고(선택) 보내기를 누릅니다.",
    ],
    check: "교육 리더와 프레젠테이션 공유",
    note: "편집자(작업 2)와 댓글 작성자(작업 5)의 차이를 묻는 객관식도 자주 나옵니다." },

  // 추가 연습 · Slides · 공유 · Meet
  { id: "slides-link", tool: "slides", title: "슬라이드끼리 하이퍼링크 연결", en: "Link to slides",
    brief: "대화형 발표·플래시 카드처럼 슬라이드 사이를 오가게 만듭니다. (문항 4, 20)",
    goals: ["텍스트나 도형을 선택해 같은 프레젠테이션의 다른 슬라이드로 링크합니다."],
    steps: [
      "링크할 텍스트·도형·이미지를 선택합니다.",
      "삽입 → 링크(Ctrl+K) 또는 마우스 오른쪽 버튼 → 링크를 누릅니다.",
      "'이 프레젠테이션의 슬라이드'를 펼쳐 이동할 슬라이드를 고릅니다(외부 URL도 가능).",
      "슬라이드쇼 모드에서 링크를 눌러 이동하는지 확인합니다.",
    ] },
  { id: "share-link", tool: "drive", title: "링크 공유 켜고 링크 복사", en: "General access link",
    brief: "팀원 모두가 한 번에 열 수 있게 링크로 공유합니다. (문항 12)",
    goals: ["일반 액세스를 '링크가 있는 학교 사용자'로 바꾸고 링크를 복사해 전달합니다."],
    steps: [
      "파일 오른쪽 위 공유를 누릅니다.",
      "'일반 액세스'를 '제한됨'에서 학교(조직) 이름 또는 '링크가 있는 모든 사용자'로 바꿉니다.",
      "권한(뷰어·댓글 작성자·편집자)을 정하고 '링크 복사'를 누릅니다.",
    ],
    note: "주소창 URL만 보내면 권한이 없는 사람은 '액세스 요청' 화면을 봅니다. 링크 공유 설정이 먼저입니다." },
  { id: "meet-in-docs", tool: "meet", title: "Docs·Slides에서 바로 Meet 참여·발표", en: "Meet in Docs, Sheets, Slides",
    brief: "문서를 연 채로 회의에 들어가 함께 보고 이야기합니다. (문항 24)",
    goals: ["Docs·Slides 오른쪽 위 Meet 아이콘으로 회의에 참여하거나 화면을 발표합니다."],
    steps: [
      "문서나 프레젠테이션 오른쪽 위 Meet(카메라) 아이콘을 누릅니다.",
      "새 회의를 시작하거나 예정된 회의를 골라 참여합니다.",
      "Slides에서는 '이 탭 발표'로 회의 참석자에게 슬라이드를 바로 보여 줄 수 있습니다.",
    ] },

  // ───────── 추가 연습 · Docs · Sheets · Sites ─────────
  { id: "docs-chips", tool: "docs", title: "스마트 칩: 사람 및 날짜로 할 일 배정", en: "Smart chips · Checklist assignment",
    brief: "문서 안에서 담당자와 마감일을 붙여 할 일을 나눕니다. (문항 6)",
    goals: ["체크리스트 항목에 사람 칩과 날짜 칩을 넣어 작업을 할당합니다."],
    steps: [
      "서식 → 글머리기호 및 번호 매기기 → 체크리스트로 할 일 목록을 만듭니다.",
      "항목 끝에서 @ 입력 → 사람 이름(이메일)을 고르면 사람 칩이 들어갑니다.",
      "@ 입력 → '날짜'(또는 @오늘, @내일)로 날짜 칩을 넣습니다.",
      "항목에 마우스를 올려 '할 일로 할당' 아이콘을 누르면 담당자의 Google Tasks에 마감일과 함께 들어갑니다.",
    ] },
  { id: "docs-find", tool: "docs", title: "찾기 및 바꾸기로 한꺼번에 고치기", en: "Find and replace",
    brief: "여러 곳에 흩어진 같은 오류를 한 번에 바꿉니다. (문항 8)",
    goals: ["잘못 쓴 저자 이름을 문서 전체에서 한 번에 바꿉니다."],
    steps: [
      "수정 → 찾기 및 바꾸기(Ctrl+H)를 엽니다.",
      "'찾기'에 틀린 표현, '바꾸기'에 올바른 표현을 입력합니다.",
      "'모두 바꾸기'를 누릅니다(대소문자 일치 옵션 확인).",
    ] },
  { id: "docs-translate", tool: "docs", title: "문서 번역으로 다국어 공지", en: "Translate document",
    brief: "같은 공지를 여러 언어 사본으로 만듭니다. (문항 9)",
    goals: ["도구 → 문서 번역으로 다른 언어 사본을 만듭니다."],
    steps: [
      "도구 → 문서 번역을 누릅니다.",
      "새 문서 이름을 정하고 대상 언어(예: 베트남어)를 고른 뒤 번역을 누릅니다.",
      "번역본이 새 문서로 열립니다. 원본은 그대로 남습니다.",
    ] },
  { id: "docs-toc", tool: "docs", title: "단락 스타일로 목차 만들기", en: "Paragraph styles · Table of contents",
    brief: "역할별 지침으로 바로 이동하는 목차를 만듭니다. (문항 11)",
    goals: ["제목에 단락 스타일(제목 1·2)을 적용하고 목차를 삽입합니다."],
    steps: [
      "각 역할 제목 줄을 선택해 도구 모음의 스타일 목록에서 '제목 1'(하위 항목은 '제목 2')을 고릅니다.",
      "문서 맨 앞에서 삽입 → 목차를 누릅니다.",
      "제목을 고친 뒤에는 목차의 새로고침(↻) 아이콘을 눌러 갱신합니다.",
    ],
    note: "글자를 크게·굵게만 바꾼 제목은 목차에 잡히지 않습니다. 단락 스타일이 핵심입니다." },
  { id: "sheets-cf", tool: "sheets", title: "조건부 서식으로 성취도 색칠", en: "Conditional formatting",
    brief: "기준에 따라 셀 모양을 자동으로 바꿉니다. (문항 7)",
    goals: ["점수가 기준 미만인 셀을 빨간색으로 표시합니다."],
    steps: [
      "점수 범위를 선택하고 서식 → 조건부 서식을 엽니다.",
      "형식 규칙: '미만' → 값 60 → 서식 스타일을 빨간 채우기로 정합니다.",
      "규칙 추가로 '이상 90'은 초록 채우기 등 여러 조건을 겹칠 수 있습니다. 색상 스케일 탭도 확인해 보세요.",
    ] },
  { id: "sheets-pivot", tool: "sheets", title: "피벗 테이블과 열 통계로 응답 세기", en: "Pivot table · Column stats",
    brief: "Forms 응답 시트에서 항목별 개수를 셉니다. (문항 19)",
    goals: ["색깔별 투표 수를 피벗 테이블과 열 통계로 각각 구합니다."],
    steps: [
      "응답 시트에서 데이터 범위를 선택하고 삽입 → 피벗 테이블 → 새 시트 → 만들기.",
      "행에 '좋아하는 색' 열, 값에 같은 열을 넣고 요약 기준을 COUNTA로 합니다.",
      "또는 해당 열 머리글을 마우스 오른쪽 버튼 → 열 통계(데이터 → 열 통계)를 열어 빈도표를 확인합니다.",
    ] },
  { id: "sites-publish", tool: "sites", title: "사이트 게시와 공개 범위 정하기", en: "Publish · Manage site access",
    brief: "만든 사이트를 누구에게 보여 줄지 정합니다. (문항 2, 18)",
    goals: ["게시 메뉴에서 공개 범위를 정하고, 사이트에 넣은 문서는 웹에 게시해 외부에서도 보이게 합니다."],
    steps: [
      "Sites 오른쪽 위 게시 → 웹 주소 입력 → '게시된 사이트를 볼 수 있는 사용자'에서 공개 범위를 정합니다.",
      "게시 ▼ → 게시 설정에서 나중에 범위를 바꿀 수 있습니다.",
      "외부(대학 등)에서 봐야 하면 사이트는 '공개', 삽입한 Docs는 파일 → 공유 → 웹에 게시까지 해야 내용이 보입니다.",
    ] },
  { id: "sites-pages", tool: "sites", title: "학생마다 페이지를 주는 학급 사이트", en: "Pages for each student",
    brief: "한 사이트 안에 학생별 페이지를 두고 함께 편집합니다. (문항 14)",
    goals: ["학급 사이트에 학생별 페이지를 만들고 학생을 편집자로 공유합니다."],
    steps: [
      "Sites 오른쪽 패널 페이지 탭 → + → 새 페이지로 학생 이름 페이지를 만듭니다.",
      "오른쪽 위 사람+ (다른 사용자와 공유) → 학생을 편집자로 추가합니다.",
      "학생은 자기 페이지에 Docs·Slides·YouTube 등을 삽입해 결과물을 공유합니다.",
    ] },
];

export const cardById = (id: string) => {
  const c = CARDS.find((x) => x.id === id);
  if (!c) throw new Error(`unknown card ${id}`);
  return c;
};

// 카드 머리글에 붙는 짧은 출처 표시
export const sourceLabel = (c: Card) => (c.lab ? `실습 ${c.lab} · 작업 ${c.task}` : "추가 연습");
