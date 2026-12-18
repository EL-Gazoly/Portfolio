import type { Metadata } from "next";
import Link from "next/link";

// A real 404 (HTTP status 404) that search engines will not index.
export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="grid min-h-[100svh] place-items-center px-6 text-center">
      <div>
        <p className="font-mono text-sm text-muted-foreground">404</p>
        <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight">
          Page not found
        </h1>
        <p className="mt-3 text-muted-foreground">
          The page you are looking for does not exist or has moved.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex h-11 items-center rounded-full bg-accent px-6 font-semibold text-black transition-colors hover:bg-emerald-400"
        >
          Back to the portfolio
        </Link>
      </div>
    </main>
  );
}
