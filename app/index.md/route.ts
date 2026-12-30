export const dynamic = "force-static";

export function GET() {
  return new Response(
    "# Camilo Gomez\n\nI build websites and web apps.\n\n[jgomezval@icloud.com](mailto:jgomezval@icloud.com)\n",
    { headers: { "Content-Type": "text/markdown; charset=utf-8", Vary: "Accept" } },
  );
}
