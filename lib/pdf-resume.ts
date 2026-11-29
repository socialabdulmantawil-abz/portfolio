import { education } from "@/lib/education";
import { experience } from "@/lib/experience";
import { profile } from "@/lib/profile";
import { projects } from "@/lib/projects";
import { skillGroups } from "@/lib/skills";

type FontKey = "regular" | "bold" | "italic";

const PAGE_WIDTH = 612; // US Letter width in points
const PAGE_HEIGHT = 792; // US Letter height in points
const MARGIN_X = 48;
const MARGIN_TOP = 48;
const MARGIN_BOTTOM = 48;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2;

const COLORS = {
  ink: "0.078 0.129 0.212", // #142136
  muted: "0.361 0.420 0.490", // #5C6B7D
  accent: "0.204 0.490 0.455", // #347D74
  rule: "0.831 0.867 0.906", // #D4DDE7
} as const;

// Standard Type 1 Helvetica width metrics (1/1000 em) for ASCII 32..126
const HELVETICA_REGULAR_WIDTHS: readonly number[] = [
  278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278,
  278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584,
  584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556,
  833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278,
  278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222,
  500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500,
  500, 334, 260, 334, 584,
];

const HELVETICA_BOLD_WIDTHS: readonly number[] = [
  278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278,
  278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 333, 333, 584, 584,
  584, 611, 975, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611,
  833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 333,
  278, 333, 584, 556, 333, 556, 611, 556, 611, 556, 333, 611, 611, 278, 278,
  556, 278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556,
  500, 389, 280, 389, 584,
];

function sanitizePdfText(input: string): string {
  return input
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\u2026/g, "...")
    .replace(/\u00A0/g, " ")
    .replace(/[^\x20-\x7E]/g, " ");
}

function escapePdfString(input: string): string {
  return sanitizePdfText(input)
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function measureTextWidth(text: string, font: FontKey, size: number): number {
  const table =
    font === "bold" ? HELVETICA_BOLD_WIDTHS : HELVETICA_REGULAR_WIDTHS;
  const safe = sanitizePdfText(text);
  let total = 0;

  for (let i = 0; i < safe.length; i += 1) {
    const code = safe.charCodeAt(i);
    const width = code >= 32 && code <= 126 ? table[code - 32] : 556;
    total += width;
  }

  return (total / 1000) * size;
}

function wrapText(
  text: string,
  font: FontKey,
  size: number,
  maxWidth: number
): string[] {
  const words = sanitizePdfText(text).trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) {
    return [];
  }

  const lines: string[] = [];
  let currentLine = words[0];

  for (let i = 1; i < words.length; i += 1) {
    const candidate = `${currentLine} ${words[i]}`;
    if (measureTextWidth(candidate, font, size) <= maxWidth) {
      currentLine = candidate;
    } else {
      lines.push(currentLine);
      currentLine = words[i];
    }
  }

  lines.push(currentLine);
  return lines;
}

function pdfFontResource(font: FontKey): string {
  if (font === "bold") return "F2";
  if (font === "italic") return "F3";
  return "F1";
}

class PdfDocumentBuilder {
  private pages: string[][] = [[]];
  private y = PAGE_HEIGHT - MARGIN_TOP;

  private get currentCommands(): string[] {
    return this.pages[this.pages.length - 1];
  }

  get cursorY(): number {
    return this.y;
  }

  newPage(): void {
    this.pages.push([]);
    this.y = PAGE_HEIGHT - MARGIN_TOP;
  }

  ensureSpace(requiredHeight: number): void {
    if (this.y - requiredHeight < MARGIN_BOTTOM) {
      this.newPage();
    }
  }

  moveDown(points: number): void {
    this.y -= points;
  }

