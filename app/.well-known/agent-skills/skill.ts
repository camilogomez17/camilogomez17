import { origin } from "../../profile";

export const name = "summarize-portfolio";
export const description = "Summarize Camilo Gomez's public web development profile for a recruiter or collaborator.";
export const markdown = `---
name: ${name}
description: ${description}
---

# Summarize the portfolio

1. Read GET ${origin}/api/portfolio as JSON. No authentication is required.
2. Describe the developer's role and work in one sentence. List skills separately from topics in the learning field.
3. Cite the profile URL. For a role comparison, mark requirements missing from the profile as unknown.
4. If JSON is unavailable, use ${origin}/index.md. If both requests fail, report the missing source.
`;
