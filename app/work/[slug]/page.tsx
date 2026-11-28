import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Play } from "lucide-react";

import { contactEmail } from "@/data";
import { getProject, projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/ui/Reveal";
import SectionGrid, { sectionAnchorId } from "@/components/ui/SectionGrid";
import ReadingProgress from "@/components/ui/ReadingProgress";
import CaseStudyRail from "@/components/work/CaseStudyRail";
import ArchitectureDiagram from "@/components/work/ArchitectureDiagram";
import ProjectMotif from "@/components/work/ProjectMotif";
import ProjectShots from "@/components/work/ProjectShots";
import TechLogo from "@/components/ui/TechLogo";
import { button } from "@/components/ui/Button";

type Params = { params: Promise<{ slug: string }> };

/** Every project is known at build time, so all detail pages prerender. */
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const title = `${project.title} — ${project.tagline}`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      title,
      description: project.summary,
      url: `/work/${project.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.summary,
    },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  // Derived from the project record, so a project with a different set of
  // breakdown panels gets a matching index without touching this file.
  const railItems = [
    { id: "overview", label: "Overview" },
    ...(project.comparison
      ? [{ id: "project-comparison", label: "Before and after" }]
      : []),
    ...(project.demo ? [{ id: "project-demo", label: "Guided tour" }] : []),
    ...project.sections.map((section) => ({
      id: sectionAnchorId("breakdown", section),
      label: section.label,
    })),
    ...(project.architecture
      ? [{ id: "project-architecture", label: "System architecture" }]
      : []),
    ...(project.shots?.length
      ? [{ id: "project-screens", label: "Product screenshots" }]
      : []),
    { id: "project-stack-section", label: "Tech stack" },
  ];

  return (
    <>
      <Nav />
      <ReadingProgress targetId="case-study-article" />
      <main id="main" className="page-gutters mx-auto max-w-6xl">
        <article
          id="case-study-article"
          className="pt-[calc(6rem+env(safe-area-inset-top))] sm:pt-32 md:pt-40"
        >
          <Reveal>
            <Link
              href="/#projects"
              className="group inline-flex items-center gap-2 rounded-button font-mono text-mono-eyebrow uppercase tracking-widest text-mute transition-colors hover:text-ink focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-accent-brand focus-visible:ring-offset-4 focus-visible:ring-offset-canvas"
            >
              <ArrowLeft
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              />
              All projects
            </Link>

            <h1 className="mt-6 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tighter text-ink [overflow-wrap:anywhere] sm:mt-8 sm:text-6xl">
              {project.title}
            </h1>

            <p className="mt-6 max-w-3xl text-body-lg leading-relaxed text-body">
              {project.tagline}
            </p>
          </Reveal>

          {/* Scannable metadata strip — the facts a reviewer checks first. */}
          <Reveal
            as="dl"
            className="mt-8 grid grid-cols-1 border-t border-hairline sm:mt-14 sm:grid-cols-3"
          >
            {[
              { term: "Role", value: project.role },
              { term: "Timeline", value: project.year },
              { term: "Status", value: project.status },
            ].map((item, i) => (
              <div
                key={item.term}
                className={cn(
                  "grid min-w-0 grid-cols-[5.25rem_minmax(0,1fr)] items-baseline gap-3 py-4 sm:block sm:px-6 sm:py-5 sm:first:pl-0",
                  i > 0 && "border-t border-hairline sm:border-l sm:border-t-0"
                )}
              >
                <dt className="font-mono text-mono-eyebrow uppercase tracking-widest text-mute">
                  {item.term}
                </dt>
                <dd className="text-body-md text-ink sm:mt-2">{item.value}</dd>
              </div>
            ))}
          </Reveal>

          {/* A banner band rather than a screenshot: it gives the page a
              visual opening and matches this project's social card exactly, so
              a shared link and the page behind it read as one object. */}
          <Reveal className="mt-8 overflow-hidden rounded-panel border border-hairline bg-canvas-elevated sm:mt-14">
            <div className="aspect-[21/6] p-2 opacity-80">
              <ProjectMotif slug={project.slug} cols={44} rows={13} />
            </div>
          </Reveal>

          <Reveal id="overview" className="mt-8 max-w-3xl scroll-mt-28 sm:mt-14">
            <p className="text-body-lg leading-relaxed text-body">
              {project.context}
            </p>
          </Reveal>

          <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-10">
            {project.demo ? (
              <a href="#project-demo" className={button({ variant: "primary" })}>
                <Play aria-hidden="true" className="size-4" />
                Watch the guided tour
              </a>
            ) : null}
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={button({ variant: "secondary", shape: "pill" })}
              >
                {link.label}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ))}
          </div>

          <div className="mt-14 flex flex-col gap-7 md:mt-24 lg:grid lg:grid-cols-[minmax(0,1fr)_13rem] lg:items-start lg:gap-16">
            <div className="order-2 min-w-0 lg:order-first">
              {project.comparison ? (
                <section
                  id="project-comparison"
                  aria-labelledby="project-comparison-heading"
                  className="mb-14 scroll-mt-28 md:mb-20"
                >
                  <h2
                    id="project-comparison-heading"
                    className="text-heading-md text-ink"
                  >
                    {project.comparison.title}
                  </h2>
                  <p className="mt-3 max-w-prose text-body-md leading-relaxed text-body">
                    {project.comparison.lead}
                  </p>
                  <dl className="mt-6 grid gap-px overflow-hidden rounded-panel border border-hairline bg-hairline sm:grid-cols-2">
                    <div className="min-w-0 bg-canvas-elevated p-5 sm:p-6">
                      <dt className="font-mono text-mono-eyebrow uppercase tracking-widest text-mute">
                        Before
                      </dt>
                      <dd className="mt-3 text-body-md leading-relaxed text-body">
                        {project.comparison.before}
                      </dd>
                    </div>
                    <div className="min-w-0 bg-canvas-elevated p-5 sm:p-6">
                      <dt className="font-mono text-mono-eyebrow uppercase tracking-widest text-accent-brand">
                        After
                      </dt>
                      <dd className="mt-3 text-body-md leading-relaxed text-body">
                        {project.comparison.after}
                      </dd>
                    </div>
                  </dl>
                  <p className="mt-5 border-l-2 border-accent-brand pl-4 text-body-md leading-relaxed text-ink">
                    {project.comparison.outcome}
                  </p>
                </section>
              ) : null}

              {project.demo ? (
                <section
                  id="project-demo"
                  aria-labelledby="project-demo-heading"
                  className="mb-14 scroll-mt-28 md:mb-20"
                >
                  <h2
                    id="project-demo-heading"
                    className="text-heading-md text-ink"
                  >
                    {project.demo.title}
                  </h2>
                  <p
                    id="project-demo-description"
                    className="mt-3 max-w-prose text-body-md leading-relaxed text-body"
                  >
                    {project.demo.description}
                  </p>
                  <video
                    aria-labelledby="project-demo-heading"
                    aria-describedby="project-demo-description"
                    className="mt-6 aspect-[131/108] w-full rounded-panel border border-hairline bg-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-brand"
                    controls
                    playsInline
                    preload="none"
                    poster={project.demo.poster}
                    src={project.demo.src}
                  />
                  <a
                    href={project.demo.tourUrl}
                    className={cn(button({ variant: "secondary", size: "md" }), "mt-4 min-h-11")}
                  >
                    Explore the interactive tour
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </a>
                </section>
              ) : null}

              <section aria-labelledby="project-breakdown">
                <h2
                  id="project-breakdown"
                  className="text-heading-md text-ink"
                >
                  The work in detail
                </h2>
                <SectionGrid
                  sections={project.sections}
                  idPrefix="breakdown"
                  className="mt-6"
                />
              </section>

              {project.architecture ? (
                <section
                  aria-labelledby="project-architecture-heading"
                  className="mt-14 scroll-mt-28 md:mt-24"
                  id="project-architecture"
                >
                  <h2
                    id="project-architecture-heading"
                    className="text-heading-md text-ink"
                  >
                    System architecture
                  </h2>
                  <ArchitectureDiagram
                    spec={project.architecture}
                    className="mt-6"
                  />
                </section>
              ) : null}

              {project.shots?.length ? (
                <section
                  aria-labelledby="project-screens-heading"
                  className="mt-14 scroll-mt-28 md:mt-24"
                  id="project-screens"
                >
                  <h2
                    id="project-screens-heading"
                    className="text-heading-md text-ink"
                  >
                    Product screenshots
                  </h2>
                  <ProjectShots shots={project.shots} className="mt-6" />
                </section>
              ) : null}

              <section
                aria-labelledby="project-stack"
                className="mt-14 scroll-mt-28 md:mt-24"
                id="project-stack-section"
              >
                <h2
                  id="project-stack"
                  className="text-heading-md text-ink"
                >
                  Tech stack
                </h2>

                <Reveal stagger className="mt-6 grid gap-5 md:grid-cols-2">
                  {project.stackDetail.map((group) => (
                    <div
                      key={group.group}
                      className="rounded-card border border-hairline bg-canvas-elevated p-6"
                    >
                      <h3 className="text-heading-md text-ink">{group.group}</h3>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <TechLogo key={item} name={item} />
                        ))}
                      </ul>
                    </div>
                  ))}
                </Reveal>
              </section>
            </div>

            <CaseStudyRail items={railItems} />
          </div>
        </article>

        {/* Keep the reader moving rather than dead-ending the page. */}
        <nav
          aria-label="Next project"
          className="mt-24 border-t border-hairline py-10 md:mt-32"
        >
          <Link
            href={`/work/${next.slug}`}
            data-cursor={next.title}
            className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 rounded-button focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-accent-brand focus-visible:ring-offset-4 focus-visible:ring-offset-canvas"
          >
            <span className="font-mono text-mono-eyebrow uppercase tracking-widest text-mute">
              Next project
            </span>
            <span className="inline-flex items-center gap-2 text-2xl font-semibold tracking-tight text-ink transition-colors group-hover:text-accent-brand md:text-3xl">
              {next.title}
              <ArrowUpRight
                aria-hidden="true"
                className="h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          </Link>
        </nav>

        <section className="border-t border-hairline py-20 text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-ink md:text-heading-lg">
            Questions about this project?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-body-md leading-relaxed text-body">
            I&apos;m happy to explain a decision or walk through how a part of
            the system works.
          </p>
          <a
            href={`mailto:${contactEmail}`}
            className={`${button({ variant: "primary", shape: "pill" })} mt-8`}
          >
            Email me
          </a>
        </section>

        <Footer />
      </main>
    </>
  );
}
