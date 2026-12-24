import { projects } from "@/data/projects";
import type { Project } from "@/lib/types";
import { CoverScene } from "./CoverScene";

const COVERS = ["cover-0", "cover-1", "cover-2", "cover-3"];

type ProjectCoverProps = {
  project: Project;
  className: string;
  /** Position of the framed screenshot inside the cover. */
  shotClassName: string;
  still?: boolean;
};

/** Gradient backdrop with the framed screenshot, shared by card and case. */
export function ProjectCover({
  project,
  className,
  shotClassName,
  still = false,
}: ProjectCoverProps) {
  const gradient = COVERS[projects.indexOf(project) % COVERS.length];

  return (
    <div
      className={`cover ${still ? "cover--still" : ""} ${gradient} relative w-full overflow-hidden ${className}`}
    >
      <div
        className={`cover-shot absolute overflow-hidden rounded-t-lg bg-white shadow-[0_24px_60px_-12px_rgb(4_9_32/0.55)] ring-1 ring-navy/10 ${shotClassName}`}
      >
        <div className="flex h-6 items-center gap-1.5 bg-[#eef1fb] px-3">
          <span className="size-1.5 rounded-full bg-[#b9c1de]" />
          <span className="size-1.5 rounded-full bg-[#b9c1de]" />
          <span className="size-1.5 rounded-full bg-[#b9c1de]" />
        </div>
        <CoverScene project={project} still={still} />
      </div>
    </div>
  );
}
