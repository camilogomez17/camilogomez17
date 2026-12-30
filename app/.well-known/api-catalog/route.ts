import { origin } from "../../profile";

export const dynamic = "force-static";

export function GET() {
  const endpoint = origin + "/api/portfolio";
  return Response.json({
    linkset: [
      {
        anchor: origin + "/.well-known/api-catalog",
        item: [{ href: endpoint, type: "application/json", title: "Camilo Gomez portfolio" }],
      },
      {
        anchor: endpoint,
        "service-desc": [{ href: origin + "/openapi.json", type: "application/json" }],
        "service-doc": [{ href: origin + "/index.md", type: "text/markdown" }],
      },
    ],
  }, { headers: { "Content-Type": 'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"' } });
}
