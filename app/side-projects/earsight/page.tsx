import Container from "@/components/shared/container";
import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Earsight",
  description:
    "An open-source wearable that reads the world out loud for blind people.",
  openGraph: {
    title: "Earsight | Sefa Oruc",
    description:
      "An open-source wearable that reads the world out loud for blind people.",
    url: "https://sefaoruc.com/side-projects/earsight",
    images: [
      {
        url: "/side-projects/earsight-2.jpg",
        width: 1200,
        height: 1600,
        alt: "Earsight device in a purple case with its screen showing Ask",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Earsight | Sefa Oruc",
    description:
      "An open-source wearable that reads the world out loud for blind people.",
    images: ["/side-projects/earsight-2.jpg"],
  },
  alternates: {
    canonical: "https://sefaoruc.com/side-projects/earsight",
  },
};

const steps = [
  "A chest camera sees what's in front of you.",
  "Press the wrist button and ask a question, like “what's this medicine?”",
  "Hear the answer in about 2 seconds.",
] as const;

const stack = [
  { name: "ElevenLabs", role: "Voice" },
  { name: "Parallel", role: "Trusted search" },
  { name: "Gemini", role: "Vision" },
  { name: "Axiometa kit", role: "Hardware" },
] as const;

export default function EarsightPage() {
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
          Open-source wearable
        </p>
        <h1 className="text-2xl font-medium tracking-tight">Earsight</h1>
        <p className="mt-4 text-[15px] leading-relaxed opacity-70">
          A wearable that reads the world out loud for blind people.
        </p>
      </header>

      <figure className="mb-10 overflow-hidden rounded-lg border border-foreground/10 bg-foreground/[0.035]">
        <img
          src="/side-projects/earsight-2.jpg"
          alt="Earsight device in a purple case with its screen showing Ask"
          className="block aspect-[3/2] w-full object-cover object-[center_40%]"
        />
      </figure>

      <div className="max-w-2xl space-y-9">
        <section className="space-y-5 text-[15px] leading-relaxed opacity-80">
          <p>
            Earsight is an open-source wearable built at the Deen Developer
            Hackathon on 28 November 2026.
          </p>
        </section>

        <section>
          <h2 className="mb-4 text-xs uppercase tracking-[0.16em] opacity-40">
            How it works
          </h2>
          <ol className="divide-y divide-foreground/10 border-y border-foreground/10">
            {steps.map((step, index) => (
              <li
                key={step}
                className="grid grid-cols-[2rem_1fr] gap-3 py-3.5 text-sm leading-relaxed"
              >
                <span className="opacity-30">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="opacity-75">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <figure className="overflow-hidden rounded-lg border border-foreground/10 bg-foreground/[0.035]">
          <img
            src="/side-projects/earsight-1.jpg"
            alt="Earsight hardware without its cover, showing the Axiometa modules"
            loading="lazy"
            className="block aspect-[3/2] w-full object-cover object-[center_60%]"
          />
        </figure>

        <section>
          <h2 className="mb-4 text-xs uppercase tracking-[0.16em] opacity-40">
            Stack
          </h2>
          <ul className="divide-y divide-foreground/10 border-y border-foreground/10">
            {stack.map((item) => (
              <li
                key={item.name}
                className="flex justify-between gap-3 py-3.5 text-sm leading-relaxed"
              >
                <span className="opacity-75">{item.name}</span>
                <span className="opacity-40">{item.role}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-lg border border-foreground/10 p-5 sm:p-6">
          <p className="mb-2 text-xs uppercase tracking-[0.16em] opacity-40">
            Build your own
          </p>
          <p className="max-w-xl text-sm leading-relaxed opacity-70">
            The code, 3D files, and setup are all on GitHub.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <a
              href="https://github.com/mso96/earsight"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-md bg-foreground px-3.5 py-2 text-sm font-medium text-background transition-opacity hover:opacity-80"
            >
              View source on GitHub ↗
            </a>
            <a
              href="https://x.com/msefaoruc/status/2127166542945120479"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-md border border-foreground/15 px-3.5 py-2 text-sm font-medium transition-colors hover:bg-foreground/[0.05]"
            >
              Launch post on X ↗
            </a>
          </div>
        </section>

        <section className="min-h-24 overflow-hidden">
          <blockquote className="twitter-tweet" data-dnt="true">
            <a href="https://x.com/msefaoruc/status/2127166542945120479">
              View post on X
            </a>
          </blockquote>
        </section>
      </div>

      <Script
        src="https://platform.twitter.com/widgets.js"
        strategy="lazyOnload"
      />
    </Container>
  );
}
