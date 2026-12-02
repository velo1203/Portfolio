import { DATA } from "@/data/resume";
import { Timeline, TimelineItem, TimelineConnectItem } from "@/components/timeline";

export default function AwardsSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-4">
      <h2 className="text-xl font-bold">{DATA.labels.awards}</h2>
      <Timeline className="p-0 pt-2">
        {DATA.awards.map((award) => (
          <TimelineItem
            key={award.title}
            className="w-full flex items-start justify-between gap-6"
          >
            <TimelineConnectItem className="flex items-start justify-center">
              <div className="size-3 mt-1 bg-card z-10 shrink-0 rounded-full border ring-4 ring-background" />
            </TimelineConnectItem>
            <div className="flex flex-1 flex-col justify-start gap-1.5 min-w-0">
              <time className="text-xs tabular-nums text-muted-foreground">
                {award.year}
              </time>
              <h3 className="font-semibold leading-snug">{award.title}</h3>
            </div>
          </TimelineItem>
        ))}
      </Timeline>
    </div>
  );
}
