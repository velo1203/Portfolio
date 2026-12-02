import { Icons } from "@/components/icons";
import { ArrowUpIcon } from "lucide-react";

// 페이지에 나오는 내용은 전부 여기서 고친다.
export const DATA = {
  name: "심호성",
  initials: "H",
  url: "https://devho.net",
  title: "심호성 · Portfolio",
  greeting: "안녕하세요 심호성입니다",
  description: "드릴 키우기와 dotforge를 만들어 운영합니다",
  avatarUrl: "/devho.png",
  ogImage: "/og/cover.png",

  // icon은 public/icon/tech/<icon>.svg
  skills: [
    { name: "Python", icon: "python" },
    { name: "TypeScript", icon: "typescript" },
    { name: "Go", icon: "go" },
    { name: "Rust", icon: "rust" },
    { name: "SQL", icon: "sql" },
    { name: "React", icon: "react" },
    { name: "Next.js", icon: "nextjs" },
    { name: "Redux", icon: "redux" },
    { name: "NestJS", icon: "nestjs" },
    { name: "Flask", icon: "flask" },
    { name: "FastAPI", icon: "fastapi" },
    { name: "Swagger", icon: "swagger" },
    { name: "Figma", icon: "figma" },
    { name: "GitHub", icon: "github" },
  ],

  awards: [
    { year: "2025", title: "대한민국 청소년 창업 경진대회 우수상" },
    { year: "2025", title: "직업계고 창업 아이디어 공모전 대상 (교육부장관상)" },
    { year: "2024", title: "전국 고등학교 동아리 SW경진대회 동상" },
    { year: "2024", title: "한양대학교 에리카 고교 CID 동상" },
  ],

  education: [
    {
      school: "한국디지털미디어고등학교",
      href: "https://www.dimigo.hs.kr",
      status: "재학 중",
      start: "2024",
      end: "2027",
    },
  ],

  contact: {
    email: "hokitoki1203@gmail.com",
    github: "https://github.com/velo1203",
  },

  labels: {
    awards: "수상",
    skills: "기술",
    education: "학력",
    contact: "연락하기",
    sendEmail: "메일 보내기",
    openGithub: "GitHub 열기",
    top: "맨 위로",
    github: "GitHub",
    email: "이메일",
    theme: "테마 바꾸기",
    notFound: "페이지를 찾을 수 없습니다",
    goHome: "처음으로 돌아가기",
  },
} as const;

export const DOCK = [
  { href: "#top", icon: ArrowUpIcon, label: DATA.labels.top },
  { href: DATA.contact.github, icon: Icons.github, label: DATA.labels.github },
  {
    href: `mailto:${DATA.contact.email}`,
    icon: Icons.email,
    label: DATA.labels.email,
  },
] as const;
