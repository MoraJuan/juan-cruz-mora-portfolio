"use client";

import { useLocale } from "@/components/LocaleProvider";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";

export function Experience() {
  const { t } = useLocale();

  return (
    <Section id="experiencia" heading={t.experience}>
      <ol className="timeline mt-14 md:mt-20">
        {t.experience.roles.map((item) => (
          <Reveal
            key={`${item.organization}-${item.period}`}
            as="li"
            className="timeline-item split pb-14 pl-8 last:pb-0 md:pb-20 lg:pl-0"
          >
            <p className="text-muted lg:max-w-[12rem]">{item.period}</p>
            <div className="lg:pl-12">
              <h3 className="text-2xl leading-tight tracking-[-0.03em]">
                {item.role}
              </h3>
              <p className="mt-1 font-semibold text-accent">
                {item.organization}
              </p>
              <p className="mt-5 max-w-[40rem] leading-relaxed text-muted">
                {item.text}
              </p>
              {item.results.length > 0 ? (
                <ul className="mt-4 max-w-[40rem] list-disc space-y-2 pl-5 leading-relaxed marker:text-accent">
                  {item.results.map((result) => (
                    <li key={result}>{result}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
