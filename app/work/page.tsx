import Container from "@/components/shared/container";
import type { Metadata } from "next";
import { WorkClient } from "./work-client";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Work history of Sefa Oruc, a London-based Marketing Engineer and founder of Wubbie Studio, working with startups on marketing, growth, and digital experiences.",
  keywords: [
    "Sefa Oruc Work",
    "Sefa Oruc Experience",
    "Sefa Oruc Career",
    "Wubbie Studio",
    "Marketing Engineer London",
    "Growth Marketing",
  ],
  openGraph: {
    title: "Work | Sefa Oruc",
    description:
      "Work history of Sefa Oruc, a London-based Marketing Engineer and founder of Wubbie Studio, working with startups on marketing, growth, and digital experiences.",
    url: "https://sefaoruc.com/work",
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
    title: "Work | Sefa Oruc",
    description:
      "Work history of Sefa Oruc, a London-based Marketing Engineer and founder of Wubbie Studio.",
    images: ["/social/sefa-oruc-og.png"],
  },
  alternates: {
    canonical: "https://sefaoruc.com/work",
  },
};

export default function Work() {
  return (
    <Container size="large">
      <WorkClient />
    </Container>
  );
}
