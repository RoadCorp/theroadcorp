"use client";

import { RoadcorpMark } from "@/components/roadcorp-mark";
import "./globals.css";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ reset }: GlobalErrorProps) {
  return (
    <html className="dark" dir="ltr" lang="en">
      <body className="bg-background text-foreground font-sans antialiased">
        <main className="flex min-h-svh flex-col items-center justify-center px-6 py-16 text-center">
          <div className="border-marking w-full max-w-md border-t-2 pt-8">
            <div className="text-foreground mx-auto mb-6 size-16">
              <RoadcorpMark
                className="size-full"
                id="roadcorp-global-error-mark"
              />
            </div>
            <p className="text-marking font-mono text-xs tracking-[0.18em] uppercase">
              System error
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight">
              Something went wrong
            </h1>
            <p className="text-muted-foreground mt-3 text-base leading-relaxed">
              An unexpected error interrupted the application. Reload to try
              again.
            </p>
            <div className="mt-8">
              <button
                className="border-marking bg-card text-foreground hover:bg-secondary focus-visible:outline-marking inline-flex cursor-pointer items-center justify-center rounded-sm border px-5 py-2.5 font-mono text-xs tracking-[0.14em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                onClick={reset}
                type="button"
              >
                Reload
              </button>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
