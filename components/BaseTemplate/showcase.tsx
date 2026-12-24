import Image from "next/image";
import { UserProjectsData2 } from "../../config/user-data/projects";
import { Marquee } from "../magicui/marquee";

export const ProjectShowcase = () => {
  return (
    <section
      aria-label="Screenshots of projects I have worked on"
      className="w-full"
    >
      <Marquee
        pauseOnHover
        repeat={2}
        className="p-0 py-1 [--duration:140s] [--gap:0.25rem] motion-reduce:overflow-x-auto motion-reduce:[&>div]:animate-none motion-reduce:[&>div:nth-child(2)]:hidden"
      >
        {UserProjectsData2.map((project, index) => (
          <a
            key={project.title}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            title={project.title}
            className="relative block h-40 md:h-64 aspect-video shrink-0 overflow-hidden rounded-lg border border-zinc-800 bg-zinc-800"
          >
            <Image
              src={project.previewImage}
              alt={project.title}
              fill
              sizes="(min-width: 768px) 456px, 285px"
              priority={index < 4}
              className="object-cover object-top"
            />
          </a>
        ))}
      </Marquee>
    </section>
  );
};
