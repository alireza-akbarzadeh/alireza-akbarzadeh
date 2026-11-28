"use client";

import { useEffect } from "react";
import Link from "next/link";

import { Button, button } from "@/components/ui/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-5 px-6 text-center">
      <p className="font-mono text-mono-eyebrow uppercase tracking-widest text-mute">
        Error
      </p>
      <h1 className="max-w-xl text-3xl font-semibold tracking-tight text-ink md:text-heading-lg">
        This page couldn&apos;t load
      </h1>
      <p className="max-w-md text-body-md leading-relaxed text-body">
        Try loading it again or return to the portfolio.
      </p>
      <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
        <Button onClick={reset} variant="primary" shape="pill">
          Try again
        </Button>
        <Link href="/" className={button({ variant: "secondary", shape: "pill" })}>
          Back to portfolio
        </Link>
      </div>
    </main>
  );
}
