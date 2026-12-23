import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { Words } from "@/components/Words";
import type { Heading } from "@/data/i18n/types";

type SectionProps = {
  id: string;
  heading: Heading;
  /** Sits next to the heading on wide screens, below it otherwise. */
  aside?: ReactNode;
  /** Sits under the heading, aligned with it. */
  action?: ReactNode;
  children?: ReactNode;
};

export function SectionHeading({
  id,
  heading,
}: {
  id: string;
  heading: Heading;
}) {
  return (
    <>
      <h2
        id={id}
        className="display text-balance text-[clamp(1.9rem,3.4vw,2.35rem)] leading-[1.1] tracking-[-0.035em]"
      >
        <Words text={heading.title} className="rise-word" />{" "}
        <em>
          <Words
            text={heading.em}
            className="rise-word"
            start={heading.title.split(" ").length}
          />
        </em>
      </h2>
      {heading.text ? (
        <p className="mt-4 max-w-[34rem] text-base leading-relaxed text-muted">
          {heading.text}
        </p>
      ) : null}
    </>
  );
}

export function Section({
  id,
  heading,
  aside,
  action,
  children,
}: SectionProps) {
  const titleId = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className="container-page py-16 md:py-24"
    >
      <Reveal className="split">
        <p className="section-label">{heading.label}</p>
        <div className={aside ? "grid gap-12 lg:grid-cols-[5fr_7fr]" : ""}>
          <div className="max-w-[38rem]">
            <SectionHeading id={titleId} heading={heading} />
            {action ? <div className="mt-8">{action}</div> : null}
          </div>
          {aside}
        </div>
      </Reveal>
      {children}
    </section>
  );
}
