import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { MotionInteraction } from "@/components/shared/motion-interaction";
import {
  TechnologyIcon,
  TechnologyTooltip,
} from "@/components/shared/technology-icon";
import { Badge } from "@/components/ui/badge";

interface SkillCardProps {
  category: string;
  skills: readonly string[];
}

export function SkillCard({ category, skills }: SkillCardProps) {
  return (
    <MotionInteraction className="h-full" hoverLift pressFeedback>
      <Card className="h-full transition-[box-shadow] duration-200 hover:ring-primary/25">
        <CardHeader>
          <h3 className="font-heading text-base font-semibold">{category}</h3>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <TechnologyTooltip
              key={skill}
              technology={skill}
              renderAs="span"
              className="group cursor-help"
            >
              <Badge
                variant="secondary"
                className="h-auto gap-2 overflow-visible px-2.5 py-1 transition-colors duration-200 group-hover:border-primary/40 group-hover:bg-accent group-hover:text-foreground dark:group-hover:border-primary dark:group-hover:bg-primary dark:group-hover:text-primary-foreground"
              >
                <TechnologyIcon
                  technology={skill}
                  size={14}
                  invertOnHover={false}
                />
                {skill}
              </Badge>
            </TechnologyTooltip>
          ))}
        </CardContent>
      </Card>
    </MotionInteraction>
  );
}
