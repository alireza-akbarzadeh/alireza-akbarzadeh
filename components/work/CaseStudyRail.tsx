"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

export type RailItem = { id: string; label: string };

/**
 * Sticky section index for a case study.
 *
 * A detail page runs long — context, four breakdown panels, a stack listing —
 * and a reviewer skimming for one thing ("what did they actually decide?")
 * shouldn't have to scroll to find out what's on the page. The rail turns the
 * structure into navigation and doubles as a position indicator.
 *
 * The desktop index stays alongside the article. On phones it opens inline.
 */
const CaseStudyRail = ({ items }: { items: RailItem[] }) => {
  const [active, setActive] = useState<string | null>(null);
  const mobileIndex = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const targets = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (targets.length === 0) return;

    // Biased to the upper third: an entry becomes active when it reaches
    // reading position, not when its first pixel clears the fold.
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          )[0];

        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [items]);

  return (
    <>
      <details
        ref={mobileIndex}
        className="group order-1 rounded-panel border border-hairline bg-canvas-elevated lg:hidden"
      >
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-panel px-4 py-2 text-base font-semibold text-ink focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-brand [&::-webkit-details-marker]:hidden">
          On this page
          <ChevronDown
            aria-hidden="true"
            className="size-4 text-body transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
          />
        </summary>
        <ul className="border-t border-hairline px-2 py-1">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? "location" : undefined}
                className="flex min-h-11 items-center rounded-card px-3 py-2 text-base text-body focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-brand active:bg-canvas aria-[current=location]:text-accent-brand"
                onClick={() => {
                  if (mobileIndex.current) mobileIndex.current.open = false;
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </details>
      <nav
        aria-label="On this page"
        className="sticky top-32 hidden max-h-[calc(100svh-10rem)] overflow-y-auto lg:block"
      >
        <p className="font-mono text-mono-eyebrow uppercase tracking-widest text-faint">
          On this page
        </p>

        <ul className="mt-5 space-y-px border-l border-hairline">
          {items.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "-ml-px block border-l py-2 pl-4 text-body-md transition-colors",
                    "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-accent-brand",
                    "focus-visible:ring-offset-4 focus-visible:ring-offset-canvas",
                    isActive
                      ? "border-accent-brand text-ink"
                      : "border-transparent text-mute hover:border-hairline hover:text-body",
                  )}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
};

export default CaseStudyRail;
