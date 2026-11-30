import PresentView from "@/components/PresentView";

export const metadata = { title: "강의 슬라이드쇼" };

// 전체 과정 슬라이드쇼: 머리말·꼬리말 없이 화면 전체를 쓴다.
export default function CoursePresentPage() {
  return <PresentView />;
}
