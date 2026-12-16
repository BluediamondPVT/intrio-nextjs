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

export const defaultStudioSettings: StudioSettingsData = {
  brandName: "Intrio",
  email: "contact@intrio.com",
  phoneDisplay: "(212) 555-0134",
  phoneE164: "+12125550134",
  whatsappDigits: "12125550134",
  whatsappPrefill:
    "Hi Intrio Studio, I would like to discuss an interior design project.",
  address: "350 5th Ave, New York, NY 10118",
  hours: "Monday - Saturday 08.00 - 18.00",
  youtubeVideoUrl: "https://www.youtube.com/watch?v=AwhBTrzzqeg",
  defaultLeadCountryCode: "91",
  social: {
    facebook: "https://facebook.com",
    twitter: "https://x.com",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
    whatsapp: "https://wa.me/12125550134",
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
