import { buildResumePdf } from "@/lib/pdf-resume";

export async function GET() {
  const pdfBytes = buildResumePdf();
  const body = new Blob([Uint8Array.from(pdfBytes)], {
    type: "application/pdf",
  });

  return new Response(body, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition":
        'attachment; filename="Abdul-E-Mantawil-Resume.pdf"',
      "Cache-Control": "no-store",
    },
  });
}
