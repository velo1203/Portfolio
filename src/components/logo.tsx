import { cn } from "@/lib/utils";

// devho 로고. 블록은 글자색, 안쪽은 배경색으로 칠해서
// 밝은 테마에서는 검은 블록, 어두운 테마에서는 흰 블록이 된다.

export function Logo({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("text-foreground", className)}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <rect width="64" height="64" rx="10" className="fill-current" />
      <g
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-background"
      >
        <path d="M10 18l6 5.5-6 5.5" />
        <path d="M19 29h7" />
      </g>
      <text
        x="9"
        y="47"
        className="fill-background"
        style={{ fontFamily: "var(--font-geist)", fontWeight: 400, fontSize: 17, letterSpacing: -0.6 }}
      >
        devho
      </text>
    </svg>
  );
}

// 작은 자리(파비콘, 경력 줄)에서 쓰는 아이콘만 있는 모양
export function LogoIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("text-foreground", className)} aria-hidden>
      <rect width="64" height="64" rx="14" className="fill-current" />
      <g
        fill="none"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-background"
      >
        <path d="M17 18l13 14-13 14" />
        <path d="M34 46h14" />
      </g>
    </svg>
  );
}
