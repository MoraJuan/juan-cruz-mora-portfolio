"use client";

import { ChevronRight } from "lucide-react";
import { useCallback, useState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { Section } from "@/components/Section";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import type { Project } from "@/lib/types";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";

export function Projects() {
  const { t } = useLocale();
  const [active, setActive] = useState<Project | null>(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <Section
      id="proyectos"
      heading={t.projects}
      action={
        <a
          href={site.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="link-arrow"
        >
          {t.projects.moreOnGithub}
          <ChevronRight className="size-4" aria-hidden />
        </a>
      }
    >
      <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2 md:gap-y-20">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            onOpen={setActive}
          />
        ))}
      </div>

      {active ? <ProjectModal project={active} onClose={close} /> : null}
    </Section>
  );
}
