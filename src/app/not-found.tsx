import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="py-24">
      <div className="container max-w-xl space-y-5 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">
          404 — Not Found
        </p>
        <h1 className="font-display text-3xl font-semibold text-foreground">
          This page could not be found
        </h1>
        <p className="text-sm text-muted-foreground">
          The route you requested does not exist. Return to the homepage or browse the production case studies.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Button asChild>
            <Link href="/">Return Home</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/projects">View Case Studies</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
