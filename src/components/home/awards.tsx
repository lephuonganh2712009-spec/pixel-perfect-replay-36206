import type { CSSProperties } from "react";

import { AWARDS } from "@/content/awards";
import { SectionHeading } from "@/components/site/frames";
import { Tape } from "@/components/site/props";
import { Reveal } from "@/components/site/reveal";

export function Awards() {
  return (
    <section id="awards" className="bg-paper py-24 md:py-32" aria-labelledby="awards-title">
      <div className="container-page">
        <Reveal className="mb-16">
          <SectionHeading label="Recognition">
            <span id="awards-title">
              Honours &amp; <em>awards</em>
            </span>
          </SectionHeading>
        </Reveal>

        <ul className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:gap-x-12">
          {AWARDS.map((award, i) => (
            <li key={award.competition}>
              <Reveal delay={(i % 2) * 100}>
                <a
                  href={award.cert}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View certificate: ${award.result}, ${award.competition}`}
                  className="tilt relative block bg-cream p-3 shadow-note transition-shadow hover:shadow-paper"
                  style={{ "--tilt": `${award.tilt}deg` } as CSSProperties}
                >
                  <Tape className="-top-3 left-1/2 -ml-12" tone={award.tape} tilt={-3} />
                  <img
                    src={award.cert}
                    alt={`${award.result} certificate, ${award.competition}`}
                    loading="lazy"
                    className="aspect-[1.414] w-full bg-beige object-contain"
                  />
                </a>
                <h3 className="mt-7 text-3xl leading-tight">{award.result}</h3>
                <p className="mt-1 font-display text-xl italic">{award.competition}</p>
                <p className="micro mt-3 text-[0.65rem] opacity-75">({award.detail})</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
