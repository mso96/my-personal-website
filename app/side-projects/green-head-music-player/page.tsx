import Container from "@/components/shared/container";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const dynamic = "force-static";

const title = "A Retro Music Player I Built with an ESP32 and a 3D Printer";
const description =
  "Green Head: a 3D-printed head that brings back the green Windows Media Player skins of the 2000s, with an ESP32-S3 AMOLED screen in the face and six speakers in the ears.";
const media = "/side-projects/green-head";
const ogAlt =
  "The green head music player held in a hand in front of a green hill and blue sky, with a playlist on the screen in its forehead, speakers in its ears and four yellow folders beside it";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title: `${title} | Sefa Oruc`,
    description,
    url: "https://sefaoruc.com/side-projects/green-head-music-player",
    images: [
      {
        url: `${media}/green-head-og.jpg`,
        width: 1200,
        height: 630,
        alt: ogAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | Sefa Oruc`,
    description,
    images: [
      { url: `${media}/green-head-og.jpg`, width: 1200, height: 630, alt: ogAlt },
    ],
  },
  alternates: {
    canonical: "https://sefaoruc.com/side-projects/green-head-music-player",
  },
};

const repoContents = [
  [
    "hardware/stl/",
    "Printable STL files for the front and back shells, button caps, screen cover, and a mini head keychain",
  ],
  [
    "firmware/",
    "ESP-IDF firmware for the Waveshare ESP32-S3-Touch-AMOLED-1.8 that plays MP3s from flash or a microSD card, plus a speaker tone test",
  ],
  ["docs/images/", "Design drawings, screen mockups, and build photos"],
  ["README", "Build notes"],
] as const;

const parts = [
  [
    "Brain",
    "Waveshare ESP32-S3-Touch-AMOLED-1.8 (V2): 1.8\" AMOLED touchscreen (368×448), 8 MB PSRAM, 16 MB flash",
  ],
  ["Amplifier", "MAX98357A I2S mono amp (3 W, Class D)"],
  ["Speakers", "6 × 23 mm, 8 Ω, 1 W mini speakers (3 per ear)"],
  [
    "Connectors",
    "JST PH2.0 (so the ears can be detached), Dupont wires",
  ],
  ["Printer", "Bambu Lab P2S"],
  [
    "Finish",
    "Filler primer, airbrush, acrylic paint (white base + green), sandpaper (240 → 800)",
  ],
  ["Closing", "3 mm magnets (the head opens in two halves)"],
] as const;

const wiring = [
  ["Vin", "red", "VBUS (5 V)"],
  ["GND", "brown", "GND"],
  ["BCLK", "green", "IO17"],
  ["LRC", "yellow", "IO40"],
  ["DIN", "orange", "IO42"],
  ["SD / GAIN", "—", "unconnected (9 dB gain)"],
] as const;

const extras = [
  {
    src: "green-head-button-caps.webp",
    alt: "Render of six round button caps with engraved symbols, from above and at an angle",
    caption:
      "Six button caps with engraved symbols: previous, play/pause, stop, next, volume down and volume up.",
  },
  {
    src: "green-head-screen-cover.webp",
    alt: "Renders of the head with the screen cover, and the cover on its own from the front and back",
    caption:
      "A printed cover that protects the screen. The view labels are in Turkish.",
  },
  {
    src: "green-head-mini-head.webp",
    alt: "Renders of a small version of the head from the front, side and back",
    caption: "A mini version of the head. The view labels are in Turkish.",
  },
  {
    src: "green-head-mini-head-keychain.webp",
    alt: "Renders of the mini head with a keyring loop on top, from the front, side and back",
    caption: "The mini head as a keychain. The view labels are in Turkish.",
  },
  {
    src: "green-head-mini-head-belt-clip.webp",
    alt: "Renders of the mini head with a clip on the back, from four angles",
    caption:
      "The mini head with a belt clip. The view labels are in Turkish.",
  },
] as const;

const drafts = [
  {
    src: "green-head-screen-draft-green.png",
    alt: "Draft player screen with a rounded green theme, spectrum bars, time, volume slider and round buttons",
    caption:
      "First draft: a green, rounded theme. The on-screen labels are in Turkish.",
  },
  {
    src: "green-head-screen-draft-cyberpunk.png",
    alt: "Draft player screen with a neon pink and cyan cyberpunk theme",
    caption:
      "Second draft: a neon cyberpunk theme. The track names are in Turkish.",
  },
  {
    src: "green-head-screen-draft-cyberpunk-playlist.png",
    alt: "Playlist view of the cyberpunk draft with six tracks",
    caption:
      "The playlist view of the cyberpunk theme, with Turkish track names.",
  },
] as const;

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

function Figure({
  src,
  alt,
  caption,
  imgClassName = "block h-auto w-full",
  className = "",
  width,
  height,
  loading = "lazy",
}: {
  src: string;
  alt: string;
  caption: ReactNode;
  imgClassName?: string;
  className?: string;
  width?: number;
  height?: number;
  loading?: "lazy" | "eager";
}) {
  return (
    <figure
      className={`overflow-hidden rounded-lg border border-foreground/10 bg-foreground/[0.035] ${className}`}
    >
      <img
        src={`${media}/${src}`}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        className={imgClassName}
      />
      <figcaption className="border-t border-foreground/10 bg-background px-3 py-2 text-xs leading-relaxed opacity-55">
        {caption}
      </figcaption>
    </figure>
  );
}

function Video({
  name,
  caption,
  portrait = false,
  className = "",
  videoClassName = "",
}: {
  name: string;
  caption: ReactNode;
  portrait?: boolean;
  className?: string;
  videoClassName?: string;
}) {
  return (
    <figure
      className={`overflow-hidden rounded-lg border border-foreground/10 bg-foreground/[0.035] ${className}`}
    >
      <video
        controls
        playsInline
        preload="none"
        poster={`${media}/${name}-poster.jpg`}
        className={`block w-full bg-black ${
          portrait ? "aspect-[9/16]" : "aspect-video"
        } ${videoClassName}`}
      >
        <source src={`${media}/${name}.mp4`} type="video/mp4" />
      </video>
      <figcaption className="border-t border-foreground/10 bg-background px-3 py-2 text-xs leading-relaxed opacity-55">
        {caption}
      </figcaption>
    </figure>
  );
}

export default function GreenHeadMusicPlayerPage() {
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
          Hardware project · Inspired by Windows Media Player skins
        </p>
        <h1 className="text-2xl font-medium tracking-tight">{title}</h1>
        <p className="mt-4 text-[15px] leading-relaxed opacity-70">
          A green head on my desk, inspired by the Windows Media Player skins
          of the 2000s, with a retro music player in its face, speakers in its
          ears and buttons on its forehead.
        </p>
      </header>

      <div className="mb-6 max-w-2xl">
        <Prose>
          <p>
            When I was a kid, Windows Media Player skins were so much fun. I
            wanted one as a real object on my desk, so I built one.
          </p>
        </Prose>
      </div>

      <div className="mb-10 flex flex-col items-center gap-4 md:flex-row md:items-start md:justify-center md:gap-5">
        <Figure
          src="wmp-skin-inspiration.jpg"
          alt="A green Windows Media Player skin shaped like a head, with a visualizer screen in its forehead and a speaker grille on each side, on a green hill and blue sky background"
          caption="The 2000s Windows Media Player skin that inspired it."
          width={415}
          height={739}
          imgClassName="block h-auto w-full object-contain md:h-[30rem]"
          className="w-full max-w-[17rem] md:w-[16.85rem] md:max-w-none md:shrink-0"
        />
        <Figure
          src="green-head-finished.jpg"
          alt="The finished green head held in a hand: the music player and a playlist on the screen in its forehead, yellow button caps on top and three speakers in each ear"
          caption="What I built."
          width={803}
          height={1191}
          loading="eager"
          imgClassName="block h-auto w-full object-contain md:h-[30rem]"
          className="w-full max-w-[20rem] md:w-[20.23rem] md:max-w-none md:shrink-0"
        />
      </div>

      <div className="max-w-2xl space-y-12">
        <Section title="The idea">
          <Prose>
            <p>
              I wanted to bring back the green &ldquo;head&rdquo; look of the
              2000s Windows Media Player skins as a real object on my desk: an
              AMOLED screen in the face showing a retro music player, real
              speakers in the ears, and buttons on the forehead. I built
              everything with AI help (Claude, Codex, Hunyuan 3D) and my own 3D
              printer.
            </p>
          </Prose>
          <Video
            name="green-head-demo"
            portrait
            className="mx-auto w-full max-w-[min(17rem,45vh)]"
            videoClassName="mx-auto max-h-[80vh]"
            caption="The finished head on my desk, playing music. This video has sound."
          />
        </Section>

        <Section title="Parts">
          <ul className="divide-y divide-foreground/10 border-y border-foreground/10">
            {parts.map(([label, value]) => (
              <li
                key={label}
                className="grid gap-1 py-3.5 text-sm leading-relaxed sm:grid-cols-[7rem_1fr] sm:gap-3"
              >
                <span className="opacity-40">{label}</span>
                <span className="opacity-75">{value}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Step 1: The 3D model">
          <BulletList>
            <li>
              I generated a rough head model from a reference image with AI
              (Hunyuan 3D) and cleaned it up in Blender.
            </li>
            <li>
              Then, in Python (manifold3d / trimesh), I:
              <ul className="mt-2 list-[circle] space-y-1.5 pl-5">
                <li>made the face symmetrical and straightened the forehead,</li>
                <li>
                  cut a pocket that fits the screen exactly (45.2 × 37.6 mm),
                  so the screen sits flush with the face and no bezel shows,
                </li>
                <li>hollowed out the inside,</li>
                <li>split it into front and back halves with magnet holes,</li>
                <li>
                  added speaker rings in the ears, holes for the buttons, and a
                  notch in the neck for the USB-C cable,
                </li>
                <li>flattened the base so it stands on the desk.</li>
              </ul>
            </li>
            <li>
              Extras: button caps, a screen cover, a mini head keychain and a
              belt clip.
            </li>
          </BulletList>

          <Figure
            src="green-head-ai-raw-model.webp"
            alt="Four views of the rough green head model generated by AI, before cleanup"
            caption="The raw model generated by AI from a reference image, before any cleanup."
          />
          <Figure
            src="green-head-final-model-views.webp"
            alt="Four renders of the final head model: front-top, side with ear speakers, inside of the front half, and the flat base"
            caption="The final model: flush screen pocket in the forehead, speaker holes in the ears, flat base and the inside of the front half with magnet pockets."
          />

          <div className="space-y-3">
            <div className="hidden overflow-hidden rounded-lg border border-foreground/10 bg-[#17181a] sm:block">
              <iframe
                src={`${media}/3d-head-viewer.html`}
                title="Interactive 3D model of the green head"
                loading="lazy"
                className="block aspect-[16/10] w-full"
              />
            </div>
            <a
              href={`${media}/3d-head-viewer.html`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-md border border-foreground/15 px-3 py-2 text-sm transition hover:border-foreground/25 hover:bg-foreground/[0.04]"
            >
              Open the interactive 3D model (drag to rotate, split the two
              halves) ↗
            </a>
          </div>

          <h3 className="pt-2 text-xs uppercase tracking-[0.16em] opacity-40">
            Extras
          </h3>
          <div className="space-y-3">
            {extras.map((extra) => (
              <Figure key={extra.src} {...extra} />
            ))}
          </div>
        </Section>

        <Section title="Step 2: Printing">
          <BulletList>
            <li>
              Bambu Studio, PLA. For the visible surfaces, fine layers
              (0.12–0.16 mm); for small parts, 100% infill (Rectilinear).
            </li>
            <li>
              Lesson learned: shallow domes come out as stair-steps. A flat top
              with rounded edges plus &ldquo;ironing&rdquo; gives much smoother
              results.
            </li>
          </BulletList>
          <Video
            name="green-head-printing"
            portrait
            className="mx-auto w-full max-w-[17rem]"
            caption="The front half of the head printing in white PLA."
          />
        </Section>

        <Section title="Step 3: Painting">
          <ol className="list-decimal space-y-2 pl-5 text-[15px] leading-relaxed opacity-80 marker:opacity-40">
            <li>Light sanding (240 → 400)</li>
            <li>Filler primer with the airbrush, sand again once dry</li>
            <li>White base coat (makes the green look brighter)</li>
            <li>Thin layers of green with the airbrush</li>
            <li>Optional: a clear coat on top</li>
          </ol>
          <div className="grid gap-3 sm:grid-cols-2">
            <Figure
              src="green-head-primed.jpg"
              alt="The head printed and painted white, held in a hand, with the screen in the pocket on its forehead"
              caption="The head in white before the green, with the screen in its pocket."
              imgClassName="block aspect-[9/16] w-full object-cover"
              className="mx-auto w-full max-w-[17rem] sm:max-w-none"
            />
            <Video
              name="green-head-painting"
              portrait
              className="mx-auto w-full max-w-[17rem] sm:max-w-none"
              caption="Airbrushing the green onto the primed head."
            />
          </div>
        </Section>

        <Section title="Step 4: Electronics">
          <Prose>
            <p>
              Speakers: 3 in series in each ear (≈24 Ω per ear). The two ears
              connect in parallel to the amp output through JST plugs, about
              12 Ω total, which is safe for the MAX98357A.
            </p>
          </Prose>
          <div className="grid gap-3 sm:grid-cols-2">
            <Figure
              src="green-head-inside.jpg"
              alt="Inside of the back half of the head: three speakers in each ear, red and black speaker wires, and magnet posts"
              caption="Inside the back half: three speakers in each ear, their wires and the magnet posts."
              imgClassName="block aspect-[12/13] w-full object-cover"
            />
            <Figure
              src="green-head-ear-speakers.jpg"
              alt="One ear of the head held in a hand, with two speakers in their seats and one seat still empty; the ESP32 board lies on the desk behind it"
              caption="Speakers going into their seats in one ear, with the board on the desk behind."
              imgClassName="block aspect-[12/13] w-full object-cover"
            />
          </div>

          <h3 className="pt-2 text-[15px] font-medium tracking-tight">
            MAX98357A → pads on the edge of the ESP32
          </h3>
          <div className="overflow-x-auto rounded-lg border border-foreground/10">
            <table className="w-full min-w-[18rem] border-collapse text-left text-sm">
              <thead className="bg-foreground/[0.035]">
                <tr>
                  {["MAX98357A", "Wire", "Board pad"].map((heading) => (
                    <th
                      key={heading}
                      scope="col"
                      className="px-3 py-2.5 text-xs font-medium uppercase tracking-[0.12em] opacity-50 sm:px-4"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-foreground/10 border-t border-foreground/10">
                {wiring.map(([pin, wire, pad]) => (
                  <tr key={pin}>
                    <th
                      scope="row"
                      className="whitespace-nowrap px-3 py-2.5 font-medium sm:px-4"
                    >
                      {pin}
                    </th>
                    <td className="px-3 py-2.5 opacity-75 sm:px-4">{wire}</td>
                    <td className="px-3 py-2.5 opacity-75 sm:px-4">{pad}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Figure
            src="green-head-wiring-diagram.png"
            alt="Wiring diagram between the ESP32-S3 board, the MAX98357A amplifier and six speakers, three in series per ear with the ears in parallel"
            caption="Wiring between the ESP32-S3 board, the MAX98357A amplifier and the six speakers. The final pins are IO17 (BCLK), IO40 (LRC) and IO42 (DIN), spaced out to avoid solder bridges."
          />

          <h3 className="pt-2 text-[15px] font-medium tracking-tight">
            Soldering lessons
          </h3>
          <BulletList>
            <li>
              The edge pads are tiny (1.27 mm spacing). My first attempt made
              solder bridges and no sound came out.
            </li>
            <li>
              Fixes: flux paste, a fine tip, and skipping a pad between wires
              (that&apos;s why the pins are 17 / 40 / 42 instead of neighbours).
            </li>
            <li>
              Dupont pins didn&apos;t fit the holes, so I cut them, stripped the
              wires and tinned the ends.
            </li>
            <li>
              Taking the board out of its case made soldering much easier, but
              you have to watch the screen&apos;s ribbon cable.
            </li>
          </BulletList>
          <div className="grid gap-3 sm:grid-cols-2">
            <Figure
              src="green-head-amp-board.jpg"
              alt="A purple MAX98357A I2S mono amp breakout board held between two fingers"
              caption="The MAX98357A I2S mono amp."
              imgClassName="block aspect-[4/5] w-full object-cover object-[center_65%]"
            />
            <Figure
              src="green-head-board-wiring.jpg"
              alt="The ESP32-S3 board with red, brown, green, yellow and orange wires soldered to its edge pads"
              caption="The five wires soldered to the pads on the edge of the board."
              imgClassName="block aspect-[4/5] w-full object-cover object-bottom"
            />
          </div>
        </Section>

        <Section title="Step 5: Software">
          <BulletList>
            <li>
              Platform: ESP-IDF 5.5, LVGL 9 graphics library, esp-audio-player
              (MP3/WAV decoding)
            </li>
            <li>
              Sound: I2S, 44.1 kHz, 16-bit; stereo is mixed down to mono (the
              amp is mono), with software volume control.
            </li>
            <li>
              Screen: landscape (448×368), laid out like a classic 2000s
              desktop media player:
              <ul className="mt-2 list-[circle] space-y-1.5 pl-5">
                <li>green 7-segment time digits,</li>
                <li>
                  a 16-band spectrum visualizer that really analyzes the music
                  (Goertzel algorithm),
                </li>
                <li>scrolling song title, kbps / kHz / mono-stereo info,</li>
                <li>position bar, volume slider,</li>
                <li>
                  large prev / play / pause / stop / next buttons, plus shuffle
                  and repeat,
                </li>
                <li>a playlist window: tap a song to play it.</li>
              </ul>
            </li>
            <li>
              Testing on the computer: I compiled the UI on my computer before
              loading it onto the board, so I could see how the screen looks
              without the hardware.
            </li>
          </BulletList>
          <Figure
            src="green-head-screen-final.png"
            alt="Render of the final player screen: green 7-segment clock, spectrum bars, song title, transport buttons, shuffle and repeat, and a playlist"
            caption="The final screen. A preview rendered on a computer, not a photo of the device."
            imgClassName="mx-auto block h-auto w-full sm:max-w-md"
          />
          <h3 className="pt-2 text-xs uppercase tracking-[0.16em] opacity-40">
            Earlier drafts
          </h3>
          <div className="grid gap-3 sm:grid-cols-3">
            {drafts.map((draft) => (
              <Figure key={draft.src} {...draft} />
            ))}
          </div>
          <p className="text-xs leading-relaxed opacity-55">
            These are also previews rendered on a computer, not photos of the
            device.
          </p>
        </Section>

        <Section title="Step 6: Fighting bugs">
          <BulletList>
            <li>
              No sound: solder bridges, fixed by moving the wires to spaced-out
              pins.
            </li>
            <li>
              White screen flashing on and off: the graphics library ran out of
              memory (64 KB wasn&apos;t enough once the screens got richer).
              Switching it to the 8 MB PSRAM fixed it.
            </li>
            <li>
              The board got stuck in a restart loop: I couldn&apos;t load new
              software onto it until I entered download mode by holding BOOT
              while plugging in the USB.
            </li>
            <li>
              Debugging: I wrote small scripts that load the software onto the
              board and then automatically capture its startup log.
            </li>
            <li>
              I tried a 10-band equalizer page (opened by swiping) but took it
              out for now to keep the system stable. It&apos;s planned for a
              future version.
            </li>
          </BulletList>
          <Figure
            src="green-head-screen-equalizer.png"
            alt="Render of a 10-band equalizer screen with yellow sliders from 60 Hz to 16 kHz and a preamp slider"
            caption="The 10-band equalizer page, opened by swiping. Removed for now to keep the system stable; planned for a future version. Rendered on a computer."
            imgClassName="mx-auto block h-auto w-full sm:max-w-md"
          />
        </Section>

        <Section title="Step 7: Loading songs">
          <BulletList>
            <li>
              16 MB flash memory: I shrank the program area to 3 MB (the code
              is only 0.9 MB) and grew the song storage to about 12.9 MB.
            </li>
            <li>
              Songs are converted to 96–128 kbps mono MP3 (it all plays through
              one channel anyway), about 1 MB per minute, so the head holds 3–4
              songs.
            </li>
            <li>
              For more music: drop MP3s into a /Music folder on a microSD card
              and the player finds them automatically.
            </li>
          </BulletList>
        </Section>

        <Section title="What's next">
          <BulletList>
            <li>
              Working buttons (tactile switches on the free pins IO18, IO38,
              IO39, IO41)
            </li>
            <li>Bringing back the equalizer page</li>
            <li>A battery for wireless use</li>
            <li>Support for loading classic skins</li>
          </BulletList>
        </Section>

        <Section title="What I learned">
          <BulletList>
            <li>
              AI tools are great for design and code, but the final call is
              always made by measuring and testing.
            </li>
            <li>
              Soldering pads close together is the hardest part of the project,
              so take it slow and use flux.
            </li>
            <li>
              Small memory limits on microcontrollers (like 64 KB) can cause
              surprising crashes.
            </li>
            <li>
              The smoothness of 3D-printed parts comes from the shape of the
              design as much as from the slicer settings.
            </li>
          </BulletList>
        </Section>

        <Section title="Build your own">
          <Prose>
            <p>
              I put the project on GitHub so you can print and build your own.
              The repo is public and MIT licensed, and Waveshare-derived code
              stays under its own license file. The songs are not in the repo,
              because of copyright.
            </p>
          </Prose>
          <ul className="divide-y divide-foreground/10 border-y border-foreground/10">
            {repoContents.map(([label, value]) => (
              <li
                key={label}
                className="grid gap-1 py-3.5 text-sm leading-relaxed sm:grid-cols-[9.5rem_1fr] sm:gap-3"
              >
                <span className="opacity-55">{label}</span>
                <span className="opacity-75">{value}</span>
              </li>
            ))}
          </ul>
          <a
            href="https://github.com/mso96/green-head"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-md bg-foreground px-3.5 py-2 text-sm font-medium text-background transition-opacity hover:opacity-80"
          >
            View source on GitHub ↗
          </a>
        </Section>
      </div>
    </Container>
  );
}
