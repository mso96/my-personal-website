import Container from "@/components/shared/container";
import type { Metadata } from "next";
import Link from "next/link";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Side Projects",
  description:
    "Small internet projects, experiments, and products built by Sefa Oruc.",
  openGraph: {
    title: "Side Projects | Sefa Oruc",
    description:
      "Small internet projects, experiments, and products built by Sefa Oruc.",
    url: "https://sefaoruc.com/side-projects",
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
    title: "Side Projects | Sefa Oruc",
    description:
      "Small internet projects, experiments, and products built by Sefa Oruc.",
    images: ["/social/sefa-oruc-og.png"],
  },
  alternates: {
    canonical: "https://sefaoruc.com/side-projects",
  },
};

export default function SideProjectsPage() {
  return (
    <Container size="large" className="animate-enter">
      <div className="mb-9">
        <h1 className="text-lg font-medium tracking-tight mb-3">
          Side Projects
        </h1>
        <p className="max-w-2xl text-[15px] leading-relaxed opacity-70">
          Small products and experiments I build to explore markets, internet
          behavior, data, and useful little workflows.
        </p>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed opacity-70">
          I also run a community, Solo Builders London, for solo founders based
          in London.{" "}
          <a
            href="https://chat.whatsapp.com/GGiTNTrPmKoJVik8eoUHCR?mode=gi_t"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline decoration-foreground/20 underline-offset-4 transition hover:decoration-foreground/60"
          >
            Join us on WhatsApp
          </a>
          .
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <a
          href="https://chat.whatsapp.com/GGiTNTrPmKoJVik8eoUHCR?mode=gi_t"
          target="_blank"
          rel="noopener noreferrer"
          className="group overflow-hidden rounded-lg border border-foreground/10 bg-background transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/15 hover:shadow-[0_14px_38px_rgba(0,0,0,0.07)]"
        >
          <div className="aspect-[1.91/1] overflow-hidden border-b border-foreground/10 bg-foreground/[0.035]">
            <img
              src="/events/coworking-session-vol-1-hero.jpg"
              alt="Solo Builders at Coworking Session Vol. 1"
              className="h-full w-full object-cover object-[center_55%] transition duration-500 group-hover:scale-[1.025]"
            />
          </div>
          <div className="p-4">
            <p className="mb-2 text-xs uppercase tracking-[0.16em] opacity-35">
              community
            </p>
            <h2 className="text-[15px] font-medium tracking-tight">
              Solo Builders London
            </h2>
            <p className="mt-2 text-sm leading-relaxed opacity-65">
              A community of 130 London-based solo founders. We share what
              we&apos;re building, cowork together, and run small events.
            </p>
            <p className="mt-3 text-xs opacity-40">Join on WhatsApp ↗</p>
          </div>
        </a>

        <Link
          href="/side-projects/green-head-music-player"
          className="group overflow-hidden rounded-lg border border-foreground/10 bg-background transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/15 hover:shadow-[0_14px_38px_rgba(0,0,0,0.07)]"
        >
          <div className="aspect-[1.91/1] overflow-hidden border-b border-foreground/10 bg-foreground/[0.035]">
            <img
              src="/side-projects/green-head/green-head-cover.jpg"
              alt="Green Head music player held in a hand in front of a green hill and blue sky, with the player screen in its forehead, speakers in its ears and four yellow folders beside it"
              className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.025]"
            />
          </div>
          <div className="p-4">
            <p className="mb-2 text-xs uppercase tracking-[0.16em] opacity-35">
              hardware
            </p>
            <h2 className="text-[15px] font-medium tracking-tight">
              Green Head
            </h2>
            <p className="mt-2 text-sm leading-relaxed opacity-65">
              A 3D-printed head that brings back the green Windows Media Player
              skins of the 2000s, with an AMOLED screen in the face and speakers
              in the ears.
            </p>
            <p className="mt-3 text-xs opacity-40">View project →</p>
          </div>
        </Link>

        <Link
          href="/side-projects/company-radar"
          className="group overflow-hidden rounded-lg border border-foreground/10 bg-background transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/15 hover:shadow-[0_14px_38px_rgba(0,0,0,0.07)]"
        >
          <div className="aspect-[1.91/1] overflow-hidden border-b border-foreground/10 bg-foreground/[0.035]">
            <img
              src="/side-projects/company-radar-overview.png"
              alt="Company Radar homepage preview"
              className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.025]"
            />
          </div>
          <div className="p-4">
            <p className="mb-2 text-xs uppercase tracking-[0.16em] opacity-35">
              product experiment
            </p>
            <h2 className="text-[15px] font-medium tracking-tight">
              Company Radar
            </h2>
            <p className="mt-2 text-sm leading-relaxed opacity-65">
              An open-source tool for tracking newly registered UK companies,
              market signals, SIC codes, and lightweight email alerts.
            </p>
            <p className="mt-3 text-xs opacity-40">companyradar.uk</p>
          </div>
        </Link>

        <Link
          href="/side-projects/esp32-codex-agent-device"
          className="group overflow-hidden rounded-lg border border-foreground/10 bg-background transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/15 hover:shadow-[0_14px_38px_rgba(0,0,0,0.07)]"
        >
          <div className="aspect-[1.91/1] overflow-hidden border-b border-foreground/10 bg-foreground/[0.035]">
            <img
              src="/side-projects/esp32-codex-agent-device.jpg"
              alt="ESP32 Codex agent device showing a completed task"
              className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.025]"
            />
          </div>
          <div className="p-4">
            <p className="mb-2 text-xs uppercase tracking-[0.16em] opacity-35">
              open-source hardware
            </p>
            <h2 className="text-[15px] font-medium tracking-tight">
              ESP32 Codex Agent Device
            </h2>
            <p className="mt-2 text-sm leading-relaxed opacity-65">
              A pocket-sized device that shows live Codex agent status,
              elapsed time, token usage, and the model while I work.
            </p>
            <p className="mt-3 text-xs opacity-40">View project →</p>
          </div>
        </Link>

        <Link
          href="/side-projects/the-morning-post"
          className="group overflow-hidden rounded-lg border border-foreground/10 bg-background transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/15 hover:shadow-[0_14px_38px_rgba(0,0,0,0.07)]"
        >
          <div className="aspect-[1.91/1] overflow-hidden border-b border-foreground/10 bg-foreground/[0.035]">
            <img
              src="/side-projects/the-morning-post.jpg"
              alt="The Morning Post live AI news channel"
              className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.025]"
            />
          </div>
          <div className="p-4">
            <h2 className="text-[15px] font-medium tracking-tight">
              The Morning Post
            </h2>
            <p className="mt-2 text-sm leading-relaxed opacity-65">
              A fake British news channel that turns any website into a short,
              deeply serious AI television report.
            </p>
            <p className="mt-3 text-xs opacity-40">View project →</p>
          </div>
        </Link>

        <Link
          href="/side-projects/data-center-atlas"
          className="group overflow-hidden rounded-lg border border-foreground/10 bg-background transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/15 hover:shadow-[0_14px_38px_rgba(0,0,0,0.07)]"
        >
          <div className="aspect-[1.91/1] overflow-hidden border-b border-foreground/10 bg-foreground/[0.035]">
            <img
              src="/side-projects/data-center-atlas.jpg"
              alt="Data Center Atlas map of UK data centers"
              className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.025]"
            />
          </div>
          <div className="p-4">
            <p className="mb-2 text-xs uppercase tracking-[0.16em] opacity-35">
              map experiment
            </p>
            <h2 className="text-[15px] font-medium tracking-tight">
              Data Center Atlas
            </h2>
            <p className="mt-2 text-sm leading-relaxed opacity-65">
              A map of data centers, focused on the UK, built from official
              operator sources.
            </p>
            <p className="mt-3 text-xs opacity-40">
              data-center-atlas.sefa9620.workers.dev
            </p>
          </div>
        </Link>

        <Link
          href="/side-projects/earsight"
          className="group overflow-hidden rounded-lg border border-foreground/10 bg-background transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/15 hover:shadow-[0_14px_38px_rgba(0,0,0,0.07)]"
        >
          <div className="aspect-[1.91/1] overflow-hidden border-b border-foreground/10 bg-foreground/[0.035]">
            <img
              src="/side-projects/earsight-2.jpg"
              alt="Earsight device in a purple case with its screen showing Ask"
              className="h-full w-full object-cover object-[center_41%] transition duration-500 group-hover:scale-[1.025]"
            />
          </div>
          <div className="p-4">
            <p className="mb-2 text-xs uppercase tracking-[0.16em] opacity-35">
              open-source wearable
            </p>
            <h2 className="text-[15px] font-medium tracking-tight">
              Earsight
            </h2>
            <p className="mt-2 text-sm leading-relaxed opacity-65">
              An open-source wearable that reads the world out loud for blind
              people.
            </p>
            <p className="mt-3 text-xs opacity-40">View project →</p>
          </div>
        </Link>
      </div>
    </Container>
  );
}
