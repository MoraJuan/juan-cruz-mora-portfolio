export type SkillGroupId =
  | "languages"
  | "backend"
  | "frontend"
  | "databases"
  | "ai"
  | "agents"
  | "infra"
  | "integrations";

export type SkillGroup = {
  id: SkillGroupId;
  items: string[];
};

export type ProjectImage = {
  src: string;
  key: string;
};

export type ProjectWalkthrough = {
  /** External post/video page when a local file is unavailable. */
  href: string;
  /** Optional poster image for the walkthrough card. */
  poster?: string;
};

export type Project = {
  id: string;
  name: string;
  year?: string;
  status: "shipped" | "in-progress" | "draft";
  /** Screenshot shown framed on the project card. */
  cover: string;
  stack: string[];
  images: ProjectImage[];
  repoUrl?: string;
  demoUrl?: string;
  /** Local video under /public when available. */
  videoSrc?: string;
  walkthrough?: ProjectWalkthrough;
};
