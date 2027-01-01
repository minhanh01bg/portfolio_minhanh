"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { skillGroups } from "@/lib/content";

export default function Skills() {
  const { dict } = useLanguage();

  return (
    <section id="ky">
      <h2>{dict.skills.title}</h2>
      <dl>
        {skillGroups.map((group) => (
          <div key={group.id}>
            <dt>{dict.skills.groups[group.id]}</dt>
            <dd>{group.items}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
