import Link from "next/link";
import { RoadcorpMark } from "@/components/roadcorp-mark";

export default function NotFound() {
  return (
    <main className="bg-background text-foreground flex min-h-svh flex-col items-center justify-center px-6 py-16 text-center">
      <div className="border-marking w-full max-w-md border-t-2 pt-8">
        <div className="text-foreground mx-auto mb-6 size-16">
          <RoadcorpMark className="size-full" id="roadcorp-not-found-mark" />
        </div>
        <p className="text-marking font-mono text-xs tracking-[0.18em] uppercase">
          Route 404
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">Off the road</h1>
        <p className="text-muted-foreground mt-3 text-base leading-relaxed">
          The page you requested does not exist on RoadCorp.
        </p>
        <div className="mt-8">
          <Link
            className="border-border bg-card text-foreground hover:border-marking hover:text-marking focus-visible:outline-marking inline-flex items-center justify-center rounded-sm border px-5 py-2.5 font-mono text-xs tracking-[0.14em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            href="/"
          >
            Back to RoadCorp
          </Link>
        </div>
      </div>
    </main>
  );
}
