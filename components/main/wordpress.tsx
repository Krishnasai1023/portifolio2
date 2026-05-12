import { ProjectCard } from "@/components/sub/project-card";
import { WORDPRESS_PROJECTS } from "@/constants";

export const WordPress = () => {
  return (
    <section
      id="wordpress"
      className="flex flex-col items-center justify-center py-20"
    >
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-300 py-20">
        WordPress Projects
      </h1>

      <p className="max-w-4xl px-6 text-center text-base leading-8 text-gray-300 md:text-lg md:px-10">
        Freelance WordPress work focused on delivering sites that are easier to
        update, visually polished, and structured for clients who need a
        maintainable web presence.
      </p>

      <div className="mt-14 grid w-full gap-10 px-6 md:grid-cols-2 xl:grid-cols-3 md:px-10">
        {WORDPRESS_PROJECTS.map((project) => (
          <ProjectCard
            key={project.title}
            src={project.image}
            title={project.title}
            description={project.description}
          />
        ))}
      </div>
    </section>
  );
};