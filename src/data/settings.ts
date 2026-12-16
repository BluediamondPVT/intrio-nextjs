export interface StudioSocialLinks {
  facebook: string;
  twitter: string;
  instagram: string;
  youtube: string;
  whatsapp: string;
}

export interface StudioSettingsData {
  brandName: string;
  email: string;
  phoneDisplay: string;
  phoneE164: string;
  whatsappDigits: string;
  whatsappPrefill: string;
  address: string;
  hours: string;
  youtubeVideoUrl: string;
  defaultLeadCountryCode: string;
  social: StudioSocialLinks;
}

export const GOOGLE_MAPS_PROFILE_URL = "https://share.google/1S3IzasAcZ5s1UiDE";
export const GOOGLE_PROFILE_RATING = 4.9;
export const GOOGLE_PROFILE_REVIEW_COUNT = 129;
export const CANONICAL_PRODUCTION_DOMAIN = "https://eagleinteriorwala.com";

export const defaultStudioSettings: StudioSettingsData = {
  brandName: "Eagle Interior Wala",
  email: "contact@eagleinteriorwala.com",
  phoneDisplay: "+91 81800 11030",
  phoneE164: "+918180011030",
  whatsappDigits: "918180011030",
  whatsappPrefill:
    "Hi Eagle Interior Wala Team, I would like to discuss an interior design, flooring, or stretch ceiling project.",
  address:
    "Chamunda Complex, Narpoli Gaon, Narpoli, Bhiwandi, Maharashtra 421305",
  hours: "Monday - Sunday 09.30 - 21.30",
  youtubeVideoUrl: "https://www.youtube.com/watch?v=AwhBTrzzqeg",
  defaultLeadCountryCode: "91",
  social: {
    facebook: "https://facebook.com",
    twitter: "https://x.com",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
    whatsapp: "https://wa.me/918180011030",
  },
};

export function toYouTubeEmbedUrl(rawUrl: string): string {
  const input = (rawUrl || "").trim();
  if (!input) {
    return "https://www.youtube.com/embed/AwhBTrzzqeg?autoplay=1&mute=1";
  }

  let videoId = "";
  try {
    const parsed = new URL(input);
    if (parsed.hostname.includes("youtu.be")) {
      videoId = parsed.pathname.replace(/^\//, "").split("/")[0] || "";
    } else if (parsed.pathname.includes("/embed/")) {
      videoId = parsed.pathname.split("/embed/")[1]?.split("/")[0] || "";
    } else {
      videoId = parsed.searchParams.get("v") || "";
    }
  } catch {
    if (/^[a-zA-Z0-9_-]{6,20}$/.test(input)) {
      videoId = input;
    }
  }

  if (!videoId) {
    return "https://www.youtube.com/embed/AwhBTrzzqeg?autoplay=1&mute=1";
  }
  return `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=1&mute=1`;
}
