"use client";

import { ChevronRight } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { FlowGradient } from "@/components/FlowGradient";
import { useLocale } from "@/components/LocaleProvider";
import { Reveal } from "@/components/Reveal";
import { site } from "@/data/site";
import { handleHashLinkClick } from "@/lib/scroll-to-hash";

const lineDelay = (ms: number) => ({ "--line-delay": `${ms}ms` }) as CSSProperties;

export function Hero() {
  const { t } = useLocale();

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="hero relative flex min-h-[max(100svh,42rem)] flex-col"
    >
      <FlowGradient variant="hero" />

      <div className="container-page relative flex flex-1 flex-col pb-8 pt-24 md:pb-10">
        <div className="my-auto grid items-end gap-8 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.9fr)] lg:gap-8">
          <Reveal className="w-40 sm:w-48 lg:w-full lg:max-w-[18.5rem]" delay={150}>
            <div className="portrait relative aspect-square overflow-hidden rounded-lg bg-[linear-gradient(170deg,#dfe4ff,#9fb0fb_45%,#3355e6)]">
              <Image
                src="/portrait.webp"
                alt={t.hero.photoAlt}
                fill
                preload
                sizes="(min-width: 1024px) 380px, 240px"
                className="object-cover object-bottom"
              />
            </div>
          </Reveal>

          <div className="text-white">
            <p className="line-mask text-base font-medium md:text-lg">
              <span>
                {site.name}, {t.hero.credential}
              </span>
            </p>
            <h1
              id="hero-title"
              className="display mt-3 text-[7vw] sm:text-[clamp(2.6rem,5.2vw,4rem)] leading-[1.04] tracking-[-0.045em]"
            >
              <span className="line-mask">
                <span style={lineDelay(90)}>{t.hero.title} </span>
              </span>
              <span className="line-mask">
                <em style={lineDelay(180)}>{t.hero.em}</em>
              </span>
            </h1>
          </div>
        </div>

        <Reveal
          className="flex flex-col items-start gap-5 lg:ml-[calc((100%-2rem)/3.9+2rem)]"
          delay={350}
        >
          <p className="max-w-[27rem] text-[0.95rem] leading-relaxed text-text">
            {t.hero.description}
          </p>
          <a
            href="#proyectos"
            onClick={(event) => handleHashLinkClick(event)}
            className="btn btn-navy"
          >
            {t.hero.viewProjects}
            <ChevronRight className="size-4" aria-hidden />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
