import { contactEmail } from "@/data";
import Reveal from "./ui/Reveal";
import { button } from "./ui/Button";
import MagneticButton from "./ui/MagneticButton";

/**
 * The one centred band on the page. Every other section is left-aligned, so
 * centring here reads as punctuation — the close of the argument — rather than
 * as a default.
 */
const Contact = () => (
  <section id="contact" className="scroll-mt-20 border-t border-hairline py-16 sm:scroll-mt-24 sm:py-24 md:py-32">
    <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
      <p className="text-mono-eyebrow font-mono uppercase tracking-widest text-mute">
        Contact
      </p>

      <h2 className="mt-5 text-3xl font-semibold tracking-tight text-ink md:text-heading-lg">
        Have a frontend project in mind?
      </h2>

      <p className="mt-5 text-body-lg leading-relaxed text-body">
        I&apos;m open to remote senior frontend roles and freelance projects.
        If you&apos;re building an app, improving a slow frontend, or getting a
        design system off the ground, I&apos;d like to hear what you&apos;re
        working on.
      </p>

      {/* The last action on the page, and the only magnetic control outside the
          hero — the two ends of the argument get the emphasis, nothing between
          them does. */}
      <MagneticButton className="mt-10">
        <a
          href={`mailto:${contactEmail}`}
          className={`${button({ variant: "primary", shape: "pill" })} min-h-12`}
        >
          Email me
        </a>
      </MagneticButton>

      <a
        href={`mailto:${contactEmail}`}
        className="mt-3 inline-flex min-h-11 max-w-full items-center rounded-button font-mono text-body-sm text-body underline decoration-hairline underline-offset-4 transition-colors [overflow-wrap:anywhere] hover:text-accent-brand focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-accent-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
      >
        {contactEmail}
      </a>
    </Reveal>
  </section>
);

export default Contact;
