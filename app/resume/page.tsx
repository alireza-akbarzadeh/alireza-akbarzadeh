import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Globe, Mail, MapPin } from "lucide-react";
import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";

import { contactEmail, socialMedia, workExperience } from "@/data";
import {
  resumeHeader,
  resumeOpenSource,
  resumeProjects,
  resumeRoles,
  resumeSkills,
  resumeSummary,
} from "@/data/resume";
import { siteUrl } from "@/lib/site";
import Nav from "@/components/Nav";
import PrintLightMode from "@/components/resume/PrintLightMode";
import ResumeActions from "@/components/resume/ResumeActions";
import ResumeSection from "@/components/resume/ResumeSection";
import SkillGroups from "@/components/resume/SkillGroups";

export const metadata: Metadata = {
  title: "Résumé | Alireza Akbarzadeh",
  description:
    "Alireza Akbarzadeh’s frontend experience, technical skills, and selected projects, with a downloadable résumé.",
  alternates: { canonical: "/resume" },
  // A CV competes with the homepage for the same queries while saying less, so
  // it stays out of the index — but the links on it should still be followed.
  robots: { index: false, follow: true },
};

const bareHost = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "");

const SOCIAL_ICONS = {
  github: IconBrandGithub,
  linkedin: IconBrandLinkedin,
};

/**
 * Contact row.
 *
 * `value` stays the bare host rather than the label, because that string is
 * what a reader copies off a printed page and what an ATS extracts — "GitHub"
 * is not an address. The icon is screen-only decoration on top of it.
 */
const CONTACT = [
  { value: contactEmail, href: `mailto:${contactEmail}`, Icon: Mail },
  ...socialMedia.flatMap(({ href, icon }) =>
    icon === "x" ? [] : [{ value: bareHost(href), href, Icon: SOCIAL_ICONS[icon] }],
  ),
  { value: bareHost(siteUrl), href: siteUrl, Icon: Globe },
];

const textLink =
  "rounded-button underline decoration-hairline underline-offset-4 transition-colors hover:text-accent-brand focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-accent-brand print:no-underline";

