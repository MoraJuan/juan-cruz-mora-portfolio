import type { SkillGroupId } from "@/lib/types";

export type Locale = "es" | "en";

export type ProjectCopy = {
  tagline: string;
  problem: string;
  built: string[];
  decisions: string[];
  notes?: string;
  imageCaptions?: Record<string, string>;
  imageAlts?: Record<string, string>;
};

/** Section heading: `em` is the emphasised part that closes the title. */
export type Heading = {
  label: string;
  title: string;
  em: string;
  text?: string;
};

export type Dictionary = {
  skipToContent: string;
  nav: {
    home: string;
    about: string;
    projects: string;
    process: string;
    stack: string;
    experience: string;
    contact: string;
    menuOpen: string;
    menuClose: string;
    primary: string;
    mobile: string;
  };
  cv: {
    download: string;
    es: string;
    en: string;
  };
  lang: {
    switchTo: string;
    es: string;
    en: string;
  };
  theme: {
    toLight: string;
    toDark: string;
  };
  hero: {
    credential: string;
    title: string;
    em: string;
    description: string;
    viewProjects: string;
    photoAlt: string;
  };
  askAi: {
    title: string;
    chatTitle: string;
    thinkingLabel: string;
    doneLabel: string;
    prompt: string;
    greeting: string;
    youLabel: string;
    assistantLabel: string;
    composerHint: string;
    viewPortfolio: string;
    openChat: string;
    openChatAria: string;
    fabTeaser: string;
    askAnother: string;
    clearChat: string;
    questions: Record<
      "who" | "projects" | "ai-work" | "stack" | "safeshot" | "available",
      {
        label: string;
        steps: string[];
        answer: string;
      }
    >;
  };
  about: Heading & {
    lead: string;
    body: string[];
    facts: { term: string; items: { name: string; detail: string }[] }[];
  };
  projects: Heading & {
    openCase: string;
    close: string;
    problem: string;
    built: string;
    decisions: string;
    stack: string;
    screenshots: string;
    repository: string;
    demo: string;
    walkthrough: string;
    walkthroughCaption: string;
    moreOnGithub: string;
    status: {
      shipped: string;
      "in-progress": string;
      draft: string;
    };
    items: Record<string, ProjectCopy>;
  };
  process: Heading & {
    steps: { name: string; text: string }[];
  };
  stack: Heading & {
    groups: Record<SkillGroupId, string>;
  };
  experience: Heading & {
    roles: {
      period: string;
      role: string;
      organization: string;
      text: string;
      results: string[];
    }[];
  };
  contact: Heading & {
    email: string;
  };
  footer: {
    toTop: string;
  };
};
