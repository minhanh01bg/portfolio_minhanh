"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { certificates } from "@/lib/content";

export default function Education() {
  const { dict } = useLanguage();
  const copy = dict.education;

  return (
    <section id="hv">
      <h2>{copy.title}</h2>
      <dl>
        <div>
          <dt>PTIT</dt>
          <dd>{copy.ptit}</dd>
        </div>
        {certificates.map((certificate) => (
          <div key={certificate.name}>
            <dt>{certificate.date}</dt>
            <dd>{certificate.name}</dd>
          </div>
        ))}
        <div>
          <dt>11/2021</dt>
          <dd>{copy.algorithms}</dd>
        </div>
      </dl>
    </section>
  );
}