export default function ResumePage() {
  const roles = resumeRoles.map((entry) => ({
    ...entry,
    role: workExperience.find((item) => item.id === entry.experienceId),
  }));

  return (
    <>
      <PrintLightMode />

      <div className="print:hidden">
        <Nav />
      </div>

      <main
        id="main"
        className="page-gutters mx-auto max-w-3xl pb-20 pt-[calc(6rem+env(safe-area-inset-top))] sm:pb-24 sm:pt-32 print:max-w-none print:px-0 print:pb-0 print:pt-0"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-button font-mono text-mono-eyebrow uppercase tracking-widest text-mute transition-colors hover:text-ink focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-accent-brand focus-visible:ring-offset-4 focus-visible:ring-offset-canvas"
          >
            <ArrowLeft
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
            />
            Back to portfolio
          </Link>

          <ResumeActions />
        </div>

        <article className="mt-12 print:mt-0">
          <header>
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 sm:gap-8 print:block">
              <div>
                <h1 className="text-[2rem] font-semibold leading-[1.05] tracking-tighter text-ink sm:text-5xl print:text-[26pt]">
                  {resumeHeader.name}
                </h1>
                <span
                  aria-hidden="true"
                  className="mt-4 block h-0.5 w-12 rounded-full bg-accent-brand print:hidden"
                />
                <p className="mt-3 font-medium text-ink sm:mt-4 sm:text-body-lg print:mt-1 print:text-[11pt]">
                  {resumeHeader.title}
                </p>
                <p className="mt-0.5 text-body-sm text-body sm:text-body-md print:text-[9pt]">
                  {resumeHeader.focus}
                </p>
                <ul className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-body-sm text-mute print:mt-1 print:text-[8.5pt]">
                  <li className="inline-flex items-center gap-1.5">
                    <MapPin
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 text-faint print:hidden"
                    />
                    {resumeHeader.location}
                  </li>
                  <li>{resumeHeader.languages}</li>
                </ul>
              </div>
              <Image
                src="/portrait-studio.webp"
                alt=""
                width={420}
                height={420}
                sizes="(min-width: 640px) 128px, 80px"
                loading="eager"
                className="aspect-square size-20 self-start rounded-card border border-hairline object-cover sm:size-32 sm:self-center print:hidden"
              />
            </div>

            {/* The address is the payload and stays plain text for the ATS and
                for anyone reading this on paper; the icon only makes the row
                scannable on screen. */}
            <ul className="mt-5 flex flex-wrap gap-2 print:mt-1.5 print:gap-x-2 print:gap-y-0 print:text-[7.5pt] print:leading-tight">
              {CONTACT.map(({ value, href, Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="group inline-flex items-center gap-2 rounded-pill border border-hairline bg-canvas-elevated py-1.5 pl-2.5 pr-3.5 text-body-sm text-mute transition-colors hover:border-mute hover:text-ink focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-accent-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas print:rounded-none print:border-0 print:bg-transparent print:p-0 print:text-[7.5pt] print:leading-tight"
                  >
                    <Icon
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 text-faint transition-colors group-hover:text-accent-brand print:hidden"
                    />
                    <span className="break-all">{value}</span>
                  </a>
                </li>
              ))}
            </ul>
          </header>

          <ResumeSection title="Profile">
            <p className="border-l-2 border-accent-brand pl-5 text-body-lg leading-relaxed text-body print:border-0 print:pl-0 print:text-[9pt] print:leading-tight">
              {resumeSummary}
            </p>
          </ResumeSection>

          <ResumeSection title="Technical skills">
            <SkillGroups groups={resumeSkills} />
          </ResumeSection>

          <ResumeSection title="Professional experience">
            {/* A rail down the left turns two separate role blocks into one
                career line, and gives the dates something to hang off. It is
                drawn on the <ol> rather than per item so it runs continuously
                through the gap between roles instead of restarting. */}
            <ol className="space-y-10 sm:relative sm:space-y-12 sm:before:absolute sm:before:bottom-2 sm:before:left-0.75 sm:before:top-2 sm:before:w-px sm:before:bg-hairline sm:print:before:hidden print:space-y-2.5">
              {roles.map((entry) =>
                entry.role ? (
                  <li
                    key={entry.experienceId}
                    className="sm:pl-8 print:break-inside-avoid print:pl-0"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-0 mt-2 hidden h-1.75 w-1.75 rounded-full bg-accent-brand ring-4 ring-canvas sm:block print:hidden"
                    />

                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5">
                      <h3 className="text-heading-md text-ink print:text-[10pt] print:leading-tight">
                        {entry.role.title}
                        <span className="font-normal text-mute">
                          {" "}
                          — {entry.role.company}
                        </span>
                      </h3>

                      {/* Boxed on screen so the date reads as metadata rather
                          than as a trailing fragment of the heading; unboxed in
                          print, where a border around a date is just ink. */}
                      <p className="shrink-0 rounded-pill border border-hairline px-2.5 py-0.5 font-mono text-body-sm tabular-nums text-mute print:rounded-none print:border-0 print:px-0 print:py-0 print:text-[8.5pt]">
                        {entry.role.period}
                      </p>
                    </div>

                    <p className="mt-2.5 text-body-sm leading-relaxed text-mute print:mt-0.5 print:text-[8pt] print:leading-tight">
                      {entry.context}
                      {entry.location && <> · {entry.location}</>}
                      {entry.link && (
                        <>
                          {" · "}
                          <a href={entry.link.href} className={textLink}>
                            {entry.link.label}
                          </a>
                        </>
                      )}
                    </p>

                    <ul className="mt-4 space-y-2.5 print:mt-1 print:space-y-0.5">
                      {entry.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="grid grid-cols-[1rem_minmax(0,1fr)] text-body-md leading-relaxed text-body print:grid-cols-[0.75rem_minmax(0,1fr)] print:text-[8.5pt] print:leading-tight"
                        >
                          {/* A small accent dash instead of a grey middot: at
                              body size the middot was almost invisible, so the
                              bullets read as an unbroken block of prose. */}
                          <span
                            aria-hidden="true"
                            className="mt-[0.6em] h-px w-2 self-start bg-accent-brand print:mt-0 print:h-auto print:w-auto print:bg-transparent print:text-faint"
                          >
                            <span className="hidden print:inline">·</span>
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : null
              )}
            </ol>
          </ResumeSection>

          <ResumeSection title="Selected projects">
            <ol className="grid gap-3 print:block print:space-y-1.5">
              {resumeProjects.map((project) => (
                <li
                  key={project.name}
                  className="rounded-card border border-hairline bg-canvas-elevated p-5 transition-colors hover:border-mute print:grid print:grid-cols-[auto_minmax(0,1fr)] print:items-baseline print:gap-x-2 print:break-inside-avoid print:rounded-none print:border-0 print:bg-transparent print:p-0"
                >
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 print:gap-x-2 print:gap-y-0">
                    <h3 className="text-heading-md text-ink print:text-[9pt] print:leading-tight">
                      {project.name}
                    </h3>
                    <p className="text-body-sm text-mute print:text-[8pt] print:leading-tight">
                      {project.descriptor}
                    </p>
                  </div>

                  <p className="mt-2 text-body-md leading-relaxed text-body print:col-span-full print:mt-0 print:text-[8.5pt] print:leading-tight">
                    {project.blurb}
                  </p>

                  <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 print:col-start-2 print:row-start-1 print:mt-0 print:gap-x-2 print:gap-y-0 print:text-[7.5pt] print:leading-tight">
                    {project.links.map(({ href, label }) => (
                      <li key={href}>
                        <a
                          href={href}
                          aria-label={`${label} for ${project.name}`}
                          className={`group inline-flex min-h-8 items-center gap-1 font-mono text-body-sm text-mute print:min-h-0 print:text-[7.5pt] print:leading-tight ${textLink}`}
                        >
                          {label}
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-3 w-3 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 print:hidden"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </ResumeSection>

          <ResumeSection title="Open-source work">
            <ul className="space-y-3 print:space-y-0.5 print:text-[8.5pt] print:leading-tight">
              {resumeOpenSource.map(({ title, href, description }) => (
                <li
                  key={href}
                  className="text-body-md text-body print:break-inside-avoid print:text-[8.5pt] print:leading-tight"
                >
                  <a className={`font-medium text-ink ${textLink}`} href={href}>
                    {title}
                  </a>
                  {" — "}
                  {description}
                </li>
              ))}
            </ul>
          </ResumeSection>
        </article>
      </main>
    </>
  );
}
