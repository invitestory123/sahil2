import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { DoorGate } from "@/components/invite/DoorGate";
import { MusicToggle } from "@/components/invite/MusicToggle";
import { SmoothScroll } from "@/components/invite/SmoothScroll";

import { Petals } from "@/components/invite/Petals";
import { Hero } from "@/components/invite/Hero";
import { Countdown } from "@/components/invite/Countdown";
import { InviteText } from "@/components/invite/InviteText";
import { Venue } from "@/components/invite/Venue";
import { Gallery } from "@/components/invite/Gallery";
import { FooterBlessing } from "@/components/invite/FooterBlessing";
import { invitation } from "@/config/invitation";

const siteUrl = "https://sahil--weds--linh.inviteby.top/";
const ogImageUrl = `${siteUrl}og-image.png`;
const title = "Sahil & Linh’s - Wedding Invitation";
const description =
  "Come join us for fun, laughter and love on 16th January 2027 as we begin our new chapter in life!";
const ogImageAlt = "Sahil & Linh’s Wedding Invitation — 16th January 2027";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "author", content: "InviteStory" },
      { name: "theme-color", content: "#7B1E2B" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: siteUrl },
      { property: "og:site_name", content: title },
      { property: "og:locale", content: "en_IN" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:logo", content: ogImageUrl },
      { property: "og:image", content: ogImageUrl },
      { property: "og:image:secure_url", content: ogImageUrl },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: ogImageAlt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:url", content: siteUrl },
      { name: "twitter:site", content: "@invitestory.in" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: ogImageUrl },
      { name: "twitter:image:alt", content: ogImageAlt },
    ],
    links: [{ rel: "canonical", href: siteUrl }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Event",
          name: invitation.mainEvent.title,
          startDate: invitation.mainEvent.startsAt,
          eventStatus: "https://schema.org/EventScheduled",
          location: {
            "@type": "Place",
            name: invitation.venue.name,
            address: invitation.venue.address,
          },
        }),
      },
    ],
  }),
  component: InvitationPage,
});

function InvitationPage() {
  const [opened, setOpened] = useState(false);

  return (
    <div className="paper-bg text-ink relative min-h-screen overflow-x-hidden">
      <SmoothScroll enabled={opened} />
      <Petals />
      <DoorGate onOpen={() => setOpened(true)} />
      <MusicToggle started={opened} />
      <main className="relative z-10">
        <Hero />
        <Countdown />
        <InviteText />
        <Gallery />
        <Venue />
      </main>
      <FooterBlessing />
    </div>
  );
}
