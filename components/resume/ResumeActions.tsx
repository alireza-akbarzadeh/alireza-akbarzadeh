"use client";

import { Download, Printer } from "lucide-react";

import { resumeHeader, resumePdfPath } from "@/data/resume";
import { button } from "../ui/Button";

/** Download serves the published CV. Print uses the web résumé's print styles. */
const ResumeActions = () => (
  <div className="flex flex-wrap items-center gap-3 print:hidden">
    <a
      href={resumePdfPath}
      download={`${resumeHeader.name.replace(/\s+/g, "-")}-CV.pdf`}
      className={button({ variant: "primary", shape: "pill", size: "md" })}
    >
      <Download aria-hidden="true" className="h-4 w-4" />
      Download PDF
    </a>

    <button
      type="button"
      onClick={() => window.print()}
      className={button({ variant: "secondary", shape: "pill", size: "md" })}
    >
      <Printer aria-hidden="true" className="h-4 w-4" />
      Print
    </button>
  </div>
);

export default ResumeActions;
