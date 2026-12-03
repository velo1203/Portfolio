import { cn } from "@/lib/utils";

// devho 로고 아이콘(경력의 devho studio 줄). 블록은 글자색, 안쪽은 배경색으로 칠해서
// 밝은 테마에서는 검은 블록, 어두운 테마에서는 흰 블록이 된다.
// 글자가 들어간 전체 로고는 tools/brand/og.html에 있다.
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
