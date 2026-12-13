import { Icons } from "@/components/icons";
import { ArrowUpIcon } from "lucide-react";

// 페이지에 나오는 내용은 전부 여기서 고친다.
export const DATA = {
  name: "심호성",
  url: "https://devho.net",
  title: "심호성 · Portfolio",
  greeting: "안녕하세요 심호성입니다",
  description: "AI 이전부터 직접 코딩해 온 경험에 AI를 더해 완성도 높은 서비스를 빠르게 만듭니다",
  icon: "/icon.svg",
  appleIcon: "/apple-icon.png",
  ogImage: "/og/cover.png",

  work: [
    {
      company: "AAV TACTICS",
      title: "공동대표",
      period: "현재",
      description: "국내 최대 규모의 배구 기업인 AAV의 대표와 동업합니다.",
    },
    {
      company: "devho studio",
      title: "대표",
      period: "현재",
      description: "드릴 키우기를 운영하며 첫 결제 후 12일 만에 누적 매출 100만 원을 넘겼습니다.",
    },
    {
      company: "AXI",
      title: "데스크톱 프로그램 개발",
      period: "2026",
      badge: "외주",
      description:
        "Oracle 데이터베이스를 업그레이드하거나 이전하기 전에 실제로 실행됐던 SQL을 수집해 새 환경에서 다시 실행합니다. DBA와 SQL 튜너가 실행 계획과 수행 시간의 변화를 비교할 수 있습니다.",
    },
    {
      company: "헬스 랜딩페이지",
      title: "랜딩페이지 제작",
      period: "2025",
      badge: "외주",
      description: "운동을 주제로 한 랜딩페이지를 제작했습니다.",
    },
    {
      company: "코딩 학습 LMS",
      title: "LMS 구축",
      period: "2023",
      badge: "외주",
      description: "외주로 코딩 학습용 LMS를 구축했습니다.",
    },
  ],

  // image가 없으면 카드 위쪽에 제목을 크게 그린다.
  projects: [
    {
      title: "드릴 키우기",
      href: "https://growdrill.app",
      // 여러 곳으로 가는 프로젝트는 links에 적는다. 카드 위쪽에 차례대로 나온다.
      links: [
        {
          label: "Google Play",
          href: "https://play.google.com/store/apps/details?id=net.devho.drill",
          icon: "googlePlay",
        },
        { label: "App Store", href: "https://apps.apple.com/app/id6837326748", icon: "apple" },
        { label: "웹", href: "https://growdrill.app", icon: "globe" },
      ],
      status: "운영 중",
      description:
        "탭으로 땅을 파고 엔진을 달면 페이지를 닫아도 계속 땅을 파는 픽셀아트 방치형 게임입니다. 첫 결제 후 12일 만에 매출이 100만 원을 넘었습니다.",
      technologies: ["Go", "React", "TypeScript", "PostgreSQL"],
      image: "/projects/growdrill-stores.png",
    },
    {
      title: "AXI",
      href: "",
      status: "개발 완료",
      description:
        "Oracle 데이터베이스 이전이나 업그레이드 전, SQL을 재실행해 실행 계획과 수행 시간을 비교합니다.",
      technologies: ["Rust", "Tauri", "React", "TypeScript", "Oracle"],
      image: "/projects/axi.jpg",
    },
    {
      title: "BASSI(빠시)",
      href: "https://bassi.gg",
      status: "운영 중",
      description:
        "자원을 모아 무기와 요새를 만들고 팀원과 함께 좀비로부터 넥서스를 지키는 브라우저 게임입니다.",
      technologies: ["Three.js", "TypeScript", "Go"],
      image: "/projects/bassi.jpg",
    },
    {
      title: "버그헌터",
      href: "",
      status: "내부 운영 중",
      description:
        "여러 Claude 에이전트가 사내 데스크톱 앱 코드를 분석하고 버그를 자동으로 재현하고 수정합니다.",
      technologies: ["Claude Code", "Node.js", "Go", "React", "PostgreSQL"],
      image: "/projects/bughunter.jpg",
    },
    {
      title: "PPT 리모컨",
      href: "https://pptremote.devho.net",
      status: "2인 공동 개발",
      description:
        "같은 와이파이에서 휴대폰이나 스마트워치로 PC 슬라이드를 넘기는 앱으로, 기획과 프론트엔드 개발을 담당했습니다.",
      technologies: ["Kotlin", "Swift", "C#"],
      image: "/projects/pptremote.png",
    },
    {
      title: "열 손가락 타법 연습기",
      href: "https://docs.google.com/document/d/1Ah88j3vgUG9Fk0FduQ-oPLHlKJruBZTWOFeWRuv68d8/edit?usp=sharing",
      status: "2022년 중3",
      description:
        "웹캠으로 손가락 끝의 움직임을 추적해 올바른 손가락으로 키를 눌렀는지 알려 주는 프로그램입니다.",
      technologies: ["Python", "OpenCV", "MediaPipe"],
      image: "/projects/typing-report.jpg",
      linkLabel: "보고서",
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
    { year: "2025", title: "경기도 청소년 창업경진대회 1위" },
    { year: "2025", title: "벤처창업경진대회 장려상" },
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
    email: "contact@devho.net",
    github: "https://github.com/velo1203",
  },

  labels: {
    work: "경력",
    projects: "대표 프로젝트",
    moreProjects: "그 외 프로젝트 120개 이상 진행",
    website: "웹사이트",
    awards: "수상",
    skills: "기술",
    education: "학력",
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
