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
      className={`group relative isolate overflow-hidden border-b border-hairline ${styles.row}`}
    >
      <span ref={light} aria-hidden="true" className={styles.light} />

      <Link
        href={`/work/${project.slug}`}
        className="relative grid gap-x-8 gap-y-5 py-10 md:grid-cols-[3rem_minmax(0,1fr)] lg:grid-cols-[3rem_minmax(0,1fr)_14rem] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-brand"
      >
        <span
          aria-hidden="true"
          className="hidden font-mono text-body-sm tabular-nums text-faint transition-colors duration-300 group-hover:text-accent-brand md:block md:pt-2"
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h3 className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">
              {project.title}
            </h3>

            <span className="inline-flex items-center gap-1.5 font-mono text-body-sm text-mute transition-colors group-hover:text-accent-brand">
              Read case study
              <ArrowRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
              />
            </span>
          </div>

          <p className="mt-2 font-mono text-body-sm text-faint">
            {project.year} · {project.role}
          </p>

          <p className="mt-4 max-w-2xl text-body-md leading-relaxed text-body">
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
    </li>
  );
};

export default ProjectRow;
