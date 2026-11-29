"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { Project } from "@/data/projects";
import { useMediaQuery } from "@/lib/useMediaQuery";
import TechLogo from "../ui/TechLogo";
import ProjectMotif from "./ProjectMotif";
import styles from "./ProjectRow.module.css";

/**
 * One row of the selected-work index.
 *
 * Extracted from SelectedWork so the list itself can stay a server component
 * and only the interactive part crosses the client boundary — the row's content
 * is still rendered on the server, this file adds behaviour to it.
 *
 * Only the artwork and its light move. The link and its text stay in place.
 */
const ProjectRow = ({
  project,
  index,
}: {
  project: Project;
  index: number;
}) => {
  const art = useRef<HTMLDivElement>(null);
  const light = useRef<HTMLSpanElement>(null);
  const bounds = useRef<{
    left: number;
    top: number;
    width: number;
    height: number;
  } | null>(null);
  const canTilt = useMediaQuery(
    "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  );

  const onPointerMove = (event: React.PointerEvent<HTMLLIElement>) => {
    if (!canTilt || event.pointerType !== "mouse") return;

    if (!bounds.current) {
      const { left, top, width, height } =
        event.currentTarget.getBoundingClientRect();
      bounds.current = {
        left: left + window.scrollX,
        top: top + window.scrollY,
        width,
        height,
      };
    }
    const { left, top, width, height } = bounds.current;
    const x = event.pageX - left;
    const y = event.pageY - top;
    if (light.current)
      light.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    if (art.current) {
      const pitch = (0.5 - y / height) * 15;
      const yaw = (x / width - 0.5) * 18;
      art.current.style.transform = `rotateX(${pitch}deg) rotateY(${yaw}deg) scale(1.025)`;
    }
  };

  const reset = () => {
    bounds.current = null;
    art.current?.style.removeProperty("transform");
    light.current?.style.removeProperty("transform");
  };

  return (
    <li
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      data-cursor="Read case study"
      className={`group relative isolate overflow-hidden rounded-panel border border-hairline bg-canvas-elevated md:rounded-none md:border-0 md:border-b md:bg-transparent ${styles.row}`}
    >
      <span ref={light} aria-hidden="true" className={styles.light} />

      <Link
        href={`/work/${project.slug}`}
        className="relative grid gap-x-8 gap-y-5 p-4 transition-colors active:bg-canvas md:grid-cols-[3rem_minmax(0,1fr)] md:px-0 md:py-10 md:active:bg-transparent lg:grid-cols-[3rem_minmax(0,1fr)_14rem] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-brand"
      >
        <span
          aria-hidden="true"
          className="hidden font-mono text-body-sm tabular-nums text-faint transition-colors duration-300 group-hover:text-accent-brand md:block md:pt-2"
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        <div className="min-w-0">
          <div className="flex items-center justify-between gap-3 md:flex-wrap md:items-baseline md:gap-x-6 md:gap-y-2">
            <h3 className="min-w-0 text-2xl font-semibold tracking-tight text-ink [overflow-wrap:anywhere] md:text-3xl">
              {project.title}
            </h3>

            <span className="inline-flex size-8 shrink-0 items-center justify-center gap-1.5 rounded-full border border-hairline font-mono text-body-sm text-body transition-colors group-hover:text-accent-brand md:size-auto md:rounded-none md:border-0 md:text-mute">
              <span className="sr-only md:not-sr-only">Read case study</span>
              <ArrowRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
              />
            </span>
          </div>

          <p className="mt-2 font-mono text-body-sm text-faint">
            {project.year} · {project.role}
          </p>

          <p className="mt-3 max-w-2xl text-body-lg leading-relaxed text-body md:mt-4 md:text-body-md">
            {project.summary}
          </p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <TechLogo key={tech} name={tech} />
            ))}
          </ul>
        </div>

        {/* Generated per project, not a screenshot stand-in — see ProjectMotif.
            It gives the row a visual anchor and makes the list scannable by
            shape as well as by title. Hidden below lg: at narrow widths it
            would push the actual content down. */}
        <div className={`hidden self-center lg:block ${styles.perspective}`}>
          <div
            ref={art}
            className={`aspect-[16/10] overflow-hidden rounded-card border border-hairline bg-canvas-elevated p-1 ${styles.art}`}
          >
            <ProjectMotif slug={project.slug} cols={22} rows={12} />
          </div>
        </div>
      </Link>
      {project.slug === "novastudio" && (
        <a href="#inside-novastudio" className="relative mb-5 ml-4 inline-flex min-h-11 items-center rounded-button border border-hairline px-4 text-body-sm text-accent-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-brand md:ml-20">Explore inside NovaStudio</a>
      )}
    </li>
  );
};

export default ProjectRow;
