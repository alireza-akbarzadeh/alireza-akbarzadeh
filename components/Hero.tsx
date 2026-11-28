"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { heroFacts } from "@/data";
import { featuredProjectPath } from "@/data/projects";
import { DURATION, EASE, STAGGER } from "@/lib/motion";
import { cn } from "@/lib/utils";
import HeroCanvas from "./hero/HeroCanvas";
import { button } from "./ui/Button";
import CountUp from "./ui/CountUp";
import MagneticButton from "./ui/MagneticButton";

gsap.registerPlugin(useGSAP);

/**
 * `min(100svh, 54rem)` rather than a bare `100svh`.
 *
 * On a laptop the two are identical and the hero fills the fold. On a tall
 * window — 1440x1630 is unremarkable on a large display — an uncapped 100svh
 * stretched this section to 1630px and centred ~700px of content inside it,
 * marooning the headline in a void with 460px of dead canvas above and below.
 * Capping the stretch spends the extra height on showing the top of the next
 * section instead, which is also the strongest scroll cue available.
 *
 * It stays a *min*-height, so content that outgrows the cap — large text
 * settings, browser zoom — pushes the section taller rather than overflowing it.
 */
const HERO_HEIGHT =
  "relative isolate flex flex-col pb-8 pt-[calc(5rem+env(safe-area-inset-top))] md:pb-12 lg:min-h-[min(100svh,54rem)]";

/**
 * One line of the headline, in two nested elements.
 *
 * The outer span is the mask and the inner one is what moves: sliding the inner
 * span up from below its own box makes the line appear to be uncovered rather
 * than to fade in, which is the difference between type that arrives and type
 * that is simply there. `overflow-hidden` on a line box also clips descenders —
 * "stay" and "change" both have one — so the mask is given a descender's worth
 * of extra height and then pulled back out of the layout by the same amount.
 */
const Line = ({ children }: { children: React.ReactNode }) => (
  <span className="block overflow-hidden pb-[0.12em] mb-[-0.12em]">
    <span data-animate="line" className="block">
      {children}
    </span>
  </span>
);

