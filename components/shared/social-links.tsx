import { MotionInteraction } from "@/components/shared/motion-interaction";
import { TechnologyIcon } from "@/components/shared/technology-icon";

const socialProfiles = [
  {
    label: "GitHub",
    href: "https://github.com/socialabdulmantawil-abz",
    technology: "GitHub",
  },
] as const;

export function SocialLinks() {
  return (
    <nav aria-label="Social profiles" className="flex flex-wrap gap-3">
      {socialProfiles.map(({ label, href, technology }) => (
        <MotionInteraction
          key={label}
          className="inline-flex"
          hoverLift
          pressFeedback
        >
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-md px-2 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
          >
            <TechnologyIcon technology={technology} size={16} />
            {label}
          </a>
        </MotionInteraction>
      ))}
    </nav>
  );
}
