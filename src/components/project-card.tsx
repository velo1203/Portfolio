/* eslint-disable @next/next/no-img-element */
import { Badge } from "@/components/ui/badge";
import { Icons } from "@/components/icons";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

export interface ProjectLink {
  label: string;
  href: string;
  icon: "globe" | "apple" | "googlePlay";
}

interface Props {
  title: string;
  href: string;
  status: string;
  description: string;
  tags: readonly string[];
  image: string;
  linkLabel: string;
  links?: readonly ProjectLink[];
  className?: string;
}

export function ProjectCard({
  title,
  href,
  status,
  description,
  tags,
  image,
  linkLabel,
  links,
  className,
}: Props) {
  const badges: readonly ProjectLink[] =
    links ?? (href ? [{ label: linkLabel, href, icon: "globe" }] : []);

  // 이미지가 없으면 제목을 크게 그린 면으로 채운다.
  const cover = image ? (
    <img src={image} alt="" className="w-full aspect-[2/1] object-cover object-left-top" />
  ) : (
    <div className="relative w-full aspect-[2/1] bg-muted flex items-center justify-center overflow-hidden">
      <span className="text-3xl font-semibold tracking-tighter text-foreground/80">
        {title}
      </span>
    </div>
  );

  return (
    <div
      className={cn(
        "group flex flex-col h-full border border-border rounded-xl overflow-hidden transition-all duration-200",
        href && "hover:ring-2 hover:ring-muted",
        className
      )}
    >
      <div className="relative shrink-0 border-b">
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className="block" tabIndex={-1}>
            {cover}
          </a>
        ) : (
          cover
        )}
        {badges.length > 0 && (
          <div className="absolute top-2 right-2 flex flex-wrap justify-end gap-1.5">
            {badges.map((link) => {
              const Icon = Icons[link.icon];
              return (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title} ${link.label}`}
                  title={links ? link.label : undefined}
                >
                  <Badge className="flex items-center gap-1.5 text-xs bg-black text-white hover:bg-black/90">
                    <Icon className="size-3" />
                    {/* 링크가 여럿이면 그림 제목을 가리지 않게 아이콘만 둔다. */}
                    {!links && link.label}
                  </Badge>
                </a>
              );
            })}
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h3 className="font-semibold">{title}</h3>
            <span className="text-xs text-muted-foreground">{status}</span>
          </div>
          {href && (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
              aria-label={`${title} ${linkLabel}`}
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          )}
        </div>
        <p className="text-xs flex-1 text-pretty leading-relaxed text-muted-foreground">
          {description}
        </p>
        <div className="flex flex-wrap gap-1 mt-auto">
          {tags.map((tag) => (
            <Badge
              key={tag}
              className="text-[11px] font-medium border border-border h-6 w-fit px-2"
              variant="outline"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
