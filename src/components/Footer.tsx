"use client";

import { ArrowUpRight } from "lucide-react";
import { FlowGradient } from "@/components/FlowGradient";
import { useLocale } from "@/components/LocaleProvider";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/Section";
import { site } from "@/data/site";
import { handleHashLinkClick } from "@/lib/scroll-to-hash";

const lastSegment = (url: string) => url.slice(url.lastIndexOf("/") + 1);

/** The page closes with a single contact block over one continuous gradient. */
export function Footer() {
  const { t } = useLocale();
  const channels = [
    { name: t.contact.email, value: site.links.emailLabel, href: site.links.email },
    {
      name: "LinkedIn",
      value: lastSegment(site.links.linkedin),
      href: site.links.linkedin,
    },
    {
      name: "GitHub",
      value: lastSegment(site.links.github),
      href: site.links.github,
    },
  ];

  return (
    <div className="relative">
      <FlowGradient variant="footer" />

      <section
        id="contacto"
        aria-labelledby="contacto-title"
        className="container-page relative pt-20 md:pt-28"
      >
        <Reveal className="split">
          <p className="section-label">{t.contact.label}</p>
          <div>
            <SectionHeading id="contacto-title" heading={t.contact} />
          </div>
        </Reveal>

        <div className="split pt-64 text-white md:pt-80">
          <div aria-hidden className="hidden lg:block" />
          <ul>
            {channels.map((channel, index) => (
              <Reveal
                key={channel.name}
                as="li"
                delay={index * 90}
                className="rule rule-light"
              >
                <a
                  href={channel.href}
                  {...(channel.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1 py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto]"
                >
                  <span className="text-sm text-white/75">{channel.name}</span>
                  <span className="col-start-1 text-[clamp(1.1rem,2.2vw,1.6rem)] tracking-[-0.03em] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [overflow-wrap:anywhere] group-hover:translate-x-2 sm:col-start-2">
                    {channel.value}
                  </span>
                  <ArrowUpRight
                    className="col-start-2 row-span-2 row-start-1 size-5 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 sm:col-start-3 sm:row-span-1"
                    aria-hidden
                  />
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Right padding keeps the link clear of the floating chat button. */}
      <footer className="container-page relative flex flex-wrap items-center justify-between gap-x-8 gap-y-3 pb-10 pr-20 pt-16 text-sm text-white/75">
        <p>
          © 2026 {site.name}, {site.location}
        </p>
        <a
          href="#inicio"
          onClick={(event) => handleHashLinkClick(event)}
          className="transition-colors hover:text-white"
        >
          {t.footer.toTop}
        </a>
      </footer>
    </div>
  );
}
