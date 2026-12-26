import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative isolate grid min-h-[100svh] place-items-center overflow-hidden px-6 text-center">
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(129,140,248,0.22),transparent_65%)]"
      />
      <div>
        <p className="font-mono text-sm text-cyan">Error 404</p>
        <h1 className="mt-3 font-display text-8xl font-bold tracking-tight sm:text-9xl">
          <span className="text-gradient">404</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-muted">This page doesn&apos;t exist, but the portfolio does.</p>
        <Link href="/" className="btn btn-primary group mt-9">
          <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden />
          Back to the portfolio
        </Link>
      </div>
    </main>
  );
}
