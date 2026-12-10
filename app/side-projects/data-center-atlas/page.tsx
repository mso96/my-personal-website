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
  "A MapLibre globe with clustered facilities on OpenFreeMap Dark",
  "Search and filters for narrowing down the map",
  "Selection kept in sync with the URL",
  "Separate Overview, Specs, and Location pages for every mapped facility",
  "A replaceable repository with demo, SQLite, and D1 options",
  <>
    A heatmap of the map, by{" "}
    <ExternalLink href={`${atlas}/?view=heatmap`}>number of sites</ExternalLink>{" "}
    or by{" "}
    <ExternalLink href={`${atlas}/?view=heatmap-mw`}>
      published megawatts
    </ExternalLink>
    . The view is kept in the URL with every filter.
  </>,
  <>
    <ExternalLink href={`${atlas}/insights/who-owns-uk-internet`}>
      Who owns the UK&apos;s internet?
    </ExternalLink>
    : each site&apos;s operating company traced up through Companies House to
    its ultimate owner. Every traced site also has an ownership tree on its own
    page.
  </>,
  <>
    A <ExternalLink href={`${atlas}/timeline`}>timeline</ExternalLink> of
    when sites opened, for the whole UK or just London. Dated sites are orange,
    sites with no known year are grey, and planned or under-construction sites
    are grey rings.
  </>,
  <>
    A quiz,{" "}
    <ExternalLink href={`${atlas}/quiz`}>
      How much of your internet is foreign?
    </ExternalLink>
    , that goes from the services you use to their providers and then to the
    owners of the Atlas sites behind them.
  </>,
  <>
    A &ldquo;Report an error&rdquo; link on every site page and in the map&apos;s
    side panel, and an &ldquo;Add a data center&rdquo; link at the foot of the
    side panel (&ldquo;Know a site that&apos;s missing?&rdquo;). Both open a
    short GitHub issue form; the error form is already filled in with the
    site&apos;s name, ID and page. Every report needs a link to an official
    source before I change anything.
  </>,
  <>
    The full{" "}
    <ExternalLink href={repo}>source code on GitHub</ExternalLink>, with the
    research files and import instructions.
  </>,
];

