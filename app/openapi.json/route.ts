import { origin, profile } from "../profile";

export const dynamic = "force-static";

export function GET() {
  const properties = Object.fromEntries(Object.entries(profile).map(([key, value]) =>
    [key, Array.isArray(value) ? { type: "array", items: { type: "string" } } : { type: "string" }]
  ));
  return Response.json({
    openapi: "3.1.0",
    info: { title: "Camilo Gomez portfolio", version: "1.0.0" },
    servers: [{ url: origin }],
    paths: {
      "/api/portfolio": {
        get: {
          operationId: "getPortfolio",
          summary: "Read Camilo Gomez's public profile and contact information",
          security: [],
          responses: {
            "200": {
              description: "Public profile including current skills and topics being learned",
              content: {
                "application/json": {
                  schema: { type: "object", properties, required: Object.keys(profile) },
                  example: profile,
                },
              },
            },
          },
        },
      },
    },
  });
}