  drawText(
    text: string,
    x: number,
    y: number,
    options: { font?: FontKey; size?: number; color?: string } = {}
  ): void {
    const font = options.font ?? "regular";
    const size = options.size ?? 10;
    const color = options.color ?? COLORS.ink;
    const fontRef = pdfFontResource(font);

    this.currentCommands.push(
      `BT /${fontRef} ${size} Tf ${color} rg 1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm (${escapePdfString(text)}) Tj ET`
    );
  }

  drawRightAlignedText(
    text: string,
    rightX: number,
    y: number,
    options: { font?: FontKey; size?: number; color?: string } = {}
  ): void {
    const font = options.font ?? "regular";
    const size = options.size ?? 10;
    const width = measureTextWidth(text, font, size);
    this.drawText(text, rightX - width, y, options);
  }

  drawHorizontalRule(y: number, color: string = COLORS.rule, width = 0.75): void {
    this.currentCommands.push(
      `q ${color} RG ${width.toFixed(2)} w ${MARGIN_X.toFixed(2)} ${y.toFixed(2)} m ${(PAGE_WIDTH - MARGIN_X).toFixed(2)} ${y.toFixed(2)} l S Q`
    );
  }

  drawWrappedLines(
    lines: readonly string[],
    x: number,
    options: {
      font?: FontKey;
      size?: number;
      lineHeight?: number;
      color?: string;
    } = {}
  ): void {
    const lineHeight = options.lineHeight ?? 14;
    for (const line of lines) {
      this.ensureSpace(lineHeight);
      this.drawText(line, x, this.y, options);
      this.y -= lineHeight;
    }
  }

  drawSectionHeader(title: string): void {
    this.ensureSpace(34);
    this.y -= 6;
    this.drawText(title.toUpperCase(), MARGIN_X, this.y, {
      font: "bold",
      size: 10.5,
      color: COLORS.accent,
    });
    this.y -= 5;
    this.drawHorizontalRule(this.y, COLORS.rule, 0.8);
    this.y -= 13;
  }

  toPdfBytes(): Uint8Array {
    const objects: string[] = [];

    // 1: Catalog, 2: Pages, 3..5: Fonts
    const fontRegularObj = 3;
    const fontBoldObj = 4;
    const fontItalicObj = 5;

    objects.push("<< /Type /Catalog /Pages 2 0 R >>");
    const firstPageObjId = 6;
    const pageObjIds = this.pages.map((_, idx) => firstPageObjId + idx * 2);
    objects.push(
      `<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${this.pages.length} >>`
    );
    objects.push(
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"
    );
    objects.push(
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"
    );
    objects.push(
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>"
    );

    for (let i = 0; i < this.pages.length; i += 1) {
      const contentObjId = firstPageObjId + i * 2 + 1;
      const stream = this.pages[i].join("\n");
      objects.push(
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}] /Resources << /Font << /F1 ${fontRegularObj} 0 R /F2 ${fontBoldObj} 0 R /F3 ${fontItalicObj} 0 R >> >> /Contents ${contentObjId} 0 R >>`
      );
      objects.push(
        `<< /Length ${Buffer.byteLength(stream, "latin1")} >>\nstream\n${stream}\nendstream`
      );
    }

    const chunks: string[] = ["%PDF-1.4\n"];
    const offsets: number[] = [0];
    let byteOffset = Buffer.byteLength(chunks[0], "latin1");

    for (let i = 0; i < objects.length; i += 1) {
      offsets.push(byteOffset);
      const objStr = `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
      chunks.push(objStr);
      byteOffset += Buffer.byteLength(objStr, "latin1");
    }

    const xrefOffset = byteOffset;
    const xrefLines: string[] = [
      `xref\n0 ${objects.length + 1}\n`,
      "0000000000 65535 f \n",
    ];

    for (let i = 1; i < offsets.length; i += 1) {
      xrefLines.push(`${String(offsets[i]).padStart(10, "0")} 00000 n \n`);
    }

    chunks.push(xrefLines.join(""));
    chunks.push(
      `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`
    );

    return Uint8Array.from(Buffer.from(chunks.join(""), "latin1"));
  }
}

