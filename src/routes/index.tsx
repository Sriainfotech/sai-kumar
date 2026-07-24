import { createFileRoute } from "@tanstack/react-router";
import { DigitalCard } from "@/components/digital-card/DigitalCard";
import { cardData } from "@/lib/card-data";

const title = `${cardData.name} — ${cardData.designation} · ${cardData.company}`;
const description = `${cardData.tagline} Save ${cardData.name}'s digital business card, connect on socials, and reach ${cardData.company} instantly.`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <DigitalCard data={cardData} />;
}
