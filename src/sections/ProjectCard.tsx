"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useLocale } from "@/components/LocaleProvider";
import { Reveal } from "@/components/Reveal";
import type { Project } from "@/lib/types";

const COVERS = ["cover-0", "cover-1", "cover-2", "cover-3"];

type ProjectCardProps = {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
};

export function ProjectCard({ project, index, onOpen }: ProjectCardProps) {
  const { t } = useLocale();
  const copy = t.projects.items[project.id];
  if (!copy) return null;

  return (
    <Reveal as="article" className="h-full" delay={(index % 2) * 90}>
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="group flex h-full w-full flex-col text-left"
      >
        <div
          className={`cover ${COVERS[index % COVERS.length]} relative aspect-[16/11] w-full overflow-hidden rounded-lg`}
        >
          <div className="cover-shot absolute inset-x-[8%] top-[13%] overflow-hidden rounded-t-lg bg-white shadow-[0_24px_60px_-12px_rgb(4_9_32/0.55)] ring-1 ring-navy/10 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-3">
            <div className="flex h-6 items-center gap-1.5 bg-[#eef1fb] px-3">
              <span className="size-1.5 rounded-full bg-[#b9c1de]" />
              <span className="size-1.5 rounded-full bg-[#b9c1de]" />
              <span className="size-1.5 rounded-full bg-[#b9c1de]" />
            </div>
            <div className="relative aspect-[16/10]">
              <Image
                src={project.cover}
                alt=""
                fill
                sizes="(min-width: 768px) 560px, 90vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>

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
    </Reveal>
  );
}
