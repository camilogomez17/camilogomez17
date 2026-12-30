import { origin, profile } from "../profile";

export const dynamic = "force-static";

export function GET() {
  return new Response([
    "# " + profile.name,
    profile.description,
    "Skills: " + profile.skills.join(", "),
    "Learning: " + profile.learning.join(", "),
    `[${profile.email}](mailto:${profile.email})`,
    `[Public profile API](${origin}/api/portfolio) · [OpenAPI description](${origin}/openapi.json)\n`,
  ].join("\n\n"), { headers: { "Content-Type": "text/markdown; charset=utf-8", Vary: "Accept" } });
}
