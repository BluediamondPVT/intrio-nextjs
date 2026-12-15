import { permanentRedirect } from "next/navigation";
import { homeServices } from "@/data/services";

export default function LegacyServiceDetailsRedirect() {
  permanentRedirect(`/services/${homeServices[0].slug}`);
}
