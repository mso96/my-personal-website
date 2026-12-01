import Container from "@/components/shared/container";
import type { Metadata } from "next";
import { TechGearClient } from "./tech-gear-client";

export const metadata: Metadata = {
  title: "Tech Gear",
  description:
    "The cameras, computers, phone, drone, and RC gear Sefa uses for building, filming, and experimenting.",
};

const gear = [
  {
    name: "Apple iPhone 14 Pro",
    image: "/tech-gear/apple-iphone-14-pro.jpg",
  },
  {
    name: "MacBook Pro Max",
    image: "/tech-gear/macbook-pro-max.jpg",
  },
  {
    name: "DJI Osmo Pocket 3",
    image: "/tech-gear/dji-osmo-pocket-3.jpg",
  },
  {
    name: "DJI Mini 4 Pro Drone",
    image: "/tech-gear/dji-mini-4-pro-drone.jpg",
  },
  {
    name: "Sony Handycam HDR-SR7",
    image: "/tech-gear/sony-handycam-hdr-sr7.jpg",
  },
  {
    name: "Arrma QUAKE 223S",
    image: "/tech-gear/arrma-quake-223s.jpg",
  },
  {
    name: "Fujifilm X-T50",
    image: "/tech-gear/fujifilm-x-t50.jpg",
  },
  {
    name: "Anker Power Bank 165W",
    image: "/tech-gear/anker-power-bank-165w.jpg",
  },
  {
    name: "Bambu Lab P2S Combo",
    image: "/tech-gear/bambu-lab-p2s-combo.jpg",
  },
] as const;

export default function TechGearPage() {
  return (
    <Container size="large" className="animate-enter">
      <div className="mb-8">
        <h1 className="text-lg font-medium tracking-tight mb-3">
          My Tech Gear
        </h1>
        <p className="text-[15px] leading-relaxed opacity-70">
          The tools I use for building, filming, experimenting, and getting
          ideas out into the world.
        </p>
      </div>

      <TechGearClient gear={gear} />
    </Container>
  );
}
