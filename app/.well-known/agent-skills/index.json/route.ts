import { createHash } from "node:crypto";
import { name, description, markdown } from "../skill";

export const dynamic = "force-static";

export function GET() {
  return Response.json({
    $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
    skills: [{
      name, description, type: "skill-md",
      url: "/.well-known/agent-skills/" + name + "/SKILL.md",
      digest: "sha256:" + createHash("sha256").update(markdown).digest("hex"),
    }],
  });
}
