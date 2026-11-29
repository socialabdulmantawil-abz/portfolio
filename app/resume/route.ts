import { renderToBuffer } from "@react-pdf/renderer";
import { createElement } from "react";
import { ResumeDocument } from "@/components/resume/resume-document";

export async function GET() {
  const pdf = await renderToBuffer(createElement(ResumeDocument));

  return new Response(new Uint8Array(pdf), {
    headers: {
      "Cache-Control": "no-store",
      "Content-Disposition":
        'attachment; filename="abdul-e-mantawil-resume.pdf"',
      "Content-Type": "application/pdf",
    },
  });
}
