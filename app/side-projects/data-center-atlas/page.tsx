import Container from "@/components/shared/container";
import { DataCenterAtlasCover } from "@/components/data-center-atlas-cover";
import type { Metadata } from "next";
import Link from "next/link";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Data Center Atlas",
  description:
    "A black facility explorer for 6,086 mapped data centers, with a MapLibre globe, clusters, search, and filters.",
  openGraph: {
    title: "Data Center Atlas | Sefa Oruc",
    description:
      "A black facility explorer for 6,086 mapped data centers, with a MapLibre globe, clusters, search, and filters.",
    url: "https://sefaoruc.com/side-projects/data-center-atlas",
    images: [
      {
        url: "/social/sefa-oruc-og.png",
        width: 1200,
        height: 630,
        alt: "Sefa Oruc",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Data Center Atlas | Sefa Oruc",
    description:
      "A black facility explorer for 6,086 mapped data centers, with a MapLibre globe, clusters, search, and filters.",
    images: ["/social/sefa-oruc-og.png"],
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
          A black facility explorer for mapped data centers.
        </p>
      </header>

      <div className="mb-10 aspect-[16/10] overflow-hidden rounded-lg border border-foreground/10">
        <DataCenterAtlasCover />
      </div>

      <div className="max-w-2xl space-y-9">
        <section className="space-y-5 text-[15px] leading-relaxed opacity-80">
          <p>
            Data Center Atlas puts data center facilities on a dark, searchable
            globe. The public explorer covers 6,086 mapped Ringmast4r
            facilities.
          </p>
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
