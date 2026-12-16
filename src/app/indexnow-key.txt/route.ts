import { getIndexNowConfig } from "@/lib/indexNow";

export function GET() {
  const { key } = getIndexNowConfig();
  return new Response(key, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