const Hero = () => {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Respect the OS setting: reveal everything, skip the choreography.
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-animate]", { opacity: 1, y: 0, yPercent: 0 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: EASE.out, duration: 0.9 },
        });

        tl.from("[data-animate='eyebrow']", {
          opacity: 0,
          y: 12,
          duration: DURATION.base,
        })
          // power4 and a long duration on the headline only: this is the one
          // element allowed to take its time, and the deep ease is what keeps a
          // 100px+ line from feeling like it slams into place.
          .from(
            "[data-animate='line']",
            {
              yPercent: 112,
              duration: DURATION.display,
              ease: EASE.display,
              stagger: STAGGER.loose,
            },
            "-=0.2",
          )
          .from("[data-animate='lede']", { opacity: 0, y: 18 }, "-=0.75")
          .from(
            "[data-animate='cta']",
            { opacity: 0, y: 16, stagger: STAGGER.base },
            "-=0.7",
          )
          .from(
            "[data-animate='fact']",
            { opacity: 0, y: 14, stagger: STAGGER.base },
            "-=0.7",
          )
          .from(
            "[data-animate='scroll']",
            { opacity: 0, duration: DURATION.base },
            "-=0.4",
          );

        return () => tl.kill();
      });
      return () => mm.revert();
    },
    { scope: container },
  );

  return (
    <section ref={container} id="top" className={HERO_HEIGHT}>
      <div className="grid flex-1 items-center lg:grid-cols-[minmax(0,1.16fr)_minmax(0,1fr)]">
        <div className="relative z-10 py-5 md:py-10">
          <p data-animate="eyebrow">
            <span className="inline-flex items-center gap-2.5 rounded-pill border border-hairline bg-canvas-elevated/60 py-1.5 pl-3 pr-4 backdrop-blur-sm">
              <span
                aria-hidden="true"
                className="size-1.5 shrink-0 rounded-full bg-accent-brand"
              />
              <span className="text-mono-eyebrow font-mono uppercase tracking-widest text-body">
                Senior Frontend Engineer · Tehran
              </span>
            </span>
          </p>

          <h1 className="mt-7 text-[clamp(2.25rem,8.6vw,5.5rem)] font-bold leading-[0.94] tracking-[-0.055em] text-ink lg:text-[clamp(3.1rem,5.5vw,4.72rem)]">
          <Line>I make complex</Line>
            <Line>
            frontends <span className="text-accent-brand">easier</span>
            </Line>
            <Line>to change.</Line>
          </h1>

          <p
            data-animate="lede"
            className="mt-7 max-w-[32rem] text-body-lg leading-relaxed text-body md:mt-8"
          >
          I&apos;m Alireza. I lead frontend architecture across the storefront,
          admin panel, and vendor tools at Tapsi Shop. I work on the decisions
          that shape how those products grow, from what teams share to how each
          page loads.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-2.5 min-[375px]:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] sm:flex sm:flex-wrap sm:items-center sm:gap-3 md:mt-9">
            {/* Magnetic on both hero CTAs, and nowhere else on the page except
              the contact close. The transform lands on the wrapper while the
              entrance timeline animates `y` on the anchor inside it, so the two
              never write to the same element. */}
            <MagneticButton>
              <Link
                href={featuredProjectPath}
                data-animate="cta"
                className={cn(
                  button({ variant: "primary", shape: "pill" }),
                  "group h-auto min-h-12 w-full px-3 py-2 text-center leading-snug whitespace-normal sm:w-auto sm:px-7",
                )}
              >
                Read the Tapsi Shop case study
                <ArrowRight
                  aria-hidden="true"
                  className="hidden size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none sm:block"
                />
              </Link>
            </MagneticButton>

            <MagneticButton>
              <Link
                href="/resume"
                data-animate="cta"
                className={cn(
                  button({ variant: "secondary", shape: "pill" }),
                  "h-full min-h-12 w-full px-3 sm:h-12 sm:w-auto sm:px-7",
                )}
              >
                View résumé
              </Link>
            </MagneticButton>
          </div>
        </div>
        <HeroCanvas />
      </div>

      {/* Proof rail, pinned to the foot of the fold rather than floating in the
          middle of it — the numbers are the last thing read before the scroll,
          and the rule under them is what tells you there is a scroll. */}
      <div className="relative z-10 mt-3 sm:mt-6 sm:border-t sm:border-hairline sm:pt-7 lg:mt-8">
        <div className="flex items-end justify-between gap-6">
          <dl className="grid min-w-0 flex-1 grid-cols-3 gap-px overflow-hidden rounded-panel border border-hairline bg-hairline sm:gap-x-6 sm:overflow-visible sm:rounded-none sm:border-0 sm:bg-transparent lg:flex-none lg:gap-x-12">
            {heroFacts.map((fact) => (
              <div
                key={fact.value}
                data-animate="fact"
                className="min-w-0 bg-canvas-elevated px-2.5 py-3.5 sm:bg-transparent sm:p-0"
              >
                <dt className="text-[1.0625rem] font-semibold tracking-tight text-ink tabular-nums sm:text-2xl md:text-3xl">
                  <CountUp value={fact.value} />
                </dt>
                <dd className="mt-1.5 text-body-sm leading-snug text-body sm:text-mute">
                  {fact.label}
                </dd>
              </div>
            ))}
          </dl>

          <a
            href="#about"
            data-animate="scroll"
            aria-label="Scroll to the About section"
            className="group hidden shrink-0 items-center gap-2 rounded-button pb-1 text-mono-eyebrow font-mono uppercase tracking-widest text-mute transition-colors hover:text-ink focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-accent-brand focus-visible:ring-offset-4 focus-visible:ring-offset-canvas sm:inline-flex"
          >
            Scroll
            <ArrowDown
              aria-hidden="true"
              className="size-3.5 transition-transform duration-200 motion-safe:group-hover:translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
