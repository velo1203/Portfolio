"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Timeline, TimelineConnectItem, TimelineItem } from "@/components/timeline";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

// 수상 목록과 같은 세로선 모양. 줄을 누르면 설명이 펼쳐진다.
export default function WorkSection() {
  return (
    <Accordion type="single" collapsible className="w-full">
      <Timeline className="p-0 pt-2">
        {DATA.work.map((work) => (
          <AccordionItem key={work.company} value={work.company} className="border-b-0">
            <TimelineItem className="w-full flex items-start justify-between gap-6">
              <TimelineConnectItem className="flex items-start justify-center">
                <div className="size-3 mt-1 bg-card z-10 shrink-0 rounded-full border ring-4 ring-background" />
              </TimelineConnectItem>
              <div className="flex flex-1 flex-col gap-2 min-w-0">
                <AccordionTrigger className="hover:no-underline p-0 cursor-pointer rounded-none group/trigger [&>svg]:hidden">
                  <div className="flex flex-col gap-1.5 text-left">
                    <span className="text-xs tabular-nums text-muted-foreground">
                      {work.period}
                    </span>
                    <span className="font-semibold leading-snug flex items-center gap-2">
                      {work.company}
                      {"badge" in work && (
                        <Badge
                          variant="outline"
                          className="h-5 px-1.5 text-[11px] font-medium text-muted-foreground"
                        >
                          {work.badge}
                        </Badge>
                      )}
                      <span className="relative inline-flex items-center w-3.5 h-3.5">
                        <ChevronRight
                          className={cn(
                            "absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-300 ease-out",
                            "translate-x-0 opacity-0",
                            "group-hover/trigger:translate-x-1 group-hover/trigger:opacity-100",
                            "group-data-[state=open]/trigger:opacity-0 group-data-[state=open]/trigger:translate-x-0"
                          )}
                        />
                        <ChevronDown
                          className={cn(
                            "absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-200",
                            "opacity-0 rotate-0",
                            "group-data-[state=open]/trigger:opacity-100 group-data-[state=open]/trigger:rotate-180"
                          )}
                        />
                      </span>
                    </span>
                    <span className="text-sm font-normal text-muted-foreground">
                      {work.title}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="p-0 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {work.description}
                </AccordionContent>
              </div>
            </TimelineItem>
          </AccordionItem>
        ))}
      </Timeline>
    </Accordion>
  );
}
