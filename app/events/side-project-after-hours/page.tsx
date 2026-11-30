import Container from "@/components/shared/container";
import type { Metadata } from "next";
import Link from "next/link";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Side Project: After Hours",
  description:
    "The first After Hours: two hours of building and one-minute lightning demos at Murasaki Coffee in London.",
  openGraph: {
    title: "Side Project: After Hours | Sefa Oruc",
    description:
      "The first After Hours: two hours of building and one-minute lightning demos at Murasaki Coffee in London.",
    url: "https://sefaoruc.com/events/side-project-after-hours",
    images: [
      {
        url: "/events/side-project-after-hours-hero.jpg",
        width: 1800,
        height: 1200,
        alt: "Builders at Side Project: After Hours",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Side Project: After Hours | Sefa Oruc",
    description:
      "The first After Hours: two hours of building and one-minute lightning demos at Murasaki Coffee in London.",
    images: ["/events/side-project-after-hours-hero.jpg"],
  },
  alternates: {
    canonical: "https://sefaoruc.com/events/side-project-after-hours",
  },
};

const photos = [
  {
    src: "/events/side-project-after-hours-building.jpg",
    alt: "Builders working on laptops at Murasaki Coffee",
  },
  {
    src: "/events/side-project-after-hours-demo.jpg",
    alt: "A polygraph project projected on the wall at Side Project: After Hours",
  },
  {
    src: "/events/side-project-after-hours-group.jpg",
    alt: "Group selfie at Side Project: After Hours",
  },
] as const;

const linkClassName =
  "font-medium text-foreground underline decoration-foreground/20 underline-offset-4 transition hover:decoration-foreground/60";

export default function SideProjectAfterHoursPage() {
  return (
    <Container size="large" className="animate-enter">
      <Link
        href="/events"
        className="mb-8 inline-flex text-sm opacity-50 transition-opacity hover:opacity-100"
      >
        ← All events
      </Link>

      <header className="mb-8">
        <p className="mb-3 text-xs uppercase tracking-[0.16em] opacity-40">
          25 November 2026 · Murasaki Coffee
        </p>
        <h1 className="text-2xl font-medium tracking-tight">
          Side Project: After Hours
        </h1>
      </header>

      <figure className="mb-8 aspect-[16/9] overflow-hidden rounded-lg border border-foreground/10 bg-foreground/[0.035]">
        <img
          src="/events/side-project-after-hours-hero.jpg"
          alt="Builders at Side Project: After Hours"
          className="block h-full w-full object-cover"
        />
      </figure>

      <div className="mb-10 max-w-xl space-y-5 text-[15px] leading-relaxed opacity-80">
        <p>
          The first After Hours, Side Project x Solo Builders London. The
          format: build something in two hours that makes the room go wow, then
          one-minute lightning demos and a little prize.
        </p>
        <p>
          We started at 6:30pm at Murasaki Coffee on Tower Bridge Road, with
          demos at 8:30pm and a 9pm close. It was planned as an intimate 25-30
          builders; 35 went.
        </p>
        <p>
          Co-hosted by Abhyuday Luthra, Dillon Roberts, Adlee H, Sefa Oruc, and
          Naim M. See the{" "}
          <a
            href="https://luma.com/9srn9ba2"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClassName}
          >
            event on Luma
          </a>{" "}
          and{" "}
          <a
            href="https://x.com/LuthraAbhyuday/status/2126264146811294087"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClassName}
          >
            Abhyuday&apos;s recap
          </a>
          : &ldquo;what a night&rdquo;.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {photos.map((photo, index) => (
          <figure
            key={photo.src}
            className={`overflow-hidden rounded-lg border border-foreground/10 bg-foreground/[0.035] ${
              index === 2 ? "sm:col-span-2" : ""
            }`}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              className={`block w-full object-cover ${
                index === 2 ? "aspect-[16/9]" : "aspect-[4/3]"
              }`}
            />
          </figure>
        ))}
      </div>
    </Container>
  );
}
