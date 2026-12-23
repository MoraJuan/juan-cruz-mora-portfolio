"use client";

import { FlowGradient } from "@/components/FlowGradient";
import { useLocale } from "@/components/LocaleProvider";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";

export function Process() {
  const { t } = useLocale();

  return (
    <>
      <Section id="como-trabajo" heading={t.process}>
        <div className="split mt-14">
          <div aria-hidden className="hidden lg:block" />
          <ol className="grid gap-x-10 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
            {t.process.steps.map((step, index) => (
              <Reveal
                key={step.name}
                as="li"
                delay={(index % 4) * 110}
                className="rule pt-5"
              >
                <h3 className="font-semibold">{step.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.text}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>
      <div className="relative -my-8 h-[clamp(24rem,56vw,46rem)] md:-my-16">
        <FlowGradient variant="band" />
      </div>
    </>
  );
}
