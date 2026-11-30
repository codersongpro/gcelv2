import { SITE } from "@/lib/site";

export default function Footer() {
  const { author } = SITE;
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p>
          <span className="maker">{SITE.courseTitle}</span>
          {" · "}Developed by {author.name}{" · "}{author.role}
          {" · "}문의 <a href={`mailto:${author.contact}`}>{author.contact}</a>
          {" · "}© {author.year}
        </p>
        <p>
          연수 참여자 전용 비공식 학습 자료입니다. Google이 공식으로 배포하는 자료는 아닙니다. 객관식 문항은 Google Skills의
          &lsquo;교육 전문가 등급 2 시험: 퀴즈 A&rsquo;, 실습 시험 작업은 같은 과정의 클래스룸 실습 A·Calendar·Slides 실습 시험 안내를 바탕으로
          재구성했으며 원문의 권리는 Google에 있습니다. 풀이 단계와 해설은 제작자가 작성했으며 Google UI 변경에 따라 달라질 수 있습니다.
          Google 및 관련 제품명은 Google LLC의 상표입니다.
        </p>
        <p>
          실제 시험 응시:{" "}
          <a href={SITE.certificationUrl} target="_blank" rel="noreferrer">{SITE.certificationUrl}</a>
        </p>
      </div>
    </footer>
  );
}
