import { ProjectSlider, type Project } from "@/components/project-slider";
import { Section } from "@/components/section";

// Add as many as you like. Projects two and three are still placeholders.
// "image" is a picture in the public folder. Make it 2600 by 1900 so it stays sharp, and give a new version
// a new file name, or visitors may keep seeing the old one. Leave out "live" or "code" to hide that button.
const projects: Project[] = [
  {
    name: "Twindow",
    text: "A social calendar for finding time to hang out. Mark when you're free and see when your friends are too.",
    tools: ["React", "TypeScript", "Node.js", "Express", "MongoDB"],
    image: "/twindow-demo.webp",
    code: "https://github.com/forkidesu/twindow-app",
  },
  {
    name: "Project two",
    text: "The problem it solves and the part you're most proud of.",
    tools: ["Next.js", "TypeScript"],
    image: "",
    live: "https://portfoliodesu.vercel.app",
    code: "https://github.com/forkidesu",
  },
  {
    name: "Project three",
    text: "What you learned building it, with links to the code and the live site.",
    tools: ["HTML", "CSS", "JavaScript"],
    image: "",
    live: "https://portfoliodesu.vercel.app",
    code: "https://github.com/forkidesu",
  },
];

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <p className="mx-auto max-w-2xl leading-loose">
        Web apps and side projects I&apos;ve built.
      </p>
      <ProjectSlider projects={projects} />
    </Section>
  );
}
