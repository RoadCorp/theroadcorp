import { PROJECTS } from "@/lib/projects";

export const dynamic = "force-static";

const lines = [
  "# RoadCorp",
  "",
  "> The Road to Infinity. RoadCorp is the company behind AveNews, Baylus, Bagaran, Lyóvson.com and Concerned EU.",
  "",
  "## Projects",
  "",
  ...PROJECTS.map(
    (project) => `- [${project.name}](${project.href}): ${project.description}`
  ),
  "",
  "## Contact",
  "",
  "- Website: https://www.theroadcorp.com",
  "- Email: contact@theroadcorp.com",
  "- GitHub: https://github.com/RoadCorp",
  "",
];

const BODY = lines.join("\n");

export function GET() {
  return new Response(BODY, {
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
