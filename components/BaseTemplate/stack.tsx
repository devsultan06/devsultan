import { IconType } from "react-icons";
import {
  SiDocker, SiExpress, SiFigma, SiGit, SiGithub, SiMongodb, SiNestjs,
  SiNextdotjs, SiNodedotjs, SiPostgresql, SiPostman, SiReact, SiRust,
  SiShadcnui, SiSupabase, SiTailwindcss, SiTypescript, SiVercel,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

const TechStack: { name: string; Icon: IconType; color: string }[] = [
  { name: "React", Icon: SiReact, color: "#087EA4" },
  { name: "Next.js", Icon: SiNextdotjs, color: "#000000" },
  { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
  { name: "React Native", Icon: SiReact, color: "#087EA4" },
  { name: "shadcn/ui", Icon: SiShadcnui, color: "#000000" },
  { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
  { name: "Express", Icon: SiExpress, color: "#000000" },
  { name: "NestJS", Icon: SiNestjs, color: "#E0234E" },
  { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
  { name: "Supabase", Icon: SiSupabase, color: "#3FCF8E" },
  { name: "Rust", Icon: SiRust, color: "#000000" },
  { name: "Git", Icon: SiGit, color: "#F05032" },
  { name: "GitHub", Icon: SiGithub, color: "#181717" },
  { name: "Postman", Icon: SiPostman, color: "#FF6C37" },
  { name: "Figma", Icon: SiFigma, color: "#F24E1E" },
  { name: "Vercel", Icon: SiVercel, color: "#000000" },
  { name: "VS Code", Icon: VscVscode, color: "#007ACC" },
  { name: "Docker", Icon: SiDocker, color: "#2496ED" },
];

export const TechStackSection = () => {
  return (
    <section className="container mx-auto px-4 mb-16">
      <h2 className="text-2xl font-bold mb-8">My Tech Stack</h2>
      <ul className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3">
        {TechStack.map(({ name, Icon, color }) => (
          <li
            key={name}
            className="flex h-16 items-center justify-center gap-2 rounded-sm border border-zinc-200 bg-white px-2 font-semibold text-zinc-900"
          >
            <Icon aria-hidden className="h-6 w-6 shrink-0" style={{ color }} />
            <span className="whitespace-nowrap">{name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};
