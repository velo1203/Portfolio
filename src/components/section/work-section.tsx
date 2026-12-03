/* eslint-disable @next/next/no-img-element */
"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DATA } from "@/data/resume";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { LogoIcon } from "@/components/logo";

function Logo({ src, name }: { src: string; name: string }) {
  const ring = "size-8 md:size-10 border rounded-full shadow ring-2 ring-border flex-none overflow-hidden";
  if (src === "devho") {
    return <LogoIcon className={cn(ring, "border-0")} />;
  }
  if (src) {
    return <img src={src} alt="" className={cn(ring, "object-cover")} />;
  }
  return (
    <div
      aria-hidden
      className={cn(ring, "bg-muted flex items-center justify-center text-sm font-semibold text-muted-foreground")}
    >
      {name.slice(0, 1)}
    </div>
  );
}

export default function WorkSection() {
  return (
    <Accordion type="single" collapsible className="w-full grid gap-6">
      {DATA.work.map((work) => (
        <AccordionItem
          key={work.company}
          value={work.company}
          className="w-full border-b-0 grid gap-2"
        >
          <AccordionTrigger className="hover:no-underline p-0 cursor-pointer transition-colors rounded-none group [&>svg]:hidden">
            <div className="flex items-center gap-x-3 justify-between w-full text-left">
              <div className="flex items-center gap-x-3 flex-1 min-w-0">
                <Logo src={work.logoUrl} name={work.company} />
                <div className="flex-1 min-w-0 gap-1 flex flex-col">
                  <div className="font-semibold leading-none flex items-center gap-2">
                    {work.company}
                    <span className="relative inline-flex items-center w-3.5 h-3.5">
                      <ChevronRight
                        className={cn(
                          "absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-300 ease-out",
                          "translate-x-0 opacity-0",
                          "group-hover:translate-x-1 group-hover:opacity-100",
                          "group-data-[state=open]:opacity-0 group-data-[state=open]:translate-x-0"
                        )}
                      />
                      <ChevronDown
                        className={cn(
                          "absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-200",
                          "opacity-0 rotate-0",
                          "group-data-[state=open]:opacity-100 group-data-[state=open]:rotate-180"
                        )}
                      />
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">{work.title}</div>
                </div>
              </div>
              <div className="text-xs tabular-nums text-muted-foreground text-right flex-none">
                {work.period}
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="p-0 ml-11 md:ml-13 text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {"items" in work ? (
              <ul className="grid gap-1.5">
                {work.items.map((item) => (
                  <li key={item.year + item.text} className="flex gap-3">
                    <span className="tabular-nums flex-none">{item.year}</span>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            ) : (
              work.description
            )}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
