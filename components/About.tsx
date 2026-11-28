import Image from "next/image";

import { portrait, principles } from "@/data";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

const About = () => (
  <Section
    id="about"
    eyebrow="About"
    title="How I think about building frontends"
  >
    <div className="grid gap-9 sm:gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-20">
      <Reveal className="space-y-5 text-body-lg leading-relaxed text-body">
        {portrait ? (
          <div className="mb-8 overflow-hidden rounded-card border border-hairline">
            <Image
              src={portrait.src}
              alt={portrait.alt}
              width={720}
              height={720}
              sizes="(min-width: 1024px) 30vw, 92vw"
              className="h-auto w-full"
              priority={false}
            />
          </div>
        ) : null}

        <p>
          I got into frontend because I liked making interfaces feel right.
          Over time, I started caring just as much about what happens after
          launch, when another engineer has to extend what I built.
        </p>
        <p>
          At Tapsi Shop, three teams work on different parts of the same
          platform. Clear feature boundaries let them work in parallel, and a
          shared design system gives them a common starting point for new
          screens.
        </p>
        <p>
          Side projects give me room to try different approaches. NovaStudio
          runs Node.js in the browser, and Stramify records its architecture
          decisions so I can revisit the reasoning later.
        </p>
      </Reveal>

      {/* Principles read as a numbered list rather than cards: this section
          already carries prose, and a second card grid here would flatten the
          page's rhythm against Work, Stack and the case study. */}
      <Reveal stagger as="ol" className="self-start border-t border-hairline">
        {principles.map((principle, index) => (
          <li
            key={principle.id}
            className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 border-b border-hairline py-6"
          >
            <span
              aria-hidden="true"
              className="font-mono text-body-sm tabular-nums text-faint"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="text-heading-md text-ink">{principle.title}</h3>
              <p className="mt-2 text-body-lg leading-relaxed text-body sm:text-body-md">
                {principle.body}
              </p>
            </div>
          </li>
        ))}
      </Reveal>
    </div>
  </Section>
);

export default About;
