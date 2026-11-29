import { Mail } from "lucide-react";
import { ContactForm } from "@/components/shared/contact-form";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { SocialLinks } from "@/components/shared/social-links";
import { MotionInteraction } from "@/components/shared/motion-interaction";

const contactEmail = "social.abdulmantawil@gmail.com";

export function Contact() {
  return (
    <Section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-surface"
    >
      <Container>
        <SectionHeading
          eyebrow="Get in touch"
          title="Contact"
          description="Have a project in mind or want to connect? Send me a message."
          titleId="contact-title"
        />

        <div
          data-gsap-reveal
          className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12"
        >
          <div className="space-y-6">
            <div className="space-y-3">
              <h3 className="font-heading text-xl font-semibold">
                Let&apos;s start a conversation
              </h3>
              <p className="text-muted-foreground">
                Use the form or reach me directly by email. You can also find
                me on GitHub.
              </p>
            </div>

            <MotionInteraction className="inline-flex" hoverLift pressFeedback>
              <a
                href={`mailto:${contactEmail}`}
                className="inline-flex min-h-11 items-center gap-3 rounded-md text-sm font-medium text-foreground transition-colors hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                <Mail aria-hidden="true" className="size-5 text-primary" />
                {contactEmail}
              </a>
            </MotionInteraction>

            <SocialLinks />
          </div>

          <div className="rounded-xl border border-border bg-card p-5 text-card-foreground sm:p-8">
            <ContactForm />
          </div>
        </div>
      </Container>
    </Section>
  );
}
