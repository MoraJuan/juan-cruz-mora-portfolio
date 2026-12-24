"use client";

import { ArrowRight } from "lucide-react";
import { useLocale } from "@/components/LocaleProvider";
import type { Project } from "@/lib/types";
import { ProjectCover } from "./ProjectCover";

type ProjectCardProps = {
  project: Project;
  onOpen: (project: Project, card: HTMLElement) => void;
};

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const { t } = useLocale();
  const copy = t.projects.items[project.id];
  if (!copy) return null;

  return (
    <article className="h-full">
      <button
        type="button"
        onClick={(event) => onOpen(project, event.currentTarget)}
        className="group flex h-full w-full flex-col text-left"
      >
        <ProjectCover
          project={project}
          className="aspect-[16/11] rounded-lg"
          shotClassName="inset-x-[8%] top-[13%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-3"
        />

        <div className="flex flex-1 flex-col pt-5">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="text-xl font-semibold tracking-[-0.02em]">
              {project.name}
            </h3>
            <p className="shrink-0 text-sm text-muted">
              {t.projects.status[project.status]}, {project.year}
            </p>
          </div>
          <p className="mt-2 max-w-[30rem] text-[0.95rem] leading-relaxed text-muted">
            {copy.tagline}
          </p>
          <div className="mt-auto flex items-end justify-between gap-6 pt-5 text-sm">
            <p className="text-muted">{project.stack.slice(0, 4).join(", ")}</p>
            <span className="inline-flex shrink-0 items-center gap-2 font-semibold">
              {t.projects.openCase}
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden
              />
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}
