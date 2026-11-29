"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  MotionFocus,
  MotionInteraction,
} from "@/components/shared/motion-interaction";

const formspreeEndpoint = "https://formspree.io/f/myewaoeb";

type FieldName = "name" | "email" | "subject" | "message";
type SubmissionStatus = "idle" | "submitting" | "success" | "error";
type FieldErrors = Partial<Record<FieldName, string>>;
type ValidatableField = HTMLInputElement | HTMLTextAreaElement;

function getFieldError(field: ValidatableField) {
  if (field.validity.valueMissing) {
    return "This field is required.";
  }

  if (field.validity.typeMismatch) {
    return "Enter a valid email address.";
  }

  if (field.validity.tooShort) {
    return `Enter at least ${field.minLength} characters.`;
  }

  if (field.validity.tooLong) {
    return `Use no more than ${field.maxLength} characters.`;
  }

  return "";
}

export function ContactForm() {
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submissionStatus, setSubmissionStatus] =
    useState<SubmissionStatus>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Array.from(
      form.querySelectorAll<ValidatableField>("input, textarea")
    );
    const nextErrors: FieldErrors = {};

    for (const field of fields) {
      const name = field.name as FieldName;
      const error = getFieldError(field);
      if (error) {
        nextErrors[name] = error;
      }
    }

    setFieldErrors(nextErrors);
    setSubmissionStatus("idle");

    if (Object.keys(nextErrors).length > 0) {
      fields.find((field) => nextErrors[field.name as FieldName])?.focus();
      return;
    }

    setSubmissionStatus("submitting");

    try {
      const formData = new FormData(form);
      const subject = formData.get("subject");
      formData.set(
        "_subject",
        typeof subject === "string" && subject.trim()
          ? subject.trim()
          : "New portfolio contact"
      );

      const response = await fetch(formspreeEndpoint, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        setSubmissionStatus("error");
        return;
      }

      form.reset();
      setSubmissionStatus("success");
    } catch {
      setSubmissionStatus("error");
    }
  }

  function getFieldProps(name: FieldName) {
    const error = fieldErrors[name];

    return {
      "aria-invalid": Boolean(error),
      "aria-describedby": error ? `${name}-error` : undefined,
    };
  }

  return (
    <form className="space-y-5" noValidate onSubmit={handleSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <MotionFocus className="space-y-2">
          <label htmlFor="contact-name" className="text-sm font-medium">
            Name
          </label>
          <Input
            id="contact-name"
            name="name"
            autoComplete="name"
            maxLength={100}
            className="h-11"
            required
            {...getFieldProps("name")}
          />
          {fieldErrors.name && (
            <p id="name-error" className="text-sm text-destructive">
              {fieldErrors.name}
            </p>
          )}
        </MotionFocus>

        <MotionFocus className="space-y-2">
          <label htmlFor="contact-email" className="text-sm font-medium">
            Email
          </label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            className="h-11"
            required
            {...getFieldProps("email")}
          />
          {fieldErrors.email && (
            <p id="email-error" className="text-sm text-destructive">
              {fieldErrors.email}
            </p>
          )}
        </MotionFocus>
      </div>

      <MotionFocus className="space-y-2">
        <label htmlFor="contact-subject" className="text-sm font-medium">
          Subject <span className="text-muted-foreground">(optional)</span>
        </label>
        <Input
          id="contact-subject"
          name="subject"
          maxLength={150}
          className="h-11"
          {...getFieldProps("subject")}
        />
        {fieldErrors.subject && (
          <p id="subject-error" className="text-sm text-destructive">
            {fieldErrors.subject}
          </p>
        )}
      </MotionFocus>

      <MotionFocus className="space-y-2">
        <label htmlFor="contact-message" className="text-sm font-medium">
          Message
        </label>
        <Textarea
          id="contact-message"
          name="message"
          rows={6}
          minLength={10}
          maxLength={5000}
          placeholder="How can I help?"
          className="min-h-36 resize-y"
          required
          {...getFieldProps("message")}
        />
        {fieldErrors.message && (
          <p id="message-error" className="text-sm text-destructive">
            {fieldErrors.message}
          </p>
        )}
      </MotionFocus>

      <div aria-live="polite" aria-atomic="true">
        <AnimatePresence mode="wait" initial={false}>
          {submissionStatus === "success" && (
            <motion.p
              key="success"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              role="status"
              className="text-sm text-success"
            >
              Your message was sent successfully. Thank you for reaching out.
            </motion.p>
          )}
          {submissionStatus === "error" && (
            <motion.p
              key="error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              role="alert"
              className="text-sm text-destructive"
            >
              Your message could not be sent. Please try again or email me
              directly.
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <MotionInteraction className="inline-flex" pressFeedback>
        <Button
          type="submit"
          size="lg"
          disabled={submissionStatus === "submitting"}
          className="min-h-11"
        >
          {submissionStatus === "submitting" ? (
            <>
              <LoaderCircle
                aria-hidden="true"
                className="animate-spin motion-reduce:animate-none"
              />
              Sending message
            </>
          ) : (
            <>
              Send message
              <ArrowUpRight
                aria-hidden="true"
                className="transition-transform group-hover/button:translate-x-0.5 group-focus-visible/button:translate-x-0.5"
              />
            </>
          )}
        </Button>
      </MotionInteraction>
    </form>
  );
}
