import { FolderKanban } from "lucide-react";
import { Container } from "@/components/shared/container";
import { ProjectCard } from "@/components/shared/project-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { Section } from "@/components/shared/section";
import { projects } from "@/lib/projects";

export function Projects() {
  return (
    <Section
      id="projects"
      aria-labelledby="projects-title"
      className="bg-background"
    >
      <Container>
        <SectionHeading
          icon={FolderKanban}
          title="Projects"
          description="A selection of projects across AI, productivity, finance, collaboration, and sustainability."
          titleId="projects-title"
        />
        <div
          data-gsap-stagger
          className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
        >
          {projects.map((project) => (
            <div key={project.slug} data-gsap-item className="h-full">
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
