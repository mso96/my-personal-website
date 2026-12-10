import Container from "@/components/shared/container";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const dynamic = "force-static";

const description =
  "A map of UK data centres built from official sources, with ownership, grid and energy data. Every figure is sourced, and gaps stay empty.";
const atlas = "https://datacenteratlas.sefaoruc.com";
const repo = "https://github.com/mso96/data-center-atlas";

export const metadata: Metadata = {
  title: "Data Center Atlas",
  description,
  openGraph: {
    title: "Data Center Atlas | Sefa Oruc",
    description,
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
    description,
    images: ["/side-projects/data-center-atlas.jpg"],
  },
  alternates: {
    canonical: "https://sefaoruc.com/side-projects/data-center-atlas",
  },
};

const linkClass =
  "underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground";

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={linkClass}
    >
      {children}
    </a>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-5">
      <h2 className="text-lg font-medium tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="space-y-4 text-[15px] leading-relaxed opacity-80">
      {children}
    </div>
  );
}

function BulletList({ children }: { children: ReactNode }) {
  return (
    <ul className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed opacity-80 marker:opacity-40">
      {children}
    </ul>
  );
}

function Rows({
  rows,
  labelWidth = "sm:grid-cols-[9rem_1fr]",
}: {
  rows: readonly (readonly [string, ReactNode])[];
  labelWidth?: string;
}) {
  return (
    <ul className="divide-y divide-foreground/10 border-y border-foreground/10">
      {rows.map(([label, value]) => (
        <li
          key={label}
          className={`grid gap-1 py-3.5 text-sm leading-relaxed sm:gap-3 ${labelWidth}`}
        >
          <span className="opacity-40">{label}</span>
          <span className="opacity-75">{value}</span>
        </li>
      ))}
    </ul>
  );
}

const counts = [
  ["Sites on the map", "239"],
  ["In London", "102"],
  ["Open today", "218"],
  ["Planned or under construction", "20"],
  ["Closed", "1"],
] as const;

const features: ReactNode[] = [
  <>
    <ExternalLink href={`${atlas}/insights/who-owns-uk-internet`}>
      Who owns the UK&apos;s internet?
    </ExternalLink>{" "}
    traces each site up through Companies House to its ultimate owner, as a
    tree.
  </>,
  <>
    A <ExternalLink href={`${atlas}/timeline`}>timeline</ExternalLink> of
    when sites opened.
  </>,
  <>
    A quiz:{" "}
    <ExternalLink href={`${atlas}/quiz`}>
      How much of your internet is foreign?
    </ExternalLink>
  </>,
  <>
    A heatmap by{" "}
    <ExternalLink href={`${atlas}/?view=heatmap`}>number of sites</ExternalLink>{" "}
    or by{" "}
    <ExternalLink href={`${atlas}/?view=heatmap-mw`}>
      published megawatts
    </ExternalLink>
    .
  </>,
  <>
    <ExternalLink href={`${repo}/issues/new/choose`}>Report an error</ExternalLink>{" "}
    or{" "}
    <ExternalLink href={`${repo}/issues/new/choose`}>
      add a data center
    </ExternalLink>
    . I only change something when the report links to an official source.
  </>,
  <>
    The <ExternalLink href={repo}>source code</ExternalLink> is on GitHub.
  </>,
];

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
            href={atlas}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-md border border-foreground/15 px-3 py-2 text-sm transition hover:border-foreground/25 hover:bg-foreground/[0.04]"
          >
            Visit Data Center Atlas
          </a>
          <a
            href={repo}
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

      <div className="max-w-2xl space-y-12">
        <Section title="What it is">
          <Prose>
            <p>
              <ExternalLink href={atlas}>Data Center Atlas</ExternalLink> is a
              map of the data centres in the UK. I wanted to know where they
              are, who owns them and how much power they use. I couldn&apos;t
              find one place that answered that with sources, so I built it.
            </p>
          </Prose>
          <Rows rows={counts} labelWidth="sm:grid-cols-[14rem_1fr]" />
        </Section>

        <Section title="How I built it">
          <Prose>
            <p>
              It&apos;s a Next.js app on Cloudflare Workers, with the data in
              Cloudflare D1. I never overwrite the live database. To publish new
              data, I create a new D1 database and point the app at it. The map
              uses MapLibre.
            </p>
            <p>
              I did the research with Claude Code agents. Each site has a
              research profile, and every fact in it points to a source.
            </p>
          </Prose>
        </Section>

        <Section title="Where the data comes from">
          <BulletList>
            <li>Operator websites.</li>
            <li>Companies House, for the chain of companies that owns each site.</li>
            <li>
              Permit registers from the Environment Agency, SEPA and Natural
              Resources Wales.
            </li>
            <li>UK Power Networks open data, for the grid.</li>
            <li>
              EPC and DEC energy certificates. I matched them to 102 sites by
              hand.
            </li>
            <li>Ofgem, DESNZ and GOV.UK, for the power stories.</li>
          </BulletList>
        </Section>

        <Section title="How I calculate things">
          <Prose>
            <p>
              The rule is no estimates. Every figure comes from a source. If
              there is no source, the field stays empty. Each chart says how
              many sites it is based on.
            </p>
          </Prose>
          <BulletList>
            <li>
              41 of the 239 sites have a published capacity, 454 MW in total.
              The heatmap&apos;s MW mode uses only those 41.
            </li>
            <li>
              Only 36 of the 239 sites have a sourced opening year. The
              timeline shows the rest as grey dots instead of guessing.
            </li>
            <li>
              In the UK Power Networks area (London, the South East and the
              East of England), 7,386 MVA of data centre
              connections are waiting to connect. 1,184 MVA is connected today.
              The queue is 6.2 times bigger.
            </li>
          </BulletList>
        </Section>

        <Section title="What it does">
          <ul className="divide-y divide-foreground/10 border-y border-foreground/10">
            {features.map((feature, index) => (
              <li
                key={index}
                className="grid grid-cols-[2rem_1fr] gap-3 py-3.5 text-sm leading-relaxed"
              >
                <span className="opacity-30">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="opacity-75">{feature}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="How I use AG Grid">
          <Prose>
            <p>
              The tables on{" "}
              <ExternalLink href={`${atlas}/insights`}>/insights</ExternalLink>{" "}
              and the story pages use{" "}
              <ExternalLink href="https://www.ag-grid.com">AG Grid</ExternalLink>{" "}
              Community (MIT). Every column sorts and filters. A search box
              filters the whole table. Site names link to their pages. On the
              story pages, clicking a bar in the chart filters the table.
            </p>
            <p>Thanks to Sylwia for her help with AG Grid.</p>
          </Prose>
        </Section>

        <section className="rounded-lg border border-foreground/10 p-5 sm:p-6">
          <p className="mb-2 text-xs uppercase tracking-[0.16em] opacity-40">
            Take it apart
          </p>
          <p className="max-w-xl text-sm leading-relaxed opacity-70">
            The code, import instructions, and source attribution are public on
            GitHub.
          </p>
          <a
            href={repo}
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
