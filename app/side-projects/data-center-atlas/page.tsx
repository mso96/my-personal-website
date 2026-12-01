import Container from "@/components/shared/container";
import type { Metadata } from "next";
import Link from "next/link";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Data Center Atlas",
  description:
    "A map of data centers, focused on the UK, built from official operator sources.",
  openGraph: {
    title: "Data Center Atlas | Sefa Oruc",
    description:
      "A map of data centers, focused on the UK, built from official operator sources.",
    url: "https://sefaoruc.com/side-projects/data-center-atlas",
    images: [
      {
        url: "/side-projects/data-center-atlas.jpg",
        width: 2160,
        height: 1350,
        alt: "Data Center Atlas map of UK data centers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Data Center Atlas | Sefa Oruc",
    description:
      "A map of data centers, focused on the UK, built from official operator sources.",
    images: ["/side-projects/data-center-atlas.jpg"],
  },
  alternates: {
    canonical: "https://sefaoruc.com/side-projects/data-center-atlas",
  },
};

const features = [
  "A MapLibre globe with clustered facilities on OpenFreeMap Dark",
  "Search and filters for narrowing down the map",
  "Selection kept in sync with the URL",
  "Separate Overview, Specs, and Location pages for every mapped facility",
  "A replaceable repository with demo, SQLite, and D1 options",
] as const;

export default function DataCenterAtlasPage() {
  return (
    <Container size="large" className="animate-enter">
      <Link
        href="/side-projects"
        className="mb-8 inline-flex text-sm opacity-50 transition-opacity hover:opacity-100"
      >
        ← All side projects
      </Link>

      <header className="mb-8 max-w-2xl">
        <p className="mb-3 text-xs uppercase tracking-[0.16em] opacity-40">
          Map and data experiment
        </p>
        <h1 className="text-2xl font-medium tracking-tight">
          Data Center Atlas
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed opacity-70">
          A map of data centers, focused on the UK, built from official operator
          sources.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href="https://data-center-atlas.sefa9620.workers.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-md border border-foreground/15 px-3 py-2 text-sm transition hover:border-foreground/25 hover:bg-foreground/[0.04]"
          >
            Visit Data Center Atlas
          </a>
          <a
            href="https://github.com/mso96/data-center-atlas"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-md border border-foreground/15 px-3 py-2 text-sm transition hover:border-foreground/25 hover:bg-foreground/[0.04]"
          >
            GitHub
          </a>
        </div>
      </header>

      <div className="mb-10 aspect-[16/10] overflow-hidden rounded-lg border border-foreground/10">
        <img
          src="/side-projects/data-center-atlas.jpg"
          alt="Data Center Atlas map of UK data centers"
          className="block h-full w-full object-cover"
        />
      </div>

      <div className="max-w-2xl space-y-9">
        <section className="space-y-5 text-[15px] leading-relaxed opacity-80">
          <p>
            The map uses OpenFreeMap Dark and MapLibre for the globe and
            clusters. The selected facility stays in sync with the URL, and
            search and filters help narrow things down.
          </p>
          <p>
            The data sits behind a replaceable repository, so the same app can
            run on demo data, SQLite, or Cloudflare D1. A clean checkout starts
            in demo mode until the documented import is reproduced.
          </p>
        </section>

        <section>
          <h2 className="mb-4 text-xs uppercase tracking-[0.16em] opacity-40">
            What it does
          </h2>
          <ul className="divide-y divide-foreground/10 border-y border-foreground/10">
            {features.map((feature, index) => (
              <li
                key={feature}
                className="grid grid-cols-[2rem_1fr] gap-3 py-3.5 text-sm leading-relaxed"
              >
                <span className="opacity-30">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="opacity-75">{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-lg border border-foreground/10 p-5 sm:p-6">
          <p className="mb-2 text-xs uppercase tracking-[0.16em] opacity-40">
            Take it apart
          </p>
          <p className="max-w-xl text-sm leading-relaxed opacity-70">
            The code, import instructions, and source attribution are public on
            GitHub.
          </p>
          <a
            href="https://github.com/mso96/data-center-atlas"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center rounded-md bg-foreground px-3.5 py-2 text-sm font-medium text-background transition-opacity hover:opacity-80"
          >
            View source on GitHub ↗
          </a>
        </section>
      </div>
    </Container>
  );
}
