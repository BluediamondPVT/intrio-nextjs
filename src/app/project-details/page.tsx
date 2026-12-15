import { permanentRedirect } from "next/navigation";
import { defaultProjects } from "@/data/projects";

export default function LegacyProjectDetailsRedirect() {
  permanentRedirect(`/projects/${defaultProjects[0].slug}`);
}
