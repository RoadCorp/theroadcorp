"use client";

import Link from "next/link";
import { RoadcorpMark } from "@/components/roadcorp-mark";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function RouteError({ reset }: ErrorPageProps) {
  return (
    <main className="bg-background text-foreground flex min-h-svh flex-col items-center justify-center px-6 py-16 text-center">
      <div className="border-marking w-full max-w-md border-t-2 pt-8">
        <div className="text-foreground mx-auto mb-6 size-16">
          <RoadcorpMark className="size-full" id="roadcorp-error-mark" />
        </div>
        <p className="text-marking font-mono text-xs tracking-[0.18em] uppercase">
          Route interrupted
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">
          Something went wrong
        </h1>
        <p className="text-muted-foreground mt-3 text-base leading-relaxed">
          We could not render this route right now. Try again or return to the
          RoadCorp directory.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            className="border-marking bg-card text-foreground hover:bg-secondary focus-visible:outline-marking inline-flex cursor-pointer items-center justify-center rounded-sm border px-5 py-2.5 font-mono text-xs tracking-[0.14em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            onClick={reset}
            type="button"
          >
            Try again
          </button>
          <Link
            className="border-border bg-background text-muted-foreground hover:border-marking hover:text-foreground focus-visible:outline-marking inline-flex items-center justify-center rounded-sm border px-5 py-2.5 font-mono text-xs tracking-[0.14em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            href="/"
          >
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}
