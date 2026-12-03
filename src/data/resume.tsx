import { Icons } from "@/components/icons";
import { ArrowUpIcon } from "lucide-react";

// 페이지에 나오는 내용은 전부 여기서 고친다.
export const DATA = {
  name: "심호성",
  initials: "H",
  url: "https://devho.net",
  title: "심호성 · Portfolio",
  greeting: "안녕하세요 심호성입니다",
  description: "드릴 키우기를 운영하고 배구 팀 서비스를 개발합니다",
  avatarUrl: "/devho.png",
  ogImage: "/og/cover.png",

  // logo가 없으면 이름 첫 글자를 원 안에 그린다.
  work: [
    {
      company: "devho studio",
      title: "대표",
      period: "현재",
      logoUrl: "/devho.png",
      description: "방치형 게임 드릴 키우기를 운영합니다.",
    },
    {
      company: "AAV TACTICS",
      title: "공동대표",
      period: "현재",
      logoUrl: "",
      description:
        "배구 동호회, 클럽, 학교 팀을 위한 영상 분석과 팀 운영 서비스를 개발합니다.",
    },
    {
      company: "AXI",
      title: "데스크톱 프로그램 개발",
      period: "2026",
      logoUrl: "",
      description:
        "Oracle 데이터베이스를 업그레이드하거나 이전하기 전에 실제로 실행됐던 SQL을 수집해 새 환경에서 다시 실행합니다. DBA와 SQL 튜너가 실행 계획과 수행 시간의 변화를 비교할 수 있습니다.",
    },
    {
      company: "헬스 랜딩페이지",
      title: "랜딩페이지 제작",
      period: "2025",
      logoUrl: "",
      description: "운동을 주제로 한 랜딩페이지를 제작했습니다.",
    },
    {
      company: "코딩 학습 LMS",
      title: "LMS 구축",
      period: "2023",
      logoUrl: "",
      description: "외주로 코딩 학습용 LMS를 구축했습니다.",
    },
  ],

  // image가 없으면 카드 위쪽에 제목을 크게 그린다.
  projects: [
    {
      title: "드릴 키우기",
      href: "https://growdrill.app",
      status: "운영 중",
      description:
        "탭으로 땅을 파고, 엔진을 달면 페이지를 닫아도 계속 파는 픽셀아트 방치형 게임입니다.",
      technologies: ["Go", "React", "TypeScript", "PostgreSQL"],
      image: "/projects/growdrill.jpg",
    },
    {
      title: "AXI",
      href: "",
      status: "개발 완료",
      description:
        "Oracle 데이터베이스 이전이나 업그레이드 전, SQL을 재실행해 실행 계획과 수행 시간을 비교합니다.",
      technologies: ["Rust", "Tauri", "React", "TypeScript", "Oracle"],
      image: "",
    },
    {
      title: "AAV TACTICS",
      href: "",
      status: "개발 중",
      description:
        "배구 동호회, 클럽, 학교 팀을 위한 영상 분석과 팀 운영 서비스입니다.",
      technologies: ["Go", "React", "TypeScript", "PostgreSQL"],
      image: "",
    },
  ],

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
      status: "웹프로그래밍과",
      start: "2024",
      end: "2027",
    },
  ],

  contact: {
    email: "hokitoki1203@gmail.com",
    github: "https://github.com/velo1203",
  },

  labels: {
    work: "경력",
    projects: "프로젝트",
    website: "웹사이트",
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
