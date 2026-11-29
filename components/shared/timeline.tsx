import type { TimelineEntry } from "@/types/timeline";
import { TimelineItem } from "@/components/shared/timeline-item";

interface TimelineProps {
  entries: readonly TimelineEntry[];
  label: string;
}

export function Timeline({ entries, label }: TimelineProps) {
  return (
    <div data-gsap-timeline className="relative mt-8">
      <span
        aria-hidden="true"
        data-gsap-line
        className="absolute left-0 top-0 h-full w-px origin-top bg-border"
      />
      <ol aria-label={label} className="relative space-y-8 pl-6">
        {entries.map((entry) => (
          <TimelineItem
            key={`${entry.title}-${entry.organization}`}
            entry={entry}
          />
        ))}
      </ol>
    </div>
  );
}