export function buildResumePdf(): Uint8Array {
  const doc = new PdfDocumentBuilder();
  const rightEdge = PAGE_WIDTH - MARGIN_X;

  // Header
  doc.drawText(profile.name, MARGIN_X, doc.cursorY, {
    font: "bold",
    size: 20,
    color: COLORS.ink,
  });
  doc.moveDown(18);

  const contactLineParts: string[] = [
    profile.role,
    ...profile.socialProfiles.map((item) => `${item.label}: ${item.href}`),
  ];
  const contactLines = wrapText(
    contactLineParts.join("  |  "),
    "regular",
    9.5,
    CONTENT_WIDTH
  );
  doc.drawWrappedLines(contactLines, MARGIN_X, {
    font: "regular",
    size: 9.5,
    lineHeight: 12.5,
    color: COLORS.muted,
  });
  doc.moveDown(2);
  doc.drawHorizontalRule(doc.cursorY, COLORS.accent, 1.25);
  doc.moveDown(14);

  // Summary
  doc.drawSectionHeader("Summary");
  const summaryLines = wrapText(profile.about, "regular", 9.8, CONTENT_WIDTH);
  doc.drawWrappedLines(summaryLines, MARGIN_X, {
    font: "regular",
    size: 9.8,
    lineHeight: 13.5,
    color: COLORS.ink,
  });
  doc.moveDown(6);

  // Technical Skills
  doc.drawSectionHeader("Technical Skills");
  for (const group of skillGroups) {
    const label = `${group.category}: `;
    const labelWidth = measureTextWidth(label, "bold", 9.5);
    const values = group.skills.join(", ");
    const valueLines = wrapText(
      values,
      "regular",
      9.5,
      CONTENT_WIDTH - labelWidth
    );
    const neededHeight = Math.max(1, valueLines.length) * 13 + 2;
    doc.ensureSpace(neededHeight);

    doc.drawText(label, MARGIN_X, doc.cursorY, {
      font: "bold",
      size: 9.5,
      color: COLORS.ink,
    });
    if (valueLines.length > 0) {
      doc.drawText(valueLines[0], MARGIN_X + labelWidth, doc.cursorY, {
        font: "regular",
        size: 9.5,
        color: COLORS.ink,
      });
    }
    doc.moveDown(13);

    for (let i = 1; i < valueLines.length; i += 1) {
      doc.drawText(valueLines[i], MARGIN_X + labelWidth, doc.cursorY, {
        font: "regular",
        size: 9.5,
        color: COLORS.ink,
      });
      doc.moveDown(13);
    }
  }
  doc.moveDown(6);

  // Projects (automatically reflects every entry in lib/projects.ts)
  doc.drawSectionHeader("Projects");
  const orderedProjects = [...projects].sort(
    (a, b) => Number(b.featured) - Number(a.featured)
  );

  for (const project of orderedProjects) {
    const descLines = wrapText(
      project.description,
      "regular",
      9.3,
      CONTENT_WIDTH - 10
    );
    const techText = `Tech: ${project.technologies.join(", ")}`;
    const techLines = wrapText(techText, "italic", 8.8, CONTENT_WIDTH - 10);
    const linkParts: string[] = [];
    if (project.demoUrl) linkParts.push(`Demo: ${project.demoUrl}`);
    if (project.repositoryUrl) linkParts.push(`Repo: ${project.repositoryUrl}`);
    const linkLines =
      linkParts.length > 0
        ? wrapText(linkParts.join("  |  "), "regular", 8.5, CONTENT_WIDTH - 10)
        : [];

    const blockHeight =
      14 + descLines.length * 12.5 + techLines.length * 11.5 + linkLines.length * 11 + 8;
    doc.ensureSpace(blockHeight);

    doc.drawText(project.name, MARGIN_X, doc.cursorY, {
      font: "bold",
      size: 10,
      color: COLORS.ink,
    });
    const metaRight = project.featured
      ? `${project.category}  |  Featured`
      : project.category;
    doc.drawRightAlignedText(metaRight, rightEdge, doc.cursorY, {
      font: "regular",
      size: 8.8,
      color: COLORS.muted,
    });
    doc.moveDown(13);

    doc.drawWrappedLines(descLines, MARGIN_X + 10, {
      font: "regular",
      size: 9.3,
      lineHeight: 12.5,
      color: COLORS.ink,
    });
    doc.drawWrappedLines(techLines, MARGIN_X + 10, {
      font: "italic",
      size: 8.8,
      lineHeight: 11.5,
      color: COLORS.muted,
    });
    if (linkLines.length > 0) {
      doc.drawWrappedLines(linkLines, MARGIN_X + 10, {
        font: "regular",
        size: 8.5,
        lineHeight: 11,
        color: COLORS.accent,
      });
    }
    doc.moveDown(6);
  }

  // Experience
  doc.drawSectionHeader("Experience");
  for (const entry of experience) {
    const detailLineGroups = (entry.details ?? []).map((detail) =>
      wrapText(detail, "regular", 9.3, CONTENT_WIDTH - 18)
    );
    const totalDetailLines = detailLineGroups.reduce(
      (sum, lines) => sum + lines.length,
      0
    );
    const orgLine = [entry.organization, entry.organizationDetail, entry.location]
      .filter(Boolean)
      .join(" - ");
    const orgLines = orgLine
      ? wrapText(orgLine, "italic", 9.2, CONTENT_WIDTH)
      : [];
    const blockHeight =
      14 + orgLines.length * 13 + totalDetailLines * 12.5 + 8;
    doc.ensureSpace(blockHeight);

    doc.drawText(entry.title, MARGIN_X, doc.cursorY, {
      font: "bold",
      size: 10,
      color: COLORS.ink,
    });
    doc.drawRightAlignedText(entry.period, rightEdge, doc.cursorY, {
      font: "regular",
      size: 9,
      color: COLORS.muted,
    });
    doc.moveDown(12.5);

    if (orgLines.length > 0) {
      doc.drawWrappedLines(orgLines, MARGIN_X, {
        font: "italic",
        size: 9.2,
        lineHeight: 13,
        color: COLORS.muted,
      });
    }

    for (const lines of detailLineGroups) {
      for (let i = 0; i < lines.length; i += 1) {
        doc.ensureSpace(12.5);
        if (i === 0) {
          doc.drawText("-", MARGIN_X + 6, doc.cursorY, {
            font: "bold",
            size: 9.3,
            color: COLORS.accent,
          });
        }
        doc.drawText(lines[i], MARGIN_X + 16, doc.cursorY, {
          font: "regular",
          size: 9.3,
          color: COLORS.ink,
        });
        doc.moveDown(12.5);
      }
    }
    doc.moveDown(6);
  }

  // Education
  doc.drawSectionHeader("Education");
  for (const entry of education) {
    const orgParts = [
      entry.organization,
      entry.organizationDetail,
      entry.location,
    ].filter(Boolean);
    const orgLines =
      orgParts.length > 0
        ? wrapText(orgParts.join(" - "), "regular", 9.2, CONTENT_WIDTH)
        : [];
    const blockHeight = 14 + orgLines.length * 12.5 + 6;
    doc.ensureSpace(blockHeight);

    doc.drawText(entry.title, MARGIN_X, doc.cursorY, {
      font: "bold",
      size: 10,
      color: COLORS.ink,
    });
    doc.drawRightAlignedText(entry.period, rightEdge, doc.cursorY, {
      font: "regular",
      size: 9,
      color: COLORS.muted,
    });
    doc.moveDown(12.5);

    if (orgLines.length > 0) {
      doc.drawWrappedLines(orgLines, MARGIN_X, {
        font: "regular",
        size: 9.2,
        lineHeight: 12.5,
        color: COLORS.muted,
      });
    }
    doc.moveDown(4);
  }

  return doc.toPdfBytes();
}
