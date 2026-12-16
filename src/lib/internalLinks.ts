import { cityLocations, type CityLocationPageData } from "@/data/locations";
import type { ServiceItem } from "@/data/services";

const STOP_WORDS = new Set([
  "the",
  "and",
  "for",
  "with",
  "that",
  "this",
  "from",
  "your",
  "into",
  "space",
  "design",
  "interior",
  "interiors",
  "home",
]);

function tokenize(parts: string[]): string[] {
  return parts
    .join(" ")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !STOP_WORDS.has(w));
}

export function matchRelevantServices(
  textParts: string[],
  services: ServiceItem[],
  limit = 3
): ServiceItem[] {
  if (services.length === 0) return [];
  const tokens = new Set(tokenize(textParts));

  const scored = services.map((service, index) => {
    const corpus = [
      service.title,
      service.slug.replace(/-/g, " "),
      service.shortDesc,
      ...service.highlights,
    ]
      .join(" ")
      .toLowerCase();

    let score = 0;
    for (const token of tokens) {
      if (corpus.includes(token)) {
        score += service.title.toLowerCase().includes(token) ? 3 : 1;
      }
    }
    return { service, score, index };
  });

  scored.sort((a, b) => b.score - a.score || a.index - b.index);
  return scored.slice(0, limit).map((item) => item.service);
}

export function matchRelevantLocations(
  textParts: string[],
  limit = 3
): CityLocationPageData[] {
  const haystack = textParts.join(" ").toLowerCase();
  const scored = cityLocations.map((loc, index) => {
    let score = 0;
    if (haystack.includes(loc.city.toLowerCase())) score += 5;
    if (loc.neighborhoods.some((n) => haystack.includes(n.toLowerCase()))) {
      score += 3;
    }
    return { loc, score, index };
  });

  scored.sort((a, b) => b.score - a.score || a.index - b.index);
  return scored.slice(0, limit).map((item) => item.loc);
}
