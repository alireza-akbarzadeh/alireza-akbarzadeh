import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { featuredProjectPath } from "@/data/projects";
import Section from "@/components/ui/Section";
import EngineeringLabDemo from "./EngineeringLabDemo";

const EngineeringLab = () => (
  <Section
    id="engineering-lab"
    eyebrow="Inside Tapsi Shop"
    title="Engineering Lab"
    lede="Trace a change across three products, then follow a storefront request to see what caching changes."
  >
    <EngineeringLabDemo />
    <Link
      href={featuredProjectPath}
      className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-button font-mono text-body-sm text-mute transition-colors hover:text-accent-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-brand"
    >
      Read the Tapsi Shop case study
      <ArrowUpRight aria-hidden="true" className="size-4" />
    </Link>
  </Section>
);

export default EngineeringLab;
