"use client";

import { useLocale } from "@/components/LocaleProvider";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { Words } from "@/components/Words";

export function About() {
  const { t } = useLocale();
  const { lead, body, facts } = t.about;

  return (
    <Section id="sobre-mi" heading={t.about}>
      <div className="split mt-10 md:mt-14">
        <div aria-hidden className="hidden lg:block" />
        <div>
          <p className="read-along max-w-[52rem] text-[clamp(1.35rem,2.3vw,1.85rem)] leading-[1.4] tracking-[-0.025em]">
            <Words text={lead} className="read-word" />
          </p>

          <div className="mt-10 grid gap-6 md:mt-14 md:grid-cols-2 md:gap-10">
            {body.map((paragraph, index) => (
              <Reveal key={paragraph} delay={index * 120}>
                <p className="max-w-[30rem] leading-relaxed text-muted">
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>

          <dl className="mt-14 md:mt-20">
            {facts.map((fact) => (
              <Reveal
                key={fact.term}
                className="rule grid gap-4 py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] md:gap-10"
              >
                <dt className="font-semibold">{fact.term}</dt>
                <dd>
                  <ul className="space-y-4">
                    {fact.items.map((item) => (
                      <li
                        key={item.name}
                        className="grid gap-x-10 gap-y-1 sm:grid-cols-2"
                      >
                        <span>{item.name}</span>
                        <span className="text-muted">{item.detail}</span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