const tables = [
  [
    "/insights",
    "Substations: grid supply point, Atlas sites, import used (%), peak (MW), asset limit (MW), technical limits, large projects, large demand (MVA), the GB peak forecast for its first and last year (MW), and carbon (gCO₂/kWh).",
  ],
  [
    "/insights/homes",
    "Every site with a power figure: rank, data centre, operator, homes, MW, what the figure is based on, and the published figure as written.",
  ],
  [
    "/insights/who-owns-uk-internet",
    "Every traced site: data centre, operating company, ultimate owner, owner's country, and MW. The name links to that site's ownership tree.",
  ],
  [
    "/insights/ai-power",
    "Every council area in the UK Power Networks table: area, county, MVA connected today, and MVA waiting to connect.",
  ],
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
              map of the data centres in the UK. I wanted to know where the
              buildings that run the internet here actually are, who owns them
              and how much power they use, and I couldn&apos;t find one place
              that answered that with sources. So I built it.
            </p>
            <p>
              Every site on the map has its name, operator and street address
              checked against the operator&apos;s own website or a UK government
              record, and each site page links to its sources.
            </p>
          </Prose>
          <Rows rows={counts} labelWidth="sm:grid-cols-[14rem_1fr]" />
        </Section>

        <Section title="How I built it">
          <Prose>
            <p>
              The app is Next.js, running on Cloudflare Workers through the
              OpenNext adapter, with the data in Cloudflare D1. The data sits
              behind a replaceable repository, so the same app can run on demo
              data, SQLite, or Cloudflare D1. I work on a local SQLite database
              and export it to D1. A clean checkout starts in demo mode until
              the documented import is reproduced.
            </p>
            <p>
              I never update the live database in place. To publish new data, I
              create a new D1 database (named by date, like atlas-20261210),
              apply the migrations, import the full snapshot, check the row
              counts, then point the Worker&apos;s binding at the new database
              and deploy. The old database stays as it was, so a rollback brings
              back the previous Worker with its own data, and nobody ever reads
              a half-imported database.
            </p>
            <p>
              The map uses OpenFreeMap Dark and MapLibre for the globe and
              clusters. The selected facility stays in sync with the URL, and
              search and filters help narrow things down. The heatmap uses
              MapLibre&apos;s own heatmap layer.
            </p>
            <p>
              The starting list of sites came from Ringmast4r&apos;s
              Global-Data-Center-Map, and I reviewed every UK record from it.
              The research was done with Claude Code agents. Each site has a
              research profile, a JSON file in the repo where every fact points
              to a source with the date it was read. A fact is only shown once
              the site&apos;s name, operator and address have been matched to
              that source. Records that turned out to be offices, duplicates,
              closed or impossible to confirm are hidden, not deleted.
            </p>
          </Prose>
        </Section>

        <Section title="Where the data comes from">
          <BulletList>
            <li>
              Operator websites and PDFs, for names, addresses and published
              specifications.
            </li>
            <li>
              Companies House, for the company that runs each site and the
              chain of companies that controls it. Where the register stops at
              a UK company that names no one above it, I use the parent it
              reports to the Global LEI Index, if any.
            </li>
            <li>
              Permit registers from the Environment Agency, SEPA and Natural
              Resources Wales. Generator permits are how some sites, such as
              Amazon Web Services ones, can be found at all.
            </li>
            <li>
              Council planning portals for planned sites, and public PeeringDB
              facility records for some smaller ones. The site page says when a
              site comes only from one of these.
            </li>
            <li>
              UK Power Networks open data, for substations, grid headroom and
              the queue of data centres waiting to connect.
            </li>
            <li>
              EPC and DEC energy certificates. I matched them to 102 sites by
              hand, about 45% of the sites in England and Wales (the registers
              don&apos;t cover Scotland or Northern Ireland). A certificate is
              only attached when it names the data centre or its operator at
              that street, or covers the whole building at exactly that address.
            </li>
            <li>
              Ofgem, DESNZ and GOV.UK for the power stories: the typical
              home&apos;s electricity use, the UK&apos;s winter peak, and the
              size of a new nuclear power station.
            </li>
            <li>
              postcodes.io (ONS and Ordnance Survey open data) for the map
              pins, unless a permit or the operator&apos;s own map places the
              site more exactly.
            </li>
          </BulletList>
          <Prose>
            <p>
              Industry directories were only used to find candidates, never as
              the source of a fact.
            </p>
          </Prose>
        </Section>

        <Section title="How I calculate things">
          <Prose>
            <p>
              The rule is no estimates. Every figure on the site comes from a
              source, and where there is no source the field stays empty. That
              makes some charts look thin, so each one says how many sites it is
              based on.
            </p>
          </Prose>
          <BulletList>
            <li>
              Published capacity is known for only 41 of the 239 sites, 454 MW
              in total. The heatmap&apos;s MW mode uses only those sites and
              says so (&ldquo;41 of 239 sites&rdquo;). A campus total shared by
              several sites is left out.
            </li>
            <li>
              Only 36 of the 239 sites have a sourced opening year. The timeline
              still shows the other sites, as grey dots, instead of guessing a
              year for them.
            </li>
            <li>
              In the UK Power Networks area (London, the South East and the
              East of England), 7,386 MVA of data-centre connections are queued
              against 1,184 MVA already connected, 6.2 times as much. These are
              UKPN&apos;s own totals by council area, so they are not a UK
              figure.
            </li>
            <li>
              Grid and substation details are shown for 73 sites, the ones
              inside a UKPN supply area. 61 of them also show the spare
              capacity of their local substation in MW. For the other 12 the
              substation name doesn&apos;t match exactly one row in UKPN&apos;s
              data, so no MW is shown.
            </li>
          </BulletList>
          <Prose>
            <p>
              When I turn power into homes, I treat 1 MVA as at most 1 MW and
              assume the site runs flat out all year, so those numbers are
              ceilings and the site says &ldquo;up to&rdquo;.
            </p>
          </Prose>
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
              <ExternalLink href={atlas}>Data Center Atlas</ExternalLink> use{" "}
              <ExternalLink href="https://www.ag-grid.com">AG Grid</ExternalLink>{" "}
              Community (MIT). I use ag-grid-react and ag-grid-community, both
              at v36.3. It runs every data table on{" "}
              <ExternalLink href={`${atlas}/insights`}>/insights</ExternalLink>{" "}
              and the story explorers, including{" "}
              <ExternalLink href={`${atlas}/insights/who-owns-uk-internet`}>
                who owns the UK&apos;s internet
              </ExternalLink>
              . There are four tables:
            </p>
          </Prose>
          <Rows rows={tables} labelWidth="sm:grid-cols-[13rem_1fr]" />
          <Prose>
            <p>
              I register only the modules those tables need: ClientSideRowModel,
              the text filter, the number filter, the quick filter, and cell
              style. The rest of the library tree-shakes out.
            </p>
            <p>
              The grid is loaded in the browser only, after the page is
              interactive, so it never goes into the Worker bundle. Until it
              loads, and for anyone without JavaScript, the same rows show as a
              plain HTML table. Both use one formatter, so the text is the same
              either way.
            </p>
            <p>
              The server pages describe each column as plain data: a field, a
              header, a format (text, count, decimal or percent), and optionally
              a link field, a prefix field and a width. One component turns that
              into AG Grid column definitions. Number columns are right-aligned
              and formatted for en-GB, and an empty cell shows a dash.
            </p>
            <p>
              Every column sorts, resizes, and filters on its own. Text columns
              get a text filter and number columns get a number filter. Columns
              can&apos;t be dragged out of order. One search box drives the
              quick filter, and that search reads the formatted text on screen,
              such as &ldquo;up to 12,000&rdquo;, rather than the raw number. A
              count above the table shows how many rows match.
            </p>
            <p>
              On the story pages the chart and the table work together. Clicking
              a bar, for example an owner&apos;s country, narrows the table to
              those sites and adds a chip above it. Clicking the chip clears the
              filter.
            </p>
            <p>
              A custom cell renderer turns names into links to each site&apos;s
              page. Tables of 12 rows or fewer use autoHeight. Longer ones get
              a fixed height and scroll inside it. Cell text stays selectable,
              so it can be copied.
            </p>
            <p>
              I start from the Quartz theme and its dark color scheme, then
              re-skin it with the Atlas palette through themeQuartz.withParams.
              The background is #0B0B0B and the accent is orange, #F97316, with
              the same greys for the header and borders as the rest of the site.
              Each table has a small &ldquo;Table: AG Grid&rdquo; credit under
              it.
            </p>
            <p>
              Thanks to Sylwia for her help with AG Grid. It made these tables
              much better.
            </p>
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
