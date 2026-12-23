"use client";

import { useLocale } from "@/components/LocaleProvider";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { skillGroups } from "@/data/skills";

export function Stack() {
  const { t } = useLocale();

  return (
    <Section
      id="stack"
      heading={t.stack}
      aside={
        <dl>
          {skillGroups.map((group, index) => (
            <Reveal
              key={group.id}
              delay={index * 80}
              className="rule grid gap-1 py-5 sm:grid-cols-2 sm:gap-6"
            >
              <dt className="font-semibold">{t.stack.groups[group.id]}</dt>
              <dd className="text-sm leading-relaxed text-muted">
                {group.items.join(", ")}
              </dd>
            </Reveal>
          ))}
        </dl>
      }
    />
  );
}
